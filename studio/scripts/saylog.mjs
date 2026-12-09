// saylog.mjs: open a render(t) page, let every shot module set up, and print what say() returned
// (window.GS_SAY) as JSON on stdout. Used by gs_web.py hold (the on-screen-time check).
//   node saylog.mjs <motion-showreel scripts dir> <page.html> <WxH>
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [scriptsDir, pageFile, size] = process.argv.slice(2);
const lib = await import(pathToFileURL(path.join(scriptsDir, 'lib', 'browser.mjs')).href);
const target = lib.resolveTarget(pageFile);
const { w, h } = lib.parseSize(size);
const chromium = await lib.loadChromium(target.root);
const { server, port } = await lib.serve(target.root);
const browser = await lib.launch(chromium);
try {
  const page = await lib.openPage(browser, { port, rel: target.rel, w, h });
  await page.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
  const out = await page.evaluate(() => ({
    shots: window.GS_SPEC.shots.map(s => ({ id: s.id, dur: s.dur })),
    say: window.GS_SAY || [],
  }));
  process.stdout.write(JSON.stringify(out));
} finally {
  await browser.close().catch(() => {});
  server.close();
}
