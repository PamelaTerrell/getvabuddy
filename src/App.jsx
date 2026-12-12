import { Analytics } from '@vercel/analytics/react';
import { categories, lastReviewed, resources } from './forms.js';

const reviewLabel = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'UTC',
}).format(new Date(lastReviewed));

function BackToTop() {
  return <a className="back-to-top" href="#page-top"><span aria-hidden="true">↑ </span>Back to top</a>;
}

function FormEntry({ form }) {
  const label = form.number === 'SF-180' ? form.number : `VA Form ${form.number}`;
  return (
    <li className="form-entry">
      <h3><a className="form-link" href={form.url}>{label} <span>{form.title}</span></a></h3>
      <p>{form.description}</p>
      {form.mailing && (
        <p className="mailing">
          <strong>Paper submission</strong> {form.mailing}{' '}
          {form.instructions && <a href={form.instructions}>Instructions for {form.number}</a>}
        </p>
      )}
    </li>
  );
}

function TravelGuide() {
  return (
    <div className="guidance">
      <h3 id="travel-filing" tabIndex={-1}>Filing for travel pay</h3>
      <p>
        Eligible Veterans and qualifying caregivers may get travel pay for approved healthcare trips,
        including VA-approved community care. Eligibility can depend on factors such as a disability
        rating of 30% or more, treatment for a service-connected condition, pension, or income.
        VA asks you to set up direct deposit separately for travel pay.{' '}
        <a href={resources.travel}>Check VA travel pay eligibility and filing instructions</a>.
      </p>
      <p>
        For ordinary travel, file a separate claim for each appointment within <strong>30 calendar days
        after completing travel</strong>. If you mail it, the postmark counts as your filing date.
        VA usually denies late claims. If you become eligible after travel, you may have 30 days from
        the date you become eligible. Special transportation generally requires advance approval, with
        an exception for emergency treatment. Meals and lodging require advance approval.{' '}
        <a href={resources.travelRules}>Read the federal travel filing rules</a>.
      </p>
      <ul className="travel-options">
        <li><strong>Paper.</strong> Use VA Form 10-3542 above to mail or deliver your claim.</li>
        <li>
          <strong>VA mobile app.</strong> Eligible Veterans can submit and track mileage-only claims
          for trips from their home address in their own vehicle. After an eligible appointment,
          look for the travel claim option on the app’s home screen. Use paper or online filing
          to claim other expenses.{' '}
          <a href={resources.mobileTravel}>Read VA’s mobile travel claim guidance</a>.
        </li>
        <li>
          <strong>Smartphone appointment check-in.</strong> At participating facilities, you may
          be able to file a mileage-only claim during check-in if you traveled from home in your
          own vehicle. This option is part of the appointment check-in process.
        </li>
        <li>
          <strong>Online.</strong> Eligible Veterans can use VA.gov for supported claims,
          including claims with expenses beyond mileage. VA directs eligible caregivers who file
          online to the Beneficiary Travel Self Service System (BTSSS). VA.gov lists Login.gov,
          ID.me, and CLEAR. The BTSSS guide also lists VA PIV.{' '}
          <a href={resources.travelOnline}>See VA’s online travel claim instructions</a>.
        </li>
      </ul>
    </div>
  );
}

