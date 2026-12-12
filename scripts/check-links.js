import process from 'node:process';
import { setTimeout as delay } from 'node:timers/promises';
import { categories, resources } from '../src/forms.js';

const forms = categories.flatMap(category => category.forms);
const urls = [...new Set([...Object.values(resources), ...forms.map(form => form.url)])];
const expectedForms = new Map(forms.map(form => [form.url, form.number]));
const trustedDomains = new Set([
  'va.gov', 'archives.gov', 'gsa.gov', 'ecfr.gov', 'pinkertonwilliams.org', 'pamelajterrell.com',
]);
const appStores = new Map([
  [resources.appleApp, url => url.hostname === 'apps.apple.com' && url.pathname.endsWith('/id1559609596')],
  [resources.googleApp, url => url.hostname === 'play.google.com'
    && url.pathname === '/store/apps/details' && url.searchParams.get('id') === 'gov.va.mobileapp'],
]);

async function check(url) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
      const finalUrl = new URL(response.url);
      const storeMatches = appStores.get(url);
      const trusted = storeMatches ? storeMatches(finalUrl) : [...trustedDomains].some(domain =>
        finalUrl.hostname === domain || finalUrl.hostname.endsWith(`.${domain}`),
      );
      const type = response.headers.get('content-type') ?? '';
      const isPdf = response.ok && new URL(url).pathname.endsWith('.pdf');
      const expectedNumber = expectedForms.get(url);
      const checkFormNumber = response.ok && !isPdf && expectedNumber;
      const inspectBody = checkFormNumber || (response.ok && storeMatches);
      const body = inspectBody ? await response.text() : '';
      if (!inspectBody) await response.body?.cancel();

      if (response.ok && (!trusted || finalUrl.protocol !== 'https:')) {
        return ['FAIL', 'Unexpected destination'];
      }
      if (response.ok && !(isPdf ? type.includes('application/pdf') : type.includes('text/html'))) {
        return ['FAIL', `Unexpected content type: ${type}`];
      }
      const formNumberMatches = expectedNumber === 'SF-180'
        ? /\bSF[- ]?180\b/i.test(body)
        : body.toLowerCase().includes(expectedNumber?.toLowerCase() ?? '');
      if (response.ok && !formNumberMatches) {
        return ['REVIEW', `Form ${expectedNumber} missing from the response text`];
      }
      if (response.ok && storeMatches && !/Department of Veterans Affairs/i.test(body)) {
        return ['REVIEW', 'VA publisher missing from the store response text'];
      }
      if (response.ok) return [response.redirected ? 'REDIRECT' : 'OK', response.url];
      if (response.status === 404 || response.status === 410) return ['FAIL', `HTTP ${response.status}`];
      if (attempt === 1) return ['REVIEW', `HTTP ${response.status}; check in a browser`];
    } catch (error) {
      if (attempt === 1) return ['REVIEW', error.cause?.code ?? error.message];
    }
    await delay(750);
  }
}

let failures = 0;
let reviews = 0;
for (let index = 0; index < urls.length; index += 5) {
  const batch = urls.slice(index, index + 5);
  const results = await Promise.all(batch.map(check));
  results.forEach(([status, detail], offset) => {
    console.log(`${status.padEnd(8)} ${batch[offset]}  →  ${detail}`);
    failures += Number(status === 'FAIL');
    reviews += Number(status === 'REVIEW');
  });
}
console.log(`Checked ${urls.length} destinations. ${failures} failed, ${reviews} need manual review.`);
process.exitCode = failures ? 1 : reviews ? 2 : 0;
