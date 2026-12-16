/**
 * Records the home page's 3D flight (chapter one) for phones, and the posters shown before the
 * live scene starts. Needs a running dev or production server and Playwright's Chromium.
 *
 *   node scripts/record-flight.mjs http://localhost:3000/en
 *
 * Writes frames to .flight-frames/, then encodes public/video/flight-portrait.mp4 with ffmpeg
 * (a keyframe every 6 frames so scroll scrubbing stays smooth), and refreshes
 * public/images/journey/orbit-tall.webp and orbit-wide.webp. Only the canvas is captured: the
 * captions, status panel and mist stay live HTML on top of the video.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3000/en";
const FRAMES = Number(process.env.FRAMES ?? 180);
const FPS = 30;
const out = ".flight-frames";

const browser = await chromium.launch({ headless: true, args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] });

async function open(width, height) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.goto(`${base}${base.includes("?") ? "&" : "?"}flight-record`, { waitUntil: "networkidle", timeout: 120000 });
  await page.addStyleTag({ content: "body *{visibility:hidden!important} canvas{visibility:visible!important}" });
  const canvas = page.locator("section[aria-label] canvas").first();
  await canvas.waitFor({ state: "attached", timeout: 60000 });
  await page.waitForTimeout(8000); // textures and shaders
  return { page, canvas };
}

async function frame(page, canvas, q, file) {
  await page.evaluate((value) => {
    window.__flightQ = value;
  }, q);
  // Let the frame driver pick up the change and the GPU finish.
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
  await page.waitForTimeout(60);
  await canvas.screenshot({ path: file });
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
mkdirSync("public/video", { recursive: true });

// Phone video, portrait.
{
  const { page, canvas } = await open(720, 1440);
  for (let i = 0; i <= FRAMES; i++) {
    await frame(page, canvas, i / FRAMES, `${out}/f${String(i).padStart(4, "0")}.png`);
    if (i % 20 === 0) console.log(`frame ${i}/${FRAMES}`);
  }
  await frame(page, canvas, 0, `${out}/poster-tall.png`);
  await page.close();
}
// Wide poster for desktops (the live scene's first frame).
{
  const { page, canvas } = await open(1600, 1000);
  await frame(page, canvas, 0, `${out}/poster-wide.png`);
  await page.close();
}
await browser.close();

const ffmpeg = (...args) => execFileSync("ffmpeg", ["-loglevel", "error", "-y", ...args], { stdio: "inherit" });
ffmpeg(
  "-framerate", String(FPS), "-i", `${out}/f%04d.png`,
  "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-pix_fmt", "yuv420p",
  "-g", "6", "-keyint_min", "6", "-sc_threshold", "0", "-tune", "film",
  "-movflags", "+faststart", "-an", "public/video/flight-portrait.mp4",
);
ffmpeg("-i", `${out}/poster-tall.png`, "-vf", "scale=780:-2:flags=lanczos", "-quality", "80", "public/images/journey/orbit-tall.webp");
ffmpeg("-i", `${out}/poster-wide.png`, "-quality", "80", "public/images/journey/orbit-wide.webp");
rmSync(out, { recursive: true, force: true });
console.log("done");
