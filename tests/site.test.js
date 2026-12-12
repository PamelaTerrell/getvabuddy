import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { categories, lastReviewed, resources } from '../src/forms.js';

const forms = categories.flatMap(category => category.forms);
const byNumber = new Map(forms.map(form => [form.number, form]));
const read = path => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('the catalog includes all approved forms at official information pages', () => {
  assert.equal(new Set(categories.map(category => category.id)).size, categories.length);
  assert.equal(byNumber.size, forms.length);
  assert.deepEqual([...byNumber.keys()].sort(), [
    '10-10EZ', '10-3542', '10182', '20-0995', '20-0996', '21-0781', '21-0966', '21-10210',
    '21-22', '21-2680', '21-4138', '21-4142', '21-4142a', '21-4192', '21-4502', '21-526EZ',
    '21-686c', '21-8940', '21P-527EZ', '21P-534EZ', '22-5490', 'SF-180',
  ]);
  for (const form of forms) {
    assert.ok(form.title && form.description);
    const expected = form.number === 'SF-180' ? resources.gsa : `${resources.forms}${form.number.toLowerCase()}/`;
    assert.equal(form.url, expected);
  }
});

test('mailing guidance keeps compensation, pension, education, travel, and records distinct', () => {
  const boxes = box => forms.filter(form => form.mailing?.includes(box)).map(form => form.number);
  assert.deepEqual(boxes('4444'), ['21-526EZ', '21-0966']);
  assert.deepEqual(boxes('5365'), ['21P-527EZ', '21P-534EZ']);
  assert.match(byNumber.get('22-5490').mailing, /home address/);
  assert.match(byNumber.get('10-3542').mailing, /facility/);
  assert.match(byNumber.get('SF-180').mailing, /destination table/);
});

test('homepage metadata agrees with the sitemap and only Vercel Analytics is mounted', async () => {
  const [html, sitemap, app] = await Promise.all(['index.html', 'public/sitemap.xml', 'src/App.jsx'].map(read));
  const canonical = 'https://www.getvabuddy.com/';
  assert.ok(html.includes(`rel="canonical" href="${canonical}"`));
  assert.ok(html.includes(`property="og:url" content="${canonical}"`));
  assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
  assert.doesNotMatch(html, /SearchAction|googletagmanager|google-analytics|gtag/i);
  assert.match(app, /@vercel\/analytics\/react/);
  assert.match(app, /<Analytics\s*\/>/);
  assert.doesNotMatch(app, /DS Logon|21-0781a|<form\b/);
  assert.equal(new Date(lastReviewed).toISOString().slice(0, 10), lastReviewed);
});

test('the mobile app follows paper forms and links to the official VA listings', async () => {
  const [app, print, appleBadge, googleBadge] = await Promise.all([
    read('src/App.jsx'),
    read('src/print.css'),
    read('public/app-badges/app-store.svg'),
    readFile(new URL('../public/app-badges/google-play.png', import.meta.url)),
  ]);
  assert.match(app, /categories\.map[\s\S]+<MobileAppGuide \/>[\s\S]+aria-labelledby="help"/);
  assert.match(app, /id="va-mobile-app"[^>]*>VA: Health and Benefits Mobile App</);
  assert.match(app, /href="#travel-filing"/);
  for (const method of ['Paper', 'VA mobile app', 'Smartphone appointment check-in', 'Online']) {
    assert.ok(app.includes(`<strong>${method}.</strong>`));
  }
  assert.match(app, /<strong>refill<\/strong>[\s\S]*<strong>renewal<\/strong>/);
  assert.match(app, /href=\{resources\.appleApp\}[\s\S]*href=\{resources\.googleApp\}/);
  assert.equal(resources.appleApp, 'https://apps.apple.com/us/app/va-health-and-benefits/id1559609596');
  assert.equal(new URL(resources.googleApp).searchParams.get('id'), 'gov.va.mobileapp');
  assert.equal(new URL(resources.mobileApp).hostname, 'mobile.va.gov');
  assert.match(appleBadge, /Download_on_the_App_Store_Badge/);
  assert.equal(googleBadge.subarray(1, 4).toString(), 'PNG');
  assert.match(print, /\.app-downloads\b[^{}]*\{ display: none; \}/);
});

test('help, privacy, return navigation, and attribution are distinct and reachable', async () => {
  const [app, print] = await Promise.all(['src/App.jsx', 'src/print.css'].map(read));
  assert.match(app, /href="#help">Help<\/a>/);
  assert.match(app, /href="#privacy">Privacy<\/a>/);
  assert.match(app, /id="help"[^>]*>Need Help\?/);
  assert.match(app, /id="privacy"[^>]*>Protect Your Personal Information/);
  assert.match(app, /href="#page-top"/);
  assert.match(app, /id="page-top"[^>]*tabIndex=\{-1\}/);
  assert.match(print, /\.back-to-top\s*\{ display: none; \}/);
  assert.match(app, /Developed by <a href=\{resources\.developer\}>Pamela J\. Terrell<\/a> for <a href=\{resources\.dav\}>DAV Chapter 18 in Augusta, Georgia<\/a>\./);
  assert.equal(resources.developer, 'https://www.pamelajterrell.com');
});
