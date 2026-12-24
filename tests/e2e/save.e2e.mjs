// 두 탭에서 그릴 때와 저장 공간이 찼을 때 그림을 잃지 않는지 시험한다.
// 실행: PLAYWRIGHT_MODULE=<playwright 모듈 경로> node tests/e2e/save.e2e.mjs
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const pw = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const chromium = pw.chromium || pw.default.chromium;
const ROOT = process.env.SERVE_DIR || path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => {
  const p = decodeURIComponent(new URL(q.url, 'http://x').pathname), f = path.join(ROOT, p.endsWith('/') ? `${p}index.html` : p);
  if (!f.startsWith(path.resolve(ROOT)) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f));
});
await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${srv.address().port}/`;
const browser = await chromium.launch();
let failed = 0;
async function step(name, fn) {
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 }, timezoneId: 'Asia/Seoul', serviceWorkers: 'block' });
  const errors = [];
  ctx.on('page', (p) => { p.on('pageerror', (e) => errors.push(e.message)); p.on('dialog', (d) => d.accept()); });
  try { await fn(ctx); assert.deepEqual(errors, []); console.log('  ✓', name); } catch (e) { failed++; console.log('  ✗', name, '\n    ', e.message); }
  await ctx.close();
}
const stored = (page, key) => page.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
const open = async (ctx) => { const p = await ctx.newPage(); await p.goto(base); return p; };

const KEY = 'sketch-board:scene';
const count = (p) => p.evaluate((k) => JSON.parse(localStorage.getItem(k) || '{"elements":[]}').elements.length, KEY);
const shown = (p) => p.evaluate(() => window.__sketch.state.elements.length);
async function draw(p, x, y) {
  await p.bringToFront(); await p.keyboard.press('r');
  await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 60, y + 40, { steps: 3 }); await p.mouse.up();
}
const settle = (p) => p.waitForTimeout(500);
await step('다른 탭의 그림을 이어받아 그린다', async (ctx) => {
  const a = await open(ctx), b = await open(ctx);
  await draw(a, 400, 200); await draw(a, 400, 300); await draw(a, 400, 400); await settle(a);
  assert.equal(await shown(b), 3);
  await draw(b, 600, 300); await settle(b);
  assert.equal(await count(b), 4); assert.equal(await shown(a), 4);
});
await step('저장본이 그 사이에 바뀌었으면 덮어쓰지 않고 고르게 한다', async (ctx) => {
  const a = await open(ctx);
  await draw(a, 400, 200); await settle(a);
  // 같은 탭에서 바꾸면 storage 이벤트가 오지 않는다 = 이벤트를 놓친 탭
  await a.evaluate((k) => { const s = JSON.parse(localStorage.getItem(k)); s.elements.push({ ...s.elements[0], id: 'other', x: 0 }, { ...s.elements[0], id: 'other2', x: 9 }); localStorage.setItem(k, JSON.stringify(s)); }, KEY);
  await draw(a, 600, 300); await settle(a);
  assert.equal(await count(a), 3, '다른 탭 그림이 그대로'); assert.ok(await a.isVisible('.save-bar'));
  await a.click('.save-bar button:has-text("이 그림으로 저장")');
  assert.equal(await count(a), 2); assert.equal(await a.isVisible('.save-bar'), false);
});
await step('저장 공간이 차면 계속 알리고, 비우면 다시 저장한다', async (ctx) => {
  const a = await open(ctx);
  await draw(a, 400, 200); await settle(a);
  await a.evaluate(() => { let n = 1 << 20; for (let i = 0; n > 0; i++) { try { localStorage.setItem(`fill${i}`, 'x'.repeat(n)); } catch { n >>= 1; } } });
  for (let i = 0; i < 4; i++) await draw(a, 500 + i * 80, 400);
  await settle(a); await a.waitForTimeout(2500);
  assert.equal(await count(a), 1); assert.match(await a.textContent('.save-bar'), /저장하지 못했어요.*파일로 받아/);
  assert.ok(await a.isVisible('.save-bar button:has-text("파일로 저장")'));
  await a.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('fill')) localStorage.removeItem(k); });
  await a.click('.save-bar button:has-text("다시 저장")');
  assert.equal(await count(a), 5); assert.equal(await a.isVisible('.save-bar'), false);
});

await browser.close(); srv.close();
process.exit(failed ? 1 : 0);
