# Get VA Buddy

Get VA Buddy is a paper-first guide to official VA forms maintained for Veterans and their families. The site is a single React page built with Vite.

## Local preview and checks

Use Node.js 22.13 or later on the Node 22 line, or a newer LTS release supported by Vite and ESLint.

```sh
npm ci
npm run dev -- --host 127.0.0.1
npm run lint
npm test
npm run build
npm run check:links
npm audit
npm audit --omit=dev
```

Open the local address Vite prints. To preview the built site, run `npm run preview -- --host 127.0.0.1`.

## Content maintenance

- Edit categories, form descriptions, destinations, and paper submission notes in [src/forms.js](src/forms.js). Link to the agency’s current form information page and check the linked PDF for instructions. Keep form numbers and titles searchable in page text.
- For each review, verify who completes the form, the current revision, whether it has been replaced, and where/how paper submissions go. Check travel eligibility, deadlines and exceptions, sign-in methods, and hotline hours against the official links. When VA directs readers to their decision letter or benefit-specific instructions, keep that distinction.
- Update `lastReviewed` only after a substantive review of the published guidance. Record the review and sources in the release or change notes.
- Run the link validator before release and periodically between reviews. It checks published resource destinations, follows redirects, and reports status, destination, and content type problems. Exit code 1 means a confirmed failure. Code 2 means a browser check is needed, including for service blocks or ambiguous pages. Confirm redirects still lead to the intended content and verify the download and instructions manually. The validator makes public requests and sends no claim or user data.
- Check the guide at desktop, tablet, and mobile widths, at 200% zoom, and with keyboard navigation. In print preview, choose US Letter and confirm the form links and paper instructions are readable.
- Keep the handshake logo, DAV Chapter 18 attribution, and independent VA affiliation disclaimer. The site has no claims intake. The only analytics integration is Vercel Analytics.

When reviewing the mobile app section, use the VA Mobile app page, VA’s mobile travel claim guidance, and the VA prescription renewal instructions linked from the guide. Confirm both store listings still show the U.S. Department of Veterans Affairs as the publisher. The locally hosted store badges come from Apple's App Store Marketing Tools and Google's official Google Play badge artwork.
