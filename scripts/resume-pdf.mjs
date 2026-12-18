/**
 * Prints the /resume/ page of the static build to a PDF, so the download is
 * the same document as the page.
 *
 *   npm run resume:pdf
 *
 * Builds the site, serves out/ on a local port, prints with headless Chrome
 * and writes public/Bodrul_Amin_resume.pdf (and the copy in out/).
 * Set CHROME to the Chrome binary if it is not in the default macOS place.
 */
import { createServer } from "node:http";
import { readFile, copyFile, mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import path from "node:path";

const root = path.resolve("out");
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".jpeg": "image/jpeg", ".pdf": "application/pdf" };

const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(root, p);
  if (!file.startsWith(root)) return res.writeHead(403).end();
  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});

await new Promise((r) => server.listen(0, "127.0.0.1", r));
const { port } = server.address();
const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const target = path.resolve("public/Bodrul_Amin_resume.pdf");
// A throwaway profile, so headless Chrome never waits on a running Chrome.
const profile = await mkdtemp(path.join(os.tmpdir(), "resume-pdf-"));

try {
  // Async: the local server above has to keep answering while Chrome loads the page.
  await promisify(execFile)(
    chrome,
    [
      "--headless=new",
      `--user-data-dir=${profile}`,
      "--no-first-run",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--virtual-time-budget=5000",
      `--print-to-pdf=${target}`,
      `http://127.0.0.1:${port}/resume/`,
    ],
    { timeout: 60_000 },
  );
  await copyFile(target, path.join(root, "Bodrul_Amin_resume.pdf"));
  console.log(`Wrote ${path.relative(process.cwd(), target)}`);
} finally {
  server.close();
  await rm(profile, { recursive: true, force: true });
}
