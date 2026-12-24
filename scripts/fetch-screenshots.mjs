// Saves real screenshots into public/projects/<name>:
// first the images each repository's README shows, otherwise a capture of the live demo.
import { mkdir, rm, writeFile } from "node:fs/promises";

const projects = {
  relaydesk: "https://relaydesk.mahsanasiry0.workers.dev/demo",
  sourceledger: "https://sourceledger.mahsanasiry0.workers.dev/",
  skillswap: "https://mahsanasiry.github.io/skillswap/",
  jobtrail: "https://mahsanasiry.github.io/jobtrail/",
  // Free Render instances sleep, so a capture could show a loading page: README images only, or no image.
  trustlens: null,
  studybridge: null,
};

async function download(url) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return Buffer.from(await response.arrayBuffer());
    } catch (error) {
      if (attempt === 3) throw error;
    }
  }
}

async function fromReadme(repo, folder) {
  const base = `https://raw.githubusercontent.com/mahsanasiry/${repo}/main`;
  const readme = (await download(`${base}/README.md`)).toString("utf8");
  const paths = [...readme.matchAll(/docs\/screenshots\/[\w.-]+\.(?:png|jpe?g|webp)/gi)].map((match) => match[0]);
  const wanted = [...new Set(paths)].filter((path) => !path.includes("mobile")).slice(0, 3);

  for (const [index, path] of wanted.entries()) {
    const file = path.split("/").pop();
    const image = await download(`${base}/${path}`);
    await writeFile(`${folder}/${index + 1}-${file.toLowerCase()}`, image);
    // Remove the copy that an earlier version of this script saved without a number.
    await rm(`${folder}/${file}`, { force: true });
  }
  return wanted.length;
}

async function fromDemo(url, folder) {
  const { chromium } = await import("playwright-core");
  // Uses the Microsoft Edge that is already installed with Windows.
  const browser = await chromium.launch({ channel: "msedge" });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(url, { waitUntil: "load", timeout: 60000 });
    await page.waitForTimeout(3000);
    await page.screenshot({ path: `${folder}/1-home.png` });
  } finally {
    await browser.close();
  }
}

for (const [name, demo] of Object.entries(projects)) {
  const folder = `public/projects/${name}`;
  await mkdir(folder, { recursive: true });
  try {
    let count = 0;
    try {
      count = await fromReadme(name, folder);
    } catch (error) {
      console.warn(`${name}: could not read repository images (${error.message})`);
    }
    if (count === 0 && demo) await fromDemo(demo, folder);
    if (count === 0 && !demo) {
      console.log(`NOTE    ${name}: the README shows no screenshots, so the page has no image`);
      continue;
    }
    console.log(`OK      ${name}: ${count ? `${count} from the repository` : "captured from the live demo"}`);
  } catch (error) {
    process.exitCode = 1;
    console.error(`FAILED  ${name}: ${error.message.split("\n")[0]}`);
  }
}
