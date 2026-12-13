import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// Execute the actual production inline script, not a copied implementation.
const layout = readFileSync(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8');
const script = layout.match(/<script is:inline>([\s\S]*?)<\/script>/)[1];
class Node {
  constructor(attrs = {}, text = '') { this.attrs = { ...attrs }; this.dataset = {}; this.textContent = text; this.events = {}; this.style = {}; }
  getAttribute(key) { return this.attrs[key] ?? null; }
  setAttribute(key, value) { this.attrs[key] = String(value); }
  hasAttribute(key) { return key in this.attrs; }
  addEventListener(name, fn) { this.events[name] = fn; }
}
function boot({ url = 'https://example.test/alexliu.readme/', saved = null, browser = ['en-US'], denied = false } = {}) {
  const root = new Node(); root.dataset = { titleZh: '中文标题', titleEn: 'English title', descriptionZh: '中文描述', descriptionEn: 'English description' }; root.classList = { add() {} }; root.scrollHeight = 1000;
  const title = new Node({}, '中文'); title.dataset.i18nEn = 'English';
  const aria = new Node({ 'aria-label': '主导航' }); aria.dataset.i18nAriaEn = 'Primary navigation';
  const pdf = new Node({ href: '/alexliu.readme/resume/zh.pdf', download: '' }); pdf.dataset.i18nHrefEn = '/alexliu.readme/resume/en.pdf';
  const original = new Node({ href: '/alexliu.readme/writing-assets/diagram.zh.svg' }); original.dataset.i18nHrefEn = '/alexliu.readme/writing-assets/diagram.en.svg';
  const image = new Node({ src: '/alexliu.readme/zh.jpg', alt: '中文图', width: '100', height: '90' }); Object.assign(image.dataset, { i18nSrcEn: '/alexliu.readme/en.jpg', i18nAltEn: 'English image', i18nWidthEn: '100', i18nHeightEn: '95' });
  const film = new Node({ src: '/alexliu.readme/film/rain-zh.mp4' });
  film.dataset.i18nSrcEn = '/alexliu.readme/film/rain-en.mp4';
  const page = new Node({ href: '/alexliu.readme/projects/?view=selected#open-source' });
  const aliases = new Node({ href: '/alexliu.readme/404.html?entry=test#recovery' });
  const skipped = ['/alexliu.readme/rss.xml', '/alexliu.readme/photo.png?size=2#crop', 'mailto:alex@example.test', 'https://elsewhere.test/page/?q=1#source', '#monetization'].map(href => new Node({ href }));
  const toggle = new Node(); const label = new Node(); const marker = new Node(); const manifest = new Node({ href: '/alexliu.readme/site.webmanifest' });
  let current = new URL(url); let stored = saved;
  const location = { get href() { return current.href; }, get origin() { return current.origin; } };
  const bySelector = { '[data-i18n-en]': [title], '[data-i18n-aria-en]': [aria], '[data-i18n-alt-en]': [image], '[data-i18n-href-en]': [pdf, original], '[data-i18n-src-en]': [image, film], '[data-i18n-width-en]': [image], '[data-i18n-height-en]': [image], 'a[href]': [page, aliases, pdf, original, ...skipped] };
  const document = { documentElement: root, title: '', querySelectorAll: selector => bySelector[selector] || [], querySelector: selector => ({ '[data-language-toggle]': toggle, '[data-language-label]': label, 'link[rel="manifest"]': manifest, '.top-rule span': marker })[selector] || null };
  vm.runInNewContext(script, { document, location, navigator: { languages: browser }, localStorage: { getItem() { if (denied) throw new Error('blocked'); return stored; }, setItem(_key, value) { if (denied) throw new Error('blocked'); stored = value; } }, history: { replaceState(_state, _title, value) { current = new URL(value, current); } }, URL, innerHeight: 800, scrollY: 0, addEventListener() {} });
  return { root, document, title, aria, pdf, original, image, film, page, aliases, skipped, toggle, current: () => current, click: () => toggle.events.click() };
}

test('blocked storage preserves a deliberate Chinese choice through the next HTML page', () => {
  const first = boot({ denied: true });
  assert.equal(first.root.lang, 'en');
  first.click();
  assert.equal(first.root.lang, 'zh-CN');
  assert.equal(first.current().searchParams.get('lang'), 'zh');
  const target = first.page.getAttribute('href');
  assert.equal(target, '/alexliu.readme/projects/?view=selected&lang=zh#open-source');
  const next = boot({ denied: true, url: `https://example.test${target}` });
  assert.equal(next.root.lang, 'zh-CN');
  assert.equal(next.aria.getAttribute('aria-label'), '主导航');
});

test('only supported URL/storage values take priority; zh-CN is a Chinese alias', () => {
  assert.equal(boot({ url: 'https://example.test/alexliu.readme/?lang=zh-CN', saved: 'en' }).root.lang, 'zh-CN');
  assert.equal(boot({ url: 'https://example.test/alexliu.readme/?lang=invalid', saved: 'en', browser: ['zh-CN'] }).root.lang, 'en');
  assert.equal(boot({ url: 'https://example.test/alexliu.readme/?lang=en', saved: 'zh' }).root.lang, 'en');
  assert.equal(boot({ saved: 'zh-CN', browser: ['en-US'] }).root.lang, 'zh-CN');
  assert.equal(boot({ saved: 'invalid', browser: ['zh-HK'] }).root.lang, 'zh-CN');
  assert.equal(boot({ saved: 'invalid', browser: ['fr-FR'] }).root.lang, 'zh-CN');
});

test('HTML queries/fragments survive switching while resources and external targets stay clean', () => {
  const app = boot({ url: 'https://example.test/alexliu.readme/?entry=website&lang=zh#selected' });
  const skipped = app.skipped.map(node => node.getAttribute('href'));
  app.click();
  assert.equal(app.current().href, 'https://example.test/alexliu.readme/?entry=website&lang=en#selected');
  assert.equal(app.aliases.getAttribute('href'), '/alexliu.readme/404.html?entry=test&lang=en#recovery');
  assert.deepEqual(app.skipped.map(node => node.getAttribute('href')), skipped);
  assert.equal(app.pdf.getAttribute('href'), '/alexliu.readme/resume/en.pdf');
  assert.equal(app.original.getAttribute('href'), '/alexliu.readme/writing-assets/diagram.en.svg');
  assert.equal(app.image.getAttribute('src'), '/alexliu.readme/en.jpg');
  assert.equal(app.image.getAttribute('height'), '95');
  assert.equal(app.title.textContent, 'English');
  app.click();
  assert.equal(app.pdf.getAttribute('href'), '/alexliu.readme/resume/zh.pdf');
  assert.equal(app.original.getAttribute('href'), '/alexliu.readme/writing-assets/diagram.zh.svg');
  assert.equal(app.image.getAttribute('height'), '90');
  assert.equal(app.title.textContent, '中文');
});

test('the film follows the requested language and the language switch', () => {
  const app = boot({ url: 'https://example.test/alexliu.readme/?lang=en#film', saved: 'zh' });
  assert.equal(app.film.getAttribute('src'), '/alexliu.readme/film/rain-en.mp4');
  app.click();
  assert.equal(app.film.getAttribute('src'), '/alexliu.readme/film/rain-zh.mp4');
  assert.equal(app.current().hash, '#film');
  app.click();
  assert.equal(app.film.getAttribute('src'), '/alexliu.readme/film/rain-en.mp4');
});