function MobileAppGuide() {
  return (
    <section className="mobile-app" aria-labelledby="va-mobile-app">
      <h2 id="va-mobile-app" tabIndex={-1}>VA: Health and Benefits Mobile App</h2>
      <p>
        VA’s official app is free and optional. Use it on a compatible Apple or Android device
        if you prefer to manage your VA healthcare or benefits from your phone. Sign in with an
        identity-verified VA-supported account to access your information.
      </p>
      <ul className="app-features">
        <li><strong>Appointments.</strong> View upcoming VA appointments and add them to your personal calendar.</li>
        <li>
          <strong>Prescriptions.</strong> View your VA prescriptions and medication details, request
          available refills, and track VA prescription deliveries. A <strong>refill</strong> uses a
          fill remaining on a current prescription. If it has expired or has no refills left, ask
          your VA care team for a <strong>renewal</strong> through secure messaging when appropriate.{' '}
          <a href={resources.renewPrescription}>See VA’s prescription renewal options</a>.
        </li>
        <li>
          <strong>Secure messages.</strong> If you’re enrolled in VA healthcare, send non-urgent
          messages to participating VA providers on your care team.
        </li>
        <li>
          <strong>Travel claims.</strong> Submit and track eligible mileage-only claims.{' '}
          <a href="#travel-filing">See the travel filing options and limits</a>.
        </li>
        <li><strong>Benefits.</strong> Check your VA disability claim status and view or download available VA benefit letters.</li>
      </ul>
      <div className="app-downloads">
        <a href={resources.appleApp}>
          <img src="/app-badges/app-store.svg" width="120" height="40" alt="Download VA: Health and Benefits on the App Store" />
        </a>
        <a href={resources.googleApp}>
          <img src="/app-badges/google-play.png" width="646" height="250" alt="Get VA: Health and Benefits on Google Play" />
        </a>
      </div>
      <p><a href={resources.mobileApp}>Visit VA’s official mobile app information page</a>.</p>
      <BackToTop />
    </section>
  );
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header id="page-top" className="hero" aria-labelledby="site-title" tabIndex={-1}>
        <div className="container hero-inner">
          <img src="/android-chrome-512x512.png" alt="" width="112" height="112" />
          <div>
            <h1 id="site-title">Get VA Buddy</h1>
            <p>Find, print, and mail official VA forms</p>
          </div>
        </div>
      </header>

      <main id="main-content" className="container" tabIndex={-1}>
        <section className="intro" aria-labelledby="paper-first">
          <h2 id="paper-first">Find the right paper form</h2>
          <p>Choose a form below, then look for the PDF download on the official agency page. Print the current form and follow its submission instructions.</p>
          <p className="review">Last reviewed <time dateTime={lastReviewed}>{reviewLabel}</time></p>
        </section>

        <nav className="category-nav" aria-labelledby="categories">
          <h2 id="categories">Browse by category</h2>
          <ul>
            {categories.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
            <li><a href="#va-mobile-app">VA mobile app</a></li>
            <li><a href="#help">Help</a></li>
            <li><a href="#privacy">Privacy</a></li>
          </ul>
        </nav>

        {categories.map(({ id, title, forms }) => (
          <section key={id} className="category" aria-labelledby={id}>
            <h2 id={id} tabIndex={-1}>{title}</h2>
            <ul className="form-list" role="list">
              {forms.map(form => <FormEntry key={form.number} form={form} />)}
            </ul>
            {id === 'healthcare-travel' && <TravelGuide />}
            {id === 'records' && (
              <p className="guidance">
                The National Archives also offers eVetRecs for online requests. Online requests require
                ID.me identity verification.{' '}
                <a href={resources.records}>See National Archives records request options</a>.
              </p>
            )}
            <BackToTop />
          </section>
        ))}

        <MobileAppGuide />

        <section className="help" aria-labelledby="help">
          <h2 id="help" tabIndex={-1}>Need Help?</h2>
          <p>
            VA benefits hotline{' '}<a className="phone" href="tel:+18008271000">800-827-1000</a>{' '}
            (Monday–Friday, 8 a.m.–9 p.m. ET).
          </p>
          <ul className="help-links">
            <li><a href={resources.contacts}>Other VA contact options</a></li>
            <li><a href={resources.representatives}>Find a VA-accredited representative</a></li>
            <li><a href={resources.forms}>Search official VA forms</a></li>
            <li><a href={resources.signIn}>Sign in to VA.gov</a></li>
            <li><a href={resources.signInHelp}>Get help signing in</a></li>
          </ul>
          <BackToTop />
        </section>

        <section className="help" aria-labelledby="privacy">
          <h2 id="privacy" tabIndex={-1}>Protect Your Personal Information</h2>
          <p>
            Get VA Buddy has no accounts, document uploads, or claim submission. Share Social Security
            numbers, VA file numbers, and medical records only when required, using the official
            instructions for your form. This site uses Vercel Analytics to measure site usage.{' '}
            <a href={resources.privacy}>Read VA’s tips for protecting your information</a>.
          </p>
          <BackToTop />
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>Developed by <a href={resources.developer}>Pamela J. Terrell</a> for <a href={resources.dav}>DAV Chapter 18 in Augusta, Georgia</a>.</p>
          <p>Get VA Buddy is not affiliated with the U.S. Department of Veterans Affairs.</p>
        </div>
      </footer>
      <Analytics />
    </>
  );
}

export default App;
