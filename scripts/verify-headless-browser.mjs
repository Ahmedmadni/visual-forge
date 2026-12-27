import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawn } from "node:child_process";

const chromeBin = process.env.CHROME_BIN;
const baseUrl = process.env.FABRIK_BASE_URL ?? "http://127.0.0.1:4173";
const debugPort = Number(process.env.FABRIK_CDP_PORT ?? 9338);
if (!chromeBin) throw new Error("CHROME_BIN is required");

const profile = await mkdtemp(join(tmpdir(), "fabrik-headless-"));
const chrome = spawn(
  chromeBin,
  [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--disable-dev-shm-usage",
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${profile}`,
    "about:blank",
  ],
  { stdio: "ignore", windowsHide: true },
);

const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));
const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

let socket;
let nextId = 0;
const pending = new Map();

async function waitForDebugger() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${debugPort}/json/version`);
      if (response.ok) return;
    } catch {
      // Chrome has not opened the debugging endpoint yet.
    }
    await delay(250);
  }
  throw new Error("Chrome debugging endpoint did not become ready");
}

function send(method, params = {}) {
  const id = ++nextId;
  socket.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      pending.delete(id);
      reject(new Error(`Chrome command timed out: ${method}`));
    }, 10_000);
    pending.set(id, {
      resolve: (value) => {
        clearTimeout(timeout);
        resolve(value);
      },
      reject: (error) => {
        clearTimeout(timeout);
        reject(error);
      },
    });
  });
}

async function evaluate(expression) {
  const response = await send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (response.exceptionDetails) {
    const detail =
      response.exceptionDetails.exception?.description ?? response.exceptionDetails.text;
    throw new Error(detail);
  }
  return response.result?.value;
}

async function waitFor(expression, label) {
  for (let attempt = 0; attempt < 240; attempt += 1) {
    if (await evaluate(expression)) return;
    await delay(125);
  }
  throw new Error(`Timed out waiting for ${label}`);
}

async function navigate(url, readyExpression, label) {
  await send("Page.navigate", { url });
  await waitFor(readyExpression, label);
}

