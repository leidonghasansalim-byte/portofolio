// Audit responsif: node tools/audit-responsif.mjs http://localhost:3000
import { chromium } from 'playwright';
import fs from 'fs';
const url = process.argv[2] || 'http://localhost:3000';
fs.mkdirSync('tools/shots', { recursive: true });
const sizes = [[320,640],[360,740],[390,844],[430,932],[600,900],[768,1024],[820,1180],[1024,768],[1280,800],[1440,900],[1920,1080],[844,390]];
const browser = await chromium.launch();
for (const [w, h] of sizes) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 900, hasTouch: w < 900 });
  const page = await ctx.newPage();
  await page.goto(url);
  await page.waitForTimeout(800);
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); });
  const r = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth, small = [], tiny = [];
    document.querySelectorAll('body *').forEach(el => {
      const b = el.getBoundingClientRect(), cs = getComputedStyle(el);
      if (!b.width || cs.display === 'none' || el.closest('[hidden]')) return;
      if (el.matches('a,button,select,textarea') && (b.height < 40 || b.width < 40) && cs.position !== 'absolute' && !el.closest('.skip-link'))
        small.push(`${el.tagName}.${el.className} "${(el.textContent || '').trim().slice(0, 20)}" ${Math.round(b.width)}x${Math.round(b.height)}`);
      if (parseFloat(cs.fontSize) < 11 && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()))
        tiny.push(`${el.tagName}.${el.className} ${cs.fontSize}`);
    });
    return { overflowX: document.documentElement.scrollWidth > vw, small: [...new Set(small)], tiny: [...new Set(tiny)] };
  });
  console.log(`${w}x${h}`, r.overflowX ? 'SCROLL HORIZONTAL!' : 'ok', '| tombol kecil:', r.small.length, '| teks kecil:', r.tiny.length);
  if (w < 860) r.small.forEach(s => console.log('   -', s));
  await page.screenshot({ path: `tools/shots/${w}x${h}.png`, fullPage: true });
  await ctx.close();
}
await browser.close();
