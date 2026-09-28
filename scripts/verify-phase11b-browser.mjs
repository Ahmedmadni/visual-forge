import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawn } from "node:child_process";

const chromeBin = process.env.CHROME_BIN;
if (!chromeBin) throw new Error("CHROME_BIN is required");
const baseUrl = process.env.FABRIK_BASE_URL ?? "http://127.0.0.1:4173";
const profile = await mkdtemp(join(tmpdir(), "fabrik-audio-"));
const port = Number(process.env.FABRIK_CDP_PORT ?? 9340);
const chrome = spawn(
  chromeBin,
  [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    "about:blank",
  ],
  { stdio: "ignore", windowsHide: true },
);
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let socket;
let serial = 0;
const pending = new Map();
function send(method, params = {}) {
  const id = ++serial;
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
  if (response.exceptionDetails)
    throw new Error(
      response.exceptionDetails.exception?.description ?? response.exceptionDetails.text,
    );
  return response.result?.value;
}
async function waitFor(expression, label) {
  for (let attempt = 0; attempt < 160; attempt += 1) {
    if (await evaluate(expression)) return;
    await delay(150);
  }
  throw new Error(`Timed out waiting for ${label}`);
}
try {
  let endpoint;
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (response.ok) {
        endpoint = true;
        break;
      }
    } catch {
      /* Chrome is starting. */
    }
    await delay(250);
  }
  if (!endpoint) throw new Error("Chrome debugging endpoint did not start");
  const target = await (
    await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })
  ).json();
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
    const waiter = pending.get(message.id);
    if (!waiter) return;
    pending.delete(message.id);
    if (message.error) waiter.reject(new Error(message.error.message));
    else waiter.resolve(message.result ?? {});
  });
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Page.bringToFront");
  await send("Browser.grantPermissions", {
    origin: new URL(baseUrl).origin,
    permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"],
  });
  await send("Page.navigate", {
    url: `${baseUrl}/components/microphone-pickup-planner`,
  });
  await waitFor(
    `Boolean(document.querySelector('[data-verified-preview="verified:audio-production-operations:microphone-pickup-planner"]'))`,
    "audio preview",
  );
  await waitFor(
    `Boolean(document.querySelector('[data-code-loaded="verified:audio-production-operations:microphone-pickup-planner"]'))`,
    "exact source",
  );
  await delay(1000);
  const result = await evaluate(`(async()=>{
    const preview=document.querySelector('[data-fabrik-preview="verified:audio-production-operations:microphone-pickup-planner"]');
    preview.querySelector('input[value="omni"]').click();
    await new Promise(resolve=>setTimeout(resolve,250));
    preview.querySelector('button[aria-pressed="false"]').click();
    await new Promise(resolve=>setTimeout(resolve,250));
    document.querySelector('button[aria-label="Copy code"]').click();
    await new Promise(resolve=>setTimeout(resolve,250));
    const clipboard=await navigator.clipboard.readText();
    return {
      announcement:preview.querySelector('output')?.textContent,
      selected:preview.querySelector('input[value="omni"]')?.checked,
      monitor:preview.querySelector('button[aria-pressed="true"]')!==null,
      codeLoaded:document.body.innerText.includes('export function MicrophonePickupPlanner'),
      copied:clipboard.includes('export function MicrophonePickupPlanner')&&clipboard.includes('verified:audio-production-operations:microphone-pickup-planner')
    };
  })()`);
  if (
    !result.selected ||
    !result.monitor ||
    !result.codeLoaded ||
    !result.copied ||
    !result.announcement?.includes("النمط المحدد: شامل")
  )
    throw new Error(`Audio interaction or copy failed: ${JSON.stringify(result)}`);
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  const mobile = await evaluate(
    `(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,target:Math.round(document.querySelector('[data-fabrik-preview] button')?.getBoundingClientRect().height||0)}))()`,
  );
  if (mobile.scrollWidth > mobile.width || mobile.target < 44)
    throw new Error(`Audio mobile layout failed: ${JSON.stringify(mobile)}`);
  await send("Emulation.clearDeviceMetricsOverride");
  await send("Page.navigate", {
    url: `${baseUrl}/components/seed-viability-assay`,
  });
  await waitFor(
    `Boolean(document.querySelector('[data-verified-preview="verified:botanical-garden-operations:seed-viability-assay"]'))`,
    "botanical preview",
  );
  await waitFor(
    `Boolean(document.querySelector('[data-code-loaded="verified:botanical-garden-operations:seed-viability-assay"]'))`,
    "botanical exact source",
  );
  const botanical = await evaluate(`(async()=>{
    await new Promise(resolve=>setTimeout(resolve,1000));
    const preview=document.querySelector('[data-fabrik-preview="verified:botanical-garden-operations:seed-viability-assay"]');
    [...preview.querySelectorAll('button')].find(button=>button.textContent.includes('تثبيت نتيجة المراجعة')).click();
    await new Promise(resolve=>setTimeout(resolve,250));
    document.querySelector('button[aria-label="Copy code"]').click();
    await new Promise(resolve=>setTimeout(resolve,250));
    const clipboard=await navigator.clipboard.readText();
    return {
      announcement:preview.querySelector('output')?.textContent,
      rate:preview.textContent.includes('70٪'),
      codeLoaded:document.body.innerText.includes('export function SeedViabilityAssay'),
      copied:clipboard.includes('export function SeedViabilityAssay')&&clipboard.includes('verified:botanical-garden-operations:seed-viability-assay')
    };
  })()`);
  if (
    !botanical.rate ||
    !botanical.codeLoaded ||
    !botanical.copied ||
    !botanical.announcement?.includes("سُجلت محليًا")
  )
    throw new Error(`Botanical interaction or copy failed: ${JSON.stringify(botanical)}`);
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  const botanicalMobile = await evaluate(
    `(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,target:Math.round(document.querySelector('[data-fabrik-preview] button')?.getBoundingClientRect().height||0)}))()`,
  );
  if (botanicalMobile.scrollWidth > botanicalMobile.width || botanicalMobile.target < 44)
    throw new Error(`Botanical mobile layout failed: ${JSON.stringify(botanicalMobile)}`);
  await send("Emulation.clearDeviceMetricsOverride");
  await send("Page.navigate", {
    url: `${baseUrl}/components/remote-telescope-queue`,
  });
  await waitFor(
    `Boolean(document.querySelector('[data-verified-preview="verified:astronomy-observatory-operations:remote-telescope-queue"]'))`,
    "observatory preview",
  );
  await waitFor(
    `Boolean(document.querySelector('[data-code-loaded="verified:astronomy-observatory-operations:remote-telescope-queue"]'))`,
    "observatory exact source",
  );
  const observatory = await evaluate(`(async()=>{
    await new Promise(resolve=>setTimeout(resolve,1000));
    const preview=document.querySelector('[data-fabrik-preview="verified:astronomy-observatory-operations:remote-telescope-queue"]');
    preview.querySelector('button[aria-label="رفع أولوية RQ-18"]').click();
    await new Promise(resolve=>setTimeout(resolve,250));
    document.querySelector('button[aria-label="Copy code"]').click();
    await new Promise(resolve=>setTimeout(resolve,250));
    const clipboard=await navigator.clipboard.readText();
    return {
      announcement:preview.querySelector('output')?.textContent,
      first:preview.querySelector('ol li code')?.textContent,
      codeLoaded:document.body.innerText.includes('export function RemoteTelescopeQueue'),
      copied:clipboard.includes('export function RemoteTelescopeQueue')&&clipboard.includes('verified:astronomy-observatory-operations:remote-telescope-queue')
    };
  })()`);
  if (
    observatory.first !== "RQ-18" ||
    !observatory.codeLoaded ||
    !observatory.copied ||
    !observatory.announcement?.includes("نُقل الطلب RQ-18")
  )
    throw new Error(`Observatory interaction or copy failed: ${JSON.stringify(observatory)}`);
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  const observatoryMobile = await evaluate(
    `(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,target:Math.round(document.querySelector('[data-fabrik-preview] button')?.getBoundingClientRect().height||0)}))()`,
  );
  if (observatoryMobile.scrollWidth > observatoryMobile.width || observatoryMobile.target < 44)
    throw new Error(`Observatory mobile layout failed: ${JSON.stringify(observatoryMobile)}`);
  await send("Emulation.clearDeviceMetricsOverride");
  await send("Page.navigate", {
    url: `${baseUrl}/components/survey-grid-recorder`,
  });
  await waitFor(
    `Boolean(document.querySelector('[data-verified-preview="verified:archaeology-field-operations:survey-grid-recorder"]'))`,
    "archaeology preview",
  );
  await waitFor(
    `Boolean(document.querySelector('[data-code-loaded="verified:archaeology-field-operations:survey-grid-recorder"]'))`,
    "archaeology exact source",
  );
  const archaeology = await evaluate(`(async()=>{
    await new Promise(resolve=>setTimeout(resolve,1000));
    const preview=document.querySelector('[data-fabrik-preview="verified:archaeology-field-operations:survey-grid-recorder"]');
    const before=Number(preview.querySelector('[role="gridcell"][aria-selected="true"] span:last-child')?.textContent);
    [...preview.querySelectorAll('button')].find(button=>button.textContent.includes('＋')).click();
    await new Promise(resolve=>setTimeout(resolve,250));
    document.querySelector('button[aria-label="Copy code"]').click();
    await new Promise(resolve=>setTimeout(resolve,250));
    const clipboard=await navigator.clipboard.readText();
    const after=Number(preview.querySelector('[role="gridcell"][aria-selected="true"] span:last-child')?.textContent);
    return {
      announcement:preview.querySelector('output')?.textContent,
      incremented:after===before+1,
      codeLoaded:document.body.innerText.includes('export function SurveyGridRecorder'),
      copied:clipboard.includes('export function SurveyGridRecorder')&&clipboard.includes('verified:archaeology-field-operations:survey-grid-recorder')
    };
  })()`);
  if (
    !archaeology.incremented ||
    !archaeology.codeLoaded ||
    !archaeology.copied ||
    !archaeology.announcement?.includes("حُدّث A1 محليًا")
  )
    throw new Error(`Archaeology interaction or copy failed: ${JSON.stringify(archaeology)}`);
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  const archaeologyMobile = await evaluate(
    `(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,target:Math.round(document.querySelector('[data-fabrik-preview] button')?.getBoundingClientRect().height||0)}))()`,
  );
  if (archaeologyMobile.scrollWidth > archaeologyMobile.width || archaeologyMobile.target < 44)
    throw new Error(`Archaeology mobile layout failed: ${JSON.stringify(archaeologyMobile)}`);

  await send("Emulation.clearDeviceMetricsOverride");
  await send("Page.navigate", {
    url: `${baseUrl}/components/stratigraphic-section-logger`,
  });
  await waitFor(
    `Boolean(document.querySelector('[data-verified-preview="verified:geology-field-operations:stratigraphic-section-logger"]'))`,
    "geology preview",
  );
  await waitFor(
    `Boolean(document.querySelector('[data-code-loaded="verified:geology-field-operations:stratigraphic-section-logger"]'))`,
    "geology exact source",
  );
  const geology = await evaluate(`(async()=>{
    await new Promise(resolve=>setTimeout(resolve,1000));
    const preview=document.querySelector('[data-fabrik-preview="verified:geology-field-operations:stratigraphic-section-logger"]');
    [...preview.querySelectorAll('button')].find(button=>button.textContent.includes('إضافة سرير')).click();
    await new Promise(resolve=>setTimeout(resolve,250));
    document.querySelector('button[aria-label="Copy code"]').click();
    await new Promise(resolve=>setTimeout(resolve,250));
    const clipboard=await navigator.clipboard.readText();
    return {
      announcement:preview.querySelector('output')?.textContent,
      total:preview.textContent.includes('السمك الكلي 240 سم'),
      codeLoaded:document.body.innerText.includes('export function StratigraphicSectionLogger'),
      copied:clipboard.includes('export function StratigraphicSectionLogger')&&clipboard.includes('verified:geology-field-operations:stratigraphic-section-logger')
    };
  })()`);
  if (
    !geology.total ||
    !geology.codeLoaded ||
    !geology.copied ||
    !geology.announcement?.includes("أضيف السرير 3")
  )
    throw new Error(`Geology interaction or copy failed: ${JSON.stringify(geology)}`);
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  const geologyMobile = await evaluate(
    `(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,targets:[...document.querySelectorAll('[data-fabrik-preview] button')].map(button=>Math.round(button.getBoundingClientRect().height))}))()`,
  );
  if (
    geologyMobile.scrollWidth > geologyMobile.width ||
    !geologyMobile.targets.length ||
    geologyMobile.targets.some((height) => height < 44)
  )
    throw new Error(`Geology mobile layout failed: ${JSON.stringify(geologyMobile)}`);

  await send("Emulation.clearDeviceMetricsOverride");
  await send("Page.navigate", { url: `${baseUrl}/components/slate-camera-report` });
  await waitFor(
    `Boolean(document.querySelector('[data-verified-preview="verified:film-production-operations:slate-camera-report"]'))`,
    "film camera report preview",
  );
  await waitFor(
    `Boolean(document.querySelector('[data-code-loaded="verified:film-production-operations:slate-camera-report"]'))`,
    "film camera report exact source",
  );
  await waitFor(
    `Boolean(document.querySelector('[data-fabrik-preview="verified:film-production-operations:slate-camera-report"] button[type="submit"]'))`,
    "interactive film camera report",
  );
  await delay(250);
  const film = await evaluate(`(async()=>{
    const preview=document.querySelector('[data-fabrik-preview="verified:film-production-operations:slate-camera-report"]');
    const output=preview.querySelector('output');
    const before=output?.textContent;
    preview.querySelector('button[type="submit"]').click();
    await new Promise(resolve=>setTimeout(resolve,250));
    if(output?.textContent===before){
      preview.querySelector('button[type="submit"]').click();
      await new Promise(resolve=>setTimeout(resolve,250));
    }
    document.querySelector('button[aria-label="Copy code"]').click();
    await new Promise(resolve=>setTimeout(resolve,250));
    const clipboard=await navigator.clipboard.readText();
    return {
      announcement:preview.querySelector('output')?.textContent,
      stateChanged:output?.textContent!==before,
      codeLoaded:document.body.innerText.includes('export function SlateCameraReport'),
      copied:clipboard.includes('export function SlateCameraReport')&&clipboard.includes('verified:film-production-operations:slate-camera-report')
    };
  })()`);
  if (!film.codeLoaded || !film.copied || !film.stateChanged)
    throw new Error(`Film interaction or copy failed: ${JSON.stringify(film)}`);
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  const filmMobile = await evaluate(
    `(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,targets:[...document.querySelectorAll('[data-fabrik-preview] button')].map(button=>Math.round(button.getBoundingClientRect().height))}))()`,
  );
  if (
    filmMobile.scrollWidth > filmMobile.width ||
    !filmMobile.targets.length ||
    filmMobile.targets.some((height) => height < 44)
  )
    throw new Error(`Film mobile layout failed: ${JSON.stringify(filmMobile)}`);

  await send("Emulation.clearDeviceMetricsOverride");
  await send("Page.navigate", { url: `${baseUrl}/components/venue-load-in-slots` });
  await waitFor(
    `Boolean(document.querySelector('[data-verified-preview="verified:live-event-production-operations:venue-load-in-slots"]'))`,
    "live-event load-in preview",
  );
  await waitFor(
    `Boolean(document.querySelector('[data-code-loaded="verified:live-event-production-operations:venue-load-in-slots"]'))`,
    "live-event exact source",
  );
  await waitFor(
    `Boolean(document.querySelector('[data-fabrik-preview="verified:live-event-production-operations:venue-load-in-slots"]')&&document.querySelector('[data-code-loaded="verified:live-event-production-operations:venue-load-in-slots"]'))`,
    "stable live-event preview and source",
  );
  await new Promise((resolve) => setTimeout(resolve, 500));
  const liveEvent = await evaluate(`(async()=>{
    const preview=document.querySelector('[data-fabrik-preview="verified:live-event-production-operations:venue-load-in-slots"]');
    const output=preview.querySelector('output');
    const before=output?.textContent;
    const advance=[...preview.querySelectorAll('button')].find(button=>button.textContent.includes('تقدّم الحالة'));
    advance.click();
    await new Promise(resolve=>setTimeout(resolve,250));
    if(output?.textContent===before){
      advance.click();
      await new Promise(resolve=>setTimeout(resolve,250));
    }
    document.querySelector('button[aria-label="Copy code"]').click();
    await new Promise(resolve=>setTimeout(resolve,250));
    const clipboard=await navigator.clipboard.readText();
    return {
      announcement:preview.querySelector('output')?.textContent,
      stateChanged:output?.textContent!==before,
      codeLoaded:document.body.innerText.includes('export function VenueLoadInSlots'),
      copied:clipboard.includes('export function VenueLoadInSlots')&&clipboard.includes('verified:live-event-production-operations:venue-load-in-slots')
    };
  })()`);
  if (!liveEvent.codeLoaded || !liveEvent.copied || !liveEvent.stateChanged)
    throw new Error(`Live-event interaction or copy failed: ${JSON.stringify(liveEvent)}`);
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  const liveEventMobile = await evaluate(
    `(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,targets:[...document.querySelectorAll('[data-fabrik-preview] button')].map(button=>Math.round(button.getBoundingClientRect().height))}))()`,
  );
  if (
    liveEventMobile.scrollWidth > liveEventMobile.width ||
    !liveEventMobile.targets.length ||
    liveEventMobile.targets.some((height) => height < 44)
  )
    throw new Error(`Live-event mobile layout failed: ${JSON.stringify(liveEventMobile)}`);

  await send("Emulation.clearDeviceMetricsOverride");
  await send("Page.navigate", { url: `${baseUrl}/components/intake-triage-queue` });
  await waitFor(
    `Boolean(document.querySelector('[data-verified-preview="verified:emergency-shelter-operations:intake-triage-queue"]'))`,
    "emergency-shelter intake preview",
  );
  await waitFor(
    `Boolean(document.querySelector('[data-fabrik-preview="verified:emergency-shelter-operations:intake-triage-queue"]'))`,
    "emergency-shelter rendered component",
  );
  await waitFor(
    `Boolean(document.querySelector('[data-code-loaded="verified:emergency-shelter-operations:intake-triage-queue"]'))`,
    "emergency-shelter exact source",
  );
  await waitFor(
    `Boolean(document.querySelector('[data-fabrik-preview="verified:emergency-shelter-operations:intake-triage-queue"]')&&document.querySelector('[data-code-loaded="verified:emergency-shelter-operations:intake-triage-queue"]'))`,
    "stable emergency-shelter preview and source",
  );
  await new Promise((resolve) => setTimeout(resolve, 500));
  const shelter = await evaluate(`(async()=>{
    const preview=document.querySelector('[data-fabrik-preview="verified:emergency-shelter-operations:intake-triage-queue"]');
    if(!preview)return {announcement:null,codeLoaded:false,copied:false};
    preview.querySelector('button').click();
    await new Promise(resolve=>setTimeout(resolve,250));
    document.querySelector('button[aria-label="Copy code"]').click();
    await new Promise(resolve=>setTimeout(resolve,250));
    const clipboard=await navigator.clipboard.readText();
    return {
      announcement:preview.querySelector('output')?.textContent,
      codeLoaded:document.body.innerText.includes('export function IntakeTriageQueue'),
      copied:clipboard.includes('export function IntakeTriageQueue')&&clipboard.includes('verified:emergency-shelter-operations:intake-triage-queue')
    };
  })()`);
  if (!shelter.codeLoaded || !shelter.copied || !shelter.announcement?.includes("قُدمت أسرة النور"))
    throw new Error(`Emergency-shelter interaction or copy failed: ${JSON.stringify(shelter)}`);
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  const shelterMobile = await evaluate(
    `(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,targets:[...document.querySelectorAll('[data-fabrik-preview] button')].map(button=>Math.round(button.getBoundingClientRect().height))}))()`,
  );
  if (
    shelterMobile.scrollWidth > shelterMobile.width ||
    !shelterMobile.targets.length ||
    shelterMobile.targets.some((height) => height < 44)
  )
    throw new Error(`Emergency-shelter mobile layout failed: ${JSON.stringify(shelterMobile)}`);

  await send("Emulation.clearDeviceMetricsOverride");
  await send("Page.navigate", { url: `${baseUrl}/components/incoming-crate-acclimation` });
  await waitFor(
    `Boolean(document.querySelector('[data-verified-preview="verified:museum-exhibition-logistics:incoming-crate-acclimation"]'))`,
    "museum incoming-crate preview",
  );
  await waitFor(
    `Boolean(document.querySelector('[data-fabrik-preview="verified:museum-exhibition-logistics:incoming-crate-acclimation"]')&&document.querySelector('[data-code-loaded="verified:museum-exhibition-logistics:incoming-crate-acclimation"]'))`,
    "stable museum preview and source",
  );
  await new Promise((resolve) => setTimeout(resolve, 500));
  const museum = await evaluate(`(async()=>{
    const preview=document.querySelector('[data-fabrik-preview="verified:museum-exhibition-logistics:incoming-crate-acclimation"]');
    if(!preview)return {announcement:null,codeLoaded:false,copied:false};
    preview.querySelectorAll('button')[1].click();
    await new Promise(resolve=>setTimeout(resolve,250));
    document.querySelector('button[aria-label="Copy code"]').click();
    await new Promise(resolve=>setTimeout(resolve,250));
    const clipboard=await navigator.clipboard.readText();
    return {
      announcement:preview.querySelector('output')?.textContent,
      codeLoaded:document.body.innerText.includes('export function IncomingCrateAcclimation'),
      copied:clipboard.includes('export function IncomingCrateAcclimation')&&clipboard.includes('verified:museum-exhibition-logistics:incoming-crate-acclimation')
    };
  })()`);
  if (!museum.codeLoaded || !museum.copied || !museum.announcement?.includes("CR-23"))
    throw new Error(`Museum interaction or copy failed: ${JSON.stringify(museum)}`);
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  const museumMobile = await evaluate(
    `(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,targets:[...document.querySelectorAll('[data-fabrik-preview] button')].map(button=>Math.round(button.getBoundingClientRect().height))}))()`,
  );
  if (
    museumMobile.scrollWidth > museumMobile.width ||
    !museumMobile.targets.length ||
    museumMobile.targets.some((height) => height < 44)
  )
    throw new Error(`Museum mobile layout failed: ${JSON.stringify(museumMobile)}`);

  await send("Emulation.clearDeviceMetricsOverride");
  await send("Page.navigate", { url: `${baseUrl}/components/terminology-decision-ledger` });
  await waitFor(
    `Boolean(document.querySelector('[data-verified-preview="verified:translation-localization-operations:terminology-decision-ledger"]'))`,
    "localization terminology preview",
  );
  await waitFor(
    `Boolean(document.querySelector('[data-fabrik-preview="verified:translation-localization-operations:terminology-decision-ledger"]')&&document.querySelector('[data-code-loaded="verified:translation-localization-operations:terminology-decision-ledger"]'))`,
    "stable localization preview and source",
  );
  await new Promise((resolve) => setTimeout(resolve, 500));
  const localization = await evaluate(`(async()=>{
    const preview=document.querySelector('[data-fabrik-preview="verified:translation-localization-operations:terminology-decision-ledger"]');
    if(!preview)return {announcement:null,codeLoaded:false,copied:false};
    preview.querySelectorAll('button')[1].click();
    await new Promise(resolve=>setTimeout(resolve,250));
    document.querySelector('button[aria-label="Copy code"]').click();
    await new Promise(resolve=>setTimeout(resolve,250));
    const clipboard=await navigator.clipboard.readText();
    return {
      announcement:preview.querySelector('output')?.textContent,
      codeLoaded:document.body.innerText.includes('export function TerminologyDecisionLedger'),
      copied:clipboard.includes('export function TerminologyDecisionLedger')&&clipboard.includes('verified:translation-localization-operations:terminology-decision-ledger')
    };
  })()`);
  if (
    !localization.codeLoaded ||
    !localization.copied ||
    !localization.announcement?.includes("حيّز العمل")
  )
    throw new Error(`Localization interaction or copy failed: ${JSON.stringify(localization)}`);
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  const localizationMobile = await evaluate(
    `(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,targets:[...document.querySelectorAll('[data-fabrik-preview] button')].map(button=>Math.round(button.getBoundingClientRect().height))}))()`,
  );
  if (
    localizationMobile.scrollWidth > localizationMobile.width ||
    !localizationMobile.targets.length ||
    localizationMobile.targets.some((height) => height < 44)
  )
    throw new Error(`Localization mobile layout failed: ${JSON.stringify(localizationMobile)}`);

  await send("Emulation.clearDeviceMetricsOverride");
  await send("Page.navigate", { url: `${baseUrl}/components/tech-pack-measurement-review` });
  await waitFor(
    `Boolean(document.querySelector('[data-fabrik-preview="verified:fashion-garment-production:tech-pack-measurement-review"]')&&document.querySelector('[data-code-loaded="verified:fashion-garment-production:tech-pack-measurement-review"]'))`,
    "stable garment preview and source",
  );
  await new Promise((resolve) => setTimeout(resolve, 500));
  const garment = await evaluate(`(async()=>{
    const preview=document.querySelector('[data-fabrik-preview="verified:fashion-garment-production:tech-pack-measurement-review"]');
    if(!preview)return {announcement:null,codeLoaded:false,copied:false};
    const target=[...preview.querySelectorAll('button')].find(button=>button.textContent.includes('فتحة الكم'));
    target?.click();
    await new Promise(resolve=>setTimeout(resolve,250));
    if(!preview.querySelector('output')?.textContent.includes('فتحة الكم')){
      target?.click();
      await new Promise(resolve=>setTimeout(resolve,250));
    }
    document.querySelector('button[aria-label="Copy code"]').click();
    await new Promise(resolve=>setTimeout(resolve,250));
    const clipboard=await navigator.clipboard.readText();
    return {announcement:preview.querySelector('output')?.textContent,codeLoaded:document.body.innerText.includes('export function TechPackMeasurementReview'),copied:clipboard.includes('export function TechPackMeasurementReview')&&clipboard.includes('verified:fashion-garment-production:tech-pack-measurement-review')};
  })()`);
  if (!garment.codeLoaded || !garment.copied || !garment.announcement?.includes("فتحة الكم"))
    throw new Error(`Garment interaction or copy failed: ${JSON.stringify(garment)}`);
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  const garmentMobile = await evaluate(
    `(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,targets:[...document.querySelectorAll('[data-fabrik-preview] button')].map(button=>Math.round(button.getBoundingClientRect().height))}))()`,
  );
  if (
    garmentMobile.scrollWidth > garmentMobile.width ||
    !garmentMobile.targets.length ||
    garmentMobile.targets.some((height) => height < 44)
  )
    throw new Error(`Garment mobile layout failed: ${JSON.stringify(garmentMobile)}`);

  await send("Emulation.clearDeviceMetricsOverride");
  await send("Page.navigate", { url: `${baseUrl}/components/manuscript-copyedit-query-board` });
  await waitFor(
    `Boolean(document.querySelector('[data-fabrik-preview="verified:publishing-print-production:manuscript-copyedit-query-board"]')&&document.querySelector('[data-code-loaded="verified:publishing-print-production:manuscript-copyedit-query-board"]'))`,
    "stable publishing preview and source",
  );
  await new Promise((resolve) => setTimeout(resolve, 500));
  const publishing = await evaluate(`(async()=>{
    const preview=document.querySelector('[data-fabrik-preview="verified:publishing-print-production:manuscript-copyedit-query-board"]');
    if(!preview)return {announcement:null,codeLoaded:false,copied:false};
    const target=preview.querySelector('button');target?.click();await new Promise(resolve=>setTimeout(resolve,250));
    if(!preview.querySelector('output')?.textContent.includes('1 من 3')){target?.click();await new Promise(resolve=>setTimeout(resolve,250));}
    document.querySelector('button[aria-label="Copy code"]').click();await new Promise(resolve=>setTimeout(resolve,250));
    const clipboard=await navigator.clipboard.readText();return {announcement:preview.querySelector('output')?.textContent,codeLoaded:document.body.innerText.includes('export function ManuscriptCopyeditQueryBoard'),copied:clipboard.includes('export function ManuscriptCopyeditQueryBoard')&&clipboard.includes('verified:publishing-print-production:manuscript-copyedit-query-board')};
  })()`);
  if (!publishing.codeLoaded || !publishing.copied || !publishing.announcement?.includes("1 من 3"))
    throw new Error(`Publishing interaction or copy failed: ${JSON.stringify(publishing)}`);
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  const publishingMobile = await evaluate(
    `(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,targets:[...document.querySelectorAll('[data-fabrik-preview] button')].map(control=>Math.round(control.getBoundingClientRect().height))}))()`,
  );
  if (
    publishingMobile.scrollWidth > publishingMobile.width ||
    !publishingMobile.targets.length ||
    publishingMobile.targets.some((height) => height < 44)
  )
    throw new Error(`Publishing mobile layout failed: ${JSON.stringify(publishingMobile)}`);

  await send("Emulation.clearDeviceMetricsOverride");
  await send("Page.navigate", { url: `${baseUrl}/components/variety-trial-fieldbook` });
  await waitFor(
    `Boolean(document.querySelector('[data-fabrik-preview="verified:seed-breeding-production:variety-trial-fieldbook"]')&&document.querySelector('[data-code-loaded="verified:seed-breeding-production:variety-trial-fieldbook"]'))`,
    "stable seed-production preview and source",
  );
  await new Promise((resolve) => setTimeout(resolve, 500));
  const seedProduction = await evaluate(`(async()=>{
    const preview=document.querySelector('[data-fabrik-preview="verified:seed-breeding-production:variety-trial-fieldbook"]');
    if(!preview)return {announcement:null,codeLoaded:false,copied:false};
    preview.querySelectorAll('button')[1]?.click();await new Promise(resolve=>setTimeout(resolve,250));
    document.querySelector('button[aria-label="Copy code"]').click();await new Promise(resolve=>setTimeout(resolve,250));
    const clipboard=await navigator.clipboard.readText();return {announcement:preview.querySelector('output')?.textContent,codeLoaded:document.body.innerText.includes('export function VarietyTrialFieldbook'),copied:clipboard.includes('export function VarietyTrialFieldbook')&&clipboard.includes('verified:seed-breeding-production:variety-trial-fieldbook')};
  })()`);
  if (
    !seedProduction.codeLoaded ||
    !seedProduction.copied ||
    !seedProduction.announcement?.includes("A2")
  )
    throw new Error(
      `Seed-production interaction or copy failed: ${JSON.stringify(seedProduction)}`,
    );
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  const seedProductionMobile = await evaluate(
    `(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,targets:[...document.querySelectorAll('[data-fabrik-preview] button')].map(control=>Math.round(control.getBoundingClientRect().height))}))()`,
  );
  if (
    seedProductionMobile.scrollWidth > seedProductionMobile.width ||
    !seedProductionMobile.targets.length ||
    seedProductionMobile.targets.some((height) => height < 44)
  )
    throw new Error(
      `Seed-production mobile layout failed: ${JSON.stringify(seedProductionMobile)}`,
    );

  const auditDirectory = process.env.FABRIK_VISUAL_AUDIT_DIR;
  if (auditDirectory) {
    const auditCategory = process.env.FABRIK_VISUAL_AUDIT_CATEGORY;
    const audits = [
      "stratigraphic-section-logger",
      "rock-sample-custody",
      "structural-measurement-plot",
      "drill-core-interval-log",
      "thin-section-request-batch",
      "fossil-locality-permit-log",
      "outcrop-hazard-observation",
      "geochemical-assay-qc",
      "field-traverse-notebook",
      "map-unit-correlation-board",
    ].map((slug) => ({ slug, category: "geology-field-operations" }));
    audits.push(
      ...[
        "scene-breakdown-board",
        "call-sheet-assembler",
        "shot-list-sequencer",
        "continuity-take-log",
        "slate-camera-report",
        "location-readiness-check",
        "talent-release-register",
        "equipment-checkout-manifest",
        "dailies-review-session",
        "delivery-package-qc",
      ].map((slug) => ({ slug, category: "film-production-operations" })),
    );
    audits.push(
      ...[
        "venue-load-in-slots",
        "stage-plot-patch-map",
        "credential-zone-matrix",
        "artist-rider-fulfillment",
        "temporary-power-planner",
        "radio-channel-assignment",
        "backstage-changeover-clock",
        "merchandise-settlement-sheet",
        "sponsor-activation-inspection",
        "strike-asset-return",
      ].map((slug) => ({ slug, category: "live-event-production-operations" })),
    );
    audits.push(
      ...[
        "intake-triage-queue",
        "household-bed-assignment",
        "accessible-accommodation-match",
        "dormitory-quiet-hours-zoning",
        "meal-service-allergen-board",
        "medication-refrigeration-log",
        "reunification-message-desk",
        "pet-co-sheltering-roster",
        "volunteer-shift-handoff",
        "demobilization-exit-checklist",
      ].map((slug) => ({ slug, category: "emergency-shelter-operations" })),
    );
    audits.push(
      ...[
        "incoming-crate-acclimation",
        "gallery-tool-check-in",
        "display-case-seal-test",
        "ipm-trap-inspection-map",
        "lender-credit-line-proof",
        "object-movement-escort",
        "exhibit-cleaning-boundary",
        "emergency-salvage-priority-map",
        "courier-travel-pack",
        "outgoing-crate-packout",
      ].map((slug) => ({ slug, category: "museum-exhibition-logistics" })),
    );
    audits.push(
      ...[
        "terminology-decision-ledger",
        "bilingual-segment-qa",
        "subtitle-spotting-sheet",
        "rtl-layout-review",
        "voiceover-casting-grid",
        "transcreation-approval-room",
        "website-locale-release",
        "certified-translation-packet",
        "localization-bug-triage",
        "linguistic-signoff-dashboard",
      ].map((slug) => ({ slug, category: "translation-localization-operations" })),
    );
    audits.push(
      ...[
        "tech-pack-measurement-review",
        "fabric-roll-inspection-map",
        "marker-nesting-yield-planner",
        "cutting-bundle-tracker",
        "sewing-line-balance-board",
        "inline-quality-defect-map",
        "trim-color-approval-desk",
        "fit-session-comment-sheet",
        "wash-test-shrinkage-log",
        "shipment-aql-release",
      ].map((slug) => ({ slug, category: "fashion-garment-production" })),
    );
    audits.push(
      ...[
        "manuscript-copyedit-query-board",
        "book-pagination-proof",
        "cover-spine-calculator",
        "image-rights-caption-ledger",
        "prepress-color-separation-check",
        "print-signature-imposition-map",
        "paper-stock-press-sheet",
        "press-proof-approval",
        "bindery-finishing-route",
        "edition-release-manifest",
      ].map((slug) => ({ slug, category: "publishing-print-production" })),
    );
    audits.push(
      ...[
        "variety-trial-fieldbook",
        "isolation-pollination-plan",
        "germination-test-tray",
        "seed-purity-workbench",
        "breeder-generation-advance",
        "seed-treatment-batch",
        "conditioning-line-balance",
        "certification-field-inspection",
        "bag-label-reconciliation",
        "genebank-accession-release",
      ].map((slug) => ({ slug, category: "seed-breeding-production" })),
    );
    await mkdir(auditDirectory, { recursive: true });
    await send("Emulation.setDeviceMetricsOverride", {
      width: 1280,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    for (const { slug, category } of audits.filter(
      (audit) => !auditCategory || audit.category === auditCategory,
    )) {
      await send("Page.navigate", { url: `${baseUrl}/components/${slug}` });
      await waitFor(
        `Boolean(document.querySelector('[data-verified-preview="verified:${category}:${slug}"]'))`,
        `${slug} preview`,
      );
      await waitFor(
        `Boolean(document.querySelector('[data-code-loaded="verified:${category}:${slug}"]'))`,
        `${slug} exact source`,
      );
      const { data } = await send("Page.captureScreenshot", { format: "png" });
      await writeFile(join(auditDirectory, `${slug}.png`), Buffer.from(data, "base64"));
    }
  }
  console.log(
    JSON.stringify({
      result,
      mobile,
      botanical,
      botanicalMobile,
      observatory,
      observatoryMobile,
      archaeology,
      archaeologyMobile,
      geology,
      geologyMobile,
      film,
      filmMobile,
      liveEvent,
      liveEventMobile,
      shelter,
      shelterMobile,
      museum,
      museumMobile,
      localization,
      localizationMobile,
      garment,
      garmentMobile,
      publishing,
      publishingMobile,
      seedProduction,
      seedProductionMobile,
    }),
  );
} finally {
  socket?.close();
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