try {
  await waitForDebugger();
  const targetResponse = await fetch(
    `http://127.0.0.1:${debugPort}/json/new?${encodeURIComponent("about:blank")}`,
    { method: "PUT" },
  );
  const target = await targetResponse.json();
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await Promise.race([
    new Promise((resolve, reject) => {
      socket.addEventListener("open", resolve, { once: true });
      socket.addEventListener("error", reject, { once: true });
    }),
    delay(5_000).then(() => {
      throw new Error("Chrome debugging WebSocket did not open");
    }),
  ]);
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(String(event.data));
    if (!message.id) return;
    const request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id);
    if (message.error) request.reject(new Error(message.error.message));
    else request.resolve(message.result ?? {});
  });

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Page.bringToFront");
  await send("Browser.grantPermissions", {
    origin: new URL(baseUrl).origin,
    permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"],
  });

  await navigate(
    `${baseUrl}/components/dental-appointment-triage`,
    `Boolean(document.querySelector('[data-verified-preview="verified:dental-practice-operations:dental-appointment-triage"]'))`,
    "the Phase 10 preview",
  );
  await waitFor(
    `Boolean(document.querySelector('[data-code-loaded="verified:dental-practice-operations:dental-appointment-triage"]'))`,
    "the Phase 10 lazy implementation",
  );
  const phase10 = await evaluate(`(async()=>{
    const button=(name)=>[...document.querySelectorAll('button')].find((element)=>(element.textContent||'').includes(name));
    button('Urgent')?.click();
    button('Book triaged appointment')?.click();
    document.querySelector('button[aria-label="Copy code"]')?.click();
    await new Promise((resolve)=>setTimeout(resolve,200));
    const clipboard=await navigator.clipboard.readText();
    const body=document.body.innerText;
    return {
      stateChanged:body.includes('Urgent slot held · safety advice displayed'),
      codeLoaded:body.includes('export function DentalAppointmentTriage'),
      copied:clipboard.includes('export function DentalAppointmentTriage')&&clipboard.includes('verified:dental-practice-operations:dental-appointment-triage'),
      total:body.toLowerCase().includes('1130 verified')||body.toLowerCase().includes('1,130 verified')
    };
  })()`);
  assert(phase10.stateChanged, "Phase 10 interaction did not change its announced state");
  assert(phase10.codeLoaded, "Phase 10 implementation did not render");
  assert(phase10.copied, "Phase 10 copy control did not place its implementation on the clipboard");
  assert(phase10.total, "The derived 1130 verified total is not visible");

  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  const mobile = await evaluate(`(()=>{
    const names=['Immediate','Urgent','Soon','Routine','Book triaged appointment'];
    const controls=[...document.querySelectorAll('button')].filter((element)=>names.some((name)=>(element.textContent||'').includes(name))||element.getAttribute('aria-label')==='Copy code');
    return {
      innerWidth:window.innerWidth,
      scrollWidth:document.documentElement.scrollWidth,
      controls:controls.map((element)=>Math.round(element.getBoundingClientRect().height))
    };
  })()`);
  assert(mobile.scrollWidth <= mobile.innerWidth, "Phase 10 introduces horizontal mobile overflow");
  assert(
    mobile.controls.length >= 5 && mobile.controls.every((height) => height >= 44),
    "Phase 10 has a primary mobile target below 44px",
  );
  await send("Emulation.clearDeviceMetricsOverride");

  const animationReplay = [];
  for (const width of [360, 390]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 844,
      deviceScaleFactor: 1,
      mobile: true,
    });
    await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
    await navigate(
      `${baseUrl}/animations`,
      `document.readyState === "complete" && Boolean(document.querySelector("[data-animation-replay]:not(:disabled)"))`,
      `animation replay control at ${width}px`,
    );
    const replay = await evaluate(`(() => {
      const button = document.querySelector("[data-animation-replay]");
      button.scrollIntoView({ block: "center", behavior: "instant" });
      const rect = button.getBoundingClientRect();
      return {
        width: innerWidth,
        coarse: matchMedia("(pointer: coarse)").matches,
        hover: matchMedia("(hover: hover)").matches,
        opacity: Number(getComputedStyle(button).opacity),
        targetHeight: rect.height,
        targetWidth: rect.width,
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        visible: rect.top >= 0 && rect.bottom <= innerHeight,
        hittable: button.contains(document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2)),
      };
    })()`);
    assert(
      replay.width === width && replay.coarse && !replay.hover,
      `Animation replay touch simulation incorrect: ${JSON.stringify(replay)}`,
    );
    assert(
      replay.opacity >= 0.99 &&
        replay.visible &&
        replay.hittable &&
        replay.targetHeight >= 44 &&
        replay.targetWidth >= 44,
      `Animation replay must be visible with a 44px touch target: ${JSON.stringify(replay)}`,
    );
    await send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: replay.x, y: replay.y }],
    });
    await send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await waitFor(
      `["Replay", "إعادة"].includes(document.querySelector("[data-animation-replay]")?.textContent.trim())`,
      `real replay touch interaction at ${width}px`,
    );
    animationReplay.push({ ...replay, tapped: true });
  }
  await send("Emulation.setTouchEmulationEnabled", { enabled: false });
  await send("Emulation.clearDeviceMetricsOverride");
  console.log("Animation replay touch:", JSON.stringify(animationReplay));

  const auditDirectory = process.env.FABRIK_VISUAL_AUDIT_DIR;
  if (auditDirectory) {
    const librarySlugs = [
      "collection-accession-intake",
      "catalog-authority-merge",
      "circulation-checkout-desk",
      "holds-picklist-routing",
      "interlibrary-loan-exchange",
      "reading-room-seat-booking",
      "library-program-registration",
      "digital-collection-rights",
      "conservation-condition-survey",
      "acquisitions-fund-allocation",
    ];
    const audioSlugs = [
      "multitrack-session-timeline",
      "stem-mix-console",
      "soundcheck-input-patch",
      "live-cue-sequencer",
      "mastering-reference-review",
      "microphone-pickup-planner",
      "recording-take-comp",
      "sync-license-clearance",
      "podcast-chapter-editor",
      "release-metadata-builder",
    ];
    await mkdir(auditDirectory, { recursive: true });
    await send("Emulation.setDeviceMetricsOverride", {
      width: 1280,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    for (const slug of librarySlugs) {
      await navigate(
        `${baseUrl}/components/${slug}`,
        `Boolean(document.querySelector('[data-verified-preview="verified:public-library-operations:${slug}"]'))`,
        `Phase 11 visual audit ${slug}`,
      );
      await waitFor(
        `Boolean(document.querySelector('[data-code-loaded="verified:public-library-operations:${slug}"]'))`,
        `Phase 11 lazy implementation ${slug}`,
      );
      const { data } = await send("Page.captureScreenshot", { format: "png" });
      await writeFile(join(auditDirectory, `${slug}.png`), Buffer.from(data, "base64"));
    }
    for (const slug of audioSlugs) {
      await navigate(
        `${baseUrl}/components/${slug}`,
        `Boolean(document.querySelector('[data-verified-preview="verified:audio-production-operations:${slug}"]'))`,
        `Phase 11b visual audit ${slug}`,
      );
      await waitFor(
        `Boolean(document.querySelector('[data-code-loaded="verified:audio-production-operations:${slug}"]'))`,
        `Phase 11b lazy implementation ${slug}`,
      );
      const { data } = await send("Page.captureScreenshot", { format: "png" });
      await writeFile(join(auditDirectory, `${slug}.png`), Buffer.from(data, "base64"));
    }
    await send("Emulation.clearDeviceMetricsOverride");
  }

  await navigate(
    `${baseUrl}/components/reading-room-seat-booking`,
    `Boolean(document.querySelector('[data-verified-preview="verified:public-library-operations:reading-room-seat-booking"]'))`,
    "the Phase 11 reading-room preview",
  );
  await waitFor(
    `Boolean(document.querySelector('[data-code-loaded="verified:public-library-operations:reading-room-seat-booking"]'))`,
    "the Phase 11 exact-source implementation",
  );
  const phase11 = await evaluate(`(async()=>{
    await new Promise((resolve)=>setTimeout(resolve,1000));
    const preview=document.querySelector('[data-fabrik-preview="verified:public-library-operations:reading-room-seat-booking"]');
    preview?.querySelector('button[aria-label="المقعد A1، متاح"]')?.click();
    await new Promise((resolve)=>setTimeout(resolve,200));
    document.querySelector('button[aria-label="Copy code"]')?.click();
    await new Promise((resolve)=>setTimeout(resolve,200));
    const clipboard=await navigator.clipboard.readText();
    return {
      stateChanged:preview?.textContent?.includes('حُجز المقعد A1'),
      seatDisabled:Boolean(preview?.querySelector('button[aria-label="المقعد A1، محجوز"]:disabled')),
      codeLoaded:document.body.innerText.includes('export function ReadingRoomSeatBooking'),
      copied:clipboard.includes('export function ReadingRoomSeatBooking')&&clipboard.includes('verified:public-library-operations:reading-room-seat-booking')
    };
  })()`);
  assert(
    phase11.stateChanged && phase11.seatDisabled,
    "Phase 11 seat interaction did not reserve its local state",
  );
  assert(phase11.codeLoaded && phase11.copied, "Phase 11 exact-source code or copy action failed");

  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  const phase11Mobile = await evaluate(
    `(()=>({innerWidth:innerWidth,scrollWidth:document.documentElement.scrollWidth,seatHeights:[...document.querySelectorAll('[data-fabrik-preview] button[aria-label^="المقعد"]')].map(button=>Math.round(button.getBoundingClientRect().height))}))()`,
  );
  assert(
    phase11Mobile.scrollWidth <= phase11Mobile.innerWidth,
    "Phase 11 introduces horizontal mobile overflow",
  );
  assert(
    phase11Mobile.seatHeights.length === 9 &&
      phase11Mobile.seatHeights.every((height) => height >= 44),
    "Phase 11 seat targets are too small",
  );
  await send("Emulation.clearDeviceMetricsOverride");

  await navigate(
    `${baseUrl}/components/microphone-pickup-planner`,
    `Boolean(document.querySelector('[data-verified-preview="verified:audio-production-operations:microphone-pickup-planner"]'))`,
    "the Phase 11b microphone preview",
  );
  await waitFor(
    `Boolean(document.querySelector('[data-code-loaded="verified:audio-production-operations:microphone-pickup-planner"]'))`,
    "the Phase 11b exact-source implementation",
  );
  const phase11b = await evaluate(`(async()=>{
    await new Promise((resolve)=>setTimeout(resolve,1000));
    const preview=document.querySelector('[data-fabrik-preview="verified:audio-production-operations:microphone-pickup-planner"]');
    preview?.querySelector('input[value="omni"]')?.click();
    await new Promise((resolve)=>setTimeout(resolve,100));
    preview?.querySelector('button[aria-pressed="false"]')?.click();
    await new Promise((resolve)=>setTimeout(resolve,200));
    document.querySelector('button[aria-label="Copy code"]')?.click();
    await new Promise((resolve)=>setTimeout(resolve,200));
    const clipboard=await navigator.clipboard.readText();
    return {
      stateChanged:preview?.querySelector('output')?.textContent?.includes('النمط المحدد: شامل')&&preview?.querySelector('output')?.textContent?.includes('فحص المراقبة ظاهر'),
      codeLoaded:document.body.innerText.includes('export function MicrophonePickupPlanner'),
      copied:clipboard.includes('export function MicrophonePickupPlanner')&&clipboard.includes('verified:audio-production-operations:microphone-pickup-planner')
    };
  })()`);
  assert(
    phase11b.stateChanged && phase11b.codeLoaded && phase11b.copied,
    `Phase 11b interaction or exact-source copy failed: ${JSON.stringify(phase11b)}`,
  );
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  const phase11bMobile = await evaluate(
    `(()=>({innerWidth:innerWidth,scrollWidth:document.documentElement.scrollWidth,buttonHeight:Math.round(document.querySelector('[data-fabrik-preview="verified:audio-production-operations:microphone-pickup-planner"] button')?.getBoundingClientRect().height||0)}))()`,
  );
  assert(
    phase11bMobile.scrollWidth <= phase11bMobile.innerWidth && phase11bMobile.buttonHeight >= 44,
    "Phase 11b mobile layout or touch target failed",
  );
  await send("Emulation.clearDeviceMetricsOverride");

  await navigate(
    `${baseUrl}/icons`,
    `document.querySelectorAll('svg.size-12').length>0`,
    "the expanded icon gallery",
  );
  const icons = await evaluate(`(()=>{
    const icon=document.querySelector('svg.size-12');
    const field=icon?.parentElement;
    const card=field?.parentElement;
    const iconRect=icon?.getBoundingClientRect();
    const fieldRect=field?.getBoundingClientRect();
    const cardRect=card?.getBoundingClientRect();
    return {iconWidth:Math.round(iconRect?.width||0),iconHeight:Math.round(iconRect?.height||0),fieldWidth:Math.round(fieldRect?.width||0),fieldHeight:Math.round(fieldRect?.height||0),cardHeight:Math.round(cardRect?.height||0)};
  })()`);
  assert(
    icons.iconWidth === 48 && icons.iconHeight === 48,
    `Icon glyphs must render at 48px: ${JSON.stringify(icons)}`,
  );
  assert(
    icons.fieldWidth === 80 && icons.fieldHeight === 80,
    `Icon preview fields must render at 80px: ${JSON.stringify(icons)}`,
  );
  assert(icons.cardHeight >= 176, "Icon cards must retain their expanded presentation height");

  // A saved scratchpad must survive a reload within the same browser session.
  // Use only the already-running local catalog; block HTTPS requests here.
  await send("Network.enable");
  await send("Network.setBlockedURLs", { urls: ["https://*"] });
  const collectionResults = [];
  for (const width of [390, 1440]) {
    const isMobile = width < 500;
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: isMobile,
    });
    await send("Emulation.setTouchEmulationEnabled", { enabled: isMobile });
    const componentUrl = `${baseUrl}/components/dental-appointment-triage`;
    const componentReady = `Boolean(document.querySelector('[data-code-loaded="verified:dental-practice-operations:dental-appointment-triage"]'))`;
    await navigate(componentUrl, componentReady, "collection test component");
    // The test profile is disposable. Reset only our test scratchpad between
    // viewport cases, never any external or real browser records.
    await evaluate(`sessionStorage.removeItem("fabrik-collections-v1")`);
    await navigate(componentUrl, componentReady, "fresh collection test component");

    const name = `Synthetic collection ${width}`;
    const nameLiteral = JSON.stringify(name);
    await evaluate(`document.querySelector('main header button[aria-label="Save"]').click()`);
    await waitFor(
      `Boolean(document.querySelector('input[placeholder="New collection"]'))`,
      "Save to collection popover",
    );
    await evaluate(`document.querySelector('input[placeholder="New collection"]').focus()`);
    await send("Input.insertText", { text: name });
    await evaluate(`document.querySelector('button[aria-label="Create collection"]').click()`);
    await waitFor(
      `Boolean(document.querySelector('main header button[aria-label="Saved"]'))`,
      "bookmark saved to custom collection",
    );
    const clickPopoverCollection = (literal) =>
      evaluate(
        `[...document.querySelectorAll('[role="dialog"] button')].find(button=>button.textContent.trim().startsWith(${literal}))?.click()`,
      );
    await clickPopoverCollection(JSON.stringify("Favorites"));
    await send("Input.dispatchKeyEvent", {
      type: "keyDown",
      key: "Escape",
      code: "Escape",
      windowsVirtualKeyCode: 27,
    });
    await send("Input.dispatchKeyEvent", {
      type: "keyUp",
      key: "Escape",
      code: "Escape",
      windowsVirtualKeyCode: 27,
    });
    await evaluate(`document.querySelector('header a[aria-label="Collections"]').click()`);
    await waitFor(
      `location.pathname==="/collections" && document.querySelector('main h1')?.textContent==="Saved assets"`,
      "actual Collections route",
    );
    const inspectCollections = () =>
      evaluate(`(() => {
        const buttons=[...document.querySelectorAll('main button')];
        const count=(name)=>buttons.find(button=>button.textContent.trim().startsWith(name))?.querySelector('span')?.textContent;
        return { custom:count(${nameLiteral})??null, favorite:count("Favorites")??null,
          asset:Boolean([...document.querySelectorAll('main article a')].find(link=>link.textContent.trim()==="Dental Appointment Triage")) };
      })()`);
    const before = await inspectCollections();
    assert(
      before.custom === "1" && before.favorite === "1" && before.asset,
      `Collection test failed before reload: ${JSON.stringify(before)}`,
    );

    await send("Page.reload");
    await waitFor(
      `document.readyState==="complete" && document.querySelector('main h1')?.textContent==="Saved assets"`,
      "reloaded Collections route",
    );
    let after;
    for (let attempt = 0; attempt < 40; attempt++) {
      after = await inspectCollections();
      if (after.custom === "1" && after.favorite === "1" && after.asset) break;
      await delay(125);
    }
    console.log("Collection reload:", JSON.stringify({ width, before, after }));
    assert(
      after.custom === "1" && after.favorite === "1" && after.asset,
      `Saved collection vanished on reload at ${width}px: ${JSON.stringify(after)}`,
    );

    // Toggle off only the custom membership, and prove it stays removed on
    // a second reload while Favorites and the saved asset remain.
    await evaluate(
      `[...document.querySelectorAll('main button')].find(button=>button.textContent.trim().startsWith(${nameLiteral})).click()`,
    );
    await evaluate(
      `[...document.querySelectorAll('main article a')].find(link=>link.textContent.trim()==="Dental Appointment Triage").click()`,
    );
    await waitFor(componentReady, "saved component opened from collection");
    await evaluate(`document.querySelector('main header button[aria-label="Saved"]').click()`);
    await waitFor(
      `Boolean(document.querySelector('input[placeholder="New collection"]'))`,
      "saved asset membership popover",
    );
    await clickPopoverCollection(nameLiteral);
    await send("Input.dispatchKeyEvent", {
      type: "keyDown",
      key: "Escape",
      code: "Escape",
      windowsVirtualKeyCode: 27,
    });
    await send("Input.dispatchKeyEvent", {
      type: "keyUp",
      key: "Escape",
      code: "Escape",
      windowsVirtualKeyCode: 27,
    });
    await evaluate(`document.querySelector('header a[aria-label="Collections"]').click()`);
    await waitFor(
      `location.pathname==="/collections" && [...document.querySelectorAll('main button')].find(button=>button.textContent.trim().startsWith(${nameLiteral}))?.querySelector('span')?.textContent==="0"`,
      "custom membership removed",
    );
    await send("Page.reload");
    await waitFor(
      `document.readyState==="complete" && document.querySelector('main h1')?.textContent==="Saved assets"`,
      "reloaded Collections after removal",
    );
    let removed;
    for (let attempt = 0; attempt < 40; attempt++) {
      removed = await inspectCollections();
      if (removed.custom === "0" && removed.favorite === "1" && removed.asset) break;
      await delay(125);
    }
    console.log("Collection removal persisted:", JSON.stringify({ width, removed }));
    assert(
      removed.custom === "0" && removed.favorite === "1" && removed.asset,
      `Removal did not persist independently: ${JSON.stringify(removed)}`,
    );
    collectionResults.push({ width, before, after, removed });
  }
  await send("Emulation.setTouchEmulationEnabled", { enabled: false });
  await send("Emulation.clearDeviceMetricsOverride");
  await send("Network.setBlockedURLs", { urls: [] });

  console.log(
    JSON.stringify({
      phase10,
      mobile,
      phase11,
      phase11Mobile,
      phase11b,
      phase11bMobile,
      icons,
      collectionResults,
    }),
  );
} finally {
  if (chrome.exitCode === null) {
    const exited = new Promise((resolve) => chrome.once("exit", resolve));
    chrome.kill();
    await Promise.race([exited, delay(3_000)]);
  }
  for (let attempt = 0; attempt < 20; attempt += 1) {
    try {
      await rm(profile, { recursive: true, force: true });
      break;
    } catch (error) {
      const retryable = ["EBUSY", "ENOTEMPTY", "EPERM"].includes(error?.code);
      if (!retryable) throw error;
      if (attempt === 19) {
        console.warn(`Chrome profile cleanup deferred: ${error.code}`);
        break;
      }
      await delay(100);
    }
  }
}
