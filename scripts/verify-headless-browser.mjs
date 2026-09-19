import { mkdtemp, rm } from "node:fs/promises";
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
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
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
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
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
      total:body.toLowerCase().includes('1000 verified')||body.toLowerCase().includes('1,000 verified')
    };
  })()`);
  assert(phase10.stateChanged, "Phase 10 interaction did not change its announced state");
  assert(phase10.codeLoaded, "Phase 10 implementation did not render");
  assert(phase10.copied, "Phase 10 copy control did not place its implementation on the clipboard");
  assert(phase10.total, "The derived 1000 verified total is not visible");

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
  assert(icons.iconWidth === 48 && icons.iconHeight === 48, "Icon glyphs must render at 48px");
  assert(
    icons.fieldWidth === 80 && icons.fieldHeight === 80,
    "Icon preview fields must render at 80px",
  );
  assert(icons.cardHeight >= 176, "Icon cards must retain their expanded presentation height");

  console.log(JSON.stringify({ phase10, mobile, icons }));
} finally {
  try {
    if (socket?.readyState === WebSocket.OPEN) await send("Browser.close");
  } catch {
    chrome.kill();
  }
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
