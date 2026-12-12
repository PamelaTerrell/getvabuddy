export const lastReviewed = '2026-12-12';

export const resources = {
  forms: 'https://www.va.gov/forms/',
  compensation: 'https://www.benefits.va.gov/compensation/mailingaddresses.asp',
  intentToFile: 'https://www.vba.va.gov/pubs/forms/VBA-21-0966-ARE.pdf',
  pension: 'https://www.va.gov/pension/how-to-apply/',
  survivors: 'https://www.va.gov/family-and-caregiver-benefits/survivor-compensation/survivors-pension/',
  healthcare: 'https://www.va.gov/health-care/how-to-apply/',
  supplemental: 'https://www.va.gov/decision-reviews/supplemental-claim/',
  higherLevel: 'https://www.va.gov/decision-reviews/higher-level-review/',
  boardAppeal: 'https://www.va.gov/decision-reviews/board-appeal/',
  records: 'https://www.archives.gov/veterans/military-service-records',
  sf180: 'https://www.archives.gov/veterans/military-service-records/standard-form-180',
  gsa: 'https://www.gsa.gov/reference/forms/request-pertaining-to-military-records',
  travel: 'https://www.va.gov/health-care/file-travel-pay-reimbursement/',
  travelRules: 'https://www.ecfr.gov/current/title-38/chapter-I/part-70/subpart-A/section-70.20',
  travelOnline: 'https://www.va.gov/resources/how-to-file-a-va-travel-reimbursement-claim-online/',
  mobileApp: 'https://mobile.va.gov/app/va-health-and-benefits',
  mobileTravel: 'https://news.va.gov/press-room/simplified-travel-claims-submissions-available-on-va-mobile-app/',
  renewPrescription: 'https://www.va.gov/resources/how-to-renew-a-va-prescription/',
  appleApp: 'https://apps.apple.com/us/app/va-health-and-benefits/id1559609596',
  googleApp: 'https://play.google.com/store/apps/details?id=gov.va.mobileapp',
  contacts: 'https://www.va.gov/contact-us/',
  representatives: 'https://www.va.gov/get-help-from-accredited-representative/',
  privacy: 'https://www.va.gov/resources/how-to-protect-your-identity-and-your-va-benefits-from-scammers/',
  signIn: 'https://www.va.gov/sign-in/',
  signInHelp: 'https://www.va.gov/resources/signing-in-to-vagov/',
  dav: 'https://www.pinkertonwilliams.org/',
  developer: 'https://www.pamelajterrell.com',
};

const compensationAddress = 'Department of Veterans Affairs, Claims Intake Center, PO Box 4444, Janesville, WI 53547-4444.';
const pensionAddress = 'Department of Veterans Affairs, Pension Intake Center, PO Box 5365, Janesville, WI 53547-5365.';

function vaForm(number, title, description, mailing, instructions) {
  return { number, title, description, url: `${resources.forms}${number.toLowerCase()}/`, mailing, instructions };
}

export const categories = [
  {
    id: 'disability',
    title: 'Disability and claim evidence',
    forms: [
      vaForm('21-526EZ', 'Disability compensation', 'Use this application to claim VA disability compensation.', compensationAddress, resources.compensation),
      vaForm('21-0966', 'Intent to file a claim', 'Tell VA you plan to file a disability compensation, Veterans Pension, Survivors Pension, or Dependency and Indemnity Compensation (DIC) claim while you gather information.', compensationAddress, resources.intentToFile),
      vaForm('21-4142', 'Permission to request private records', 'Sign this release to let VA request records from a private doctor, hospital, or other non-VA source.'),
      vaForm('21-4142a', 'Medical provider information', 'List your private providers and treatment dates so VA knows which records to request. Use it with Form 21-4142 when asking VA to obtain those records.'),
      vaForm('21-4138', 'Statement in Support of Claim', 'Give VA additional details when a VA form or process asks for them.'),
      vaForm('21-10210', 'Lay/Witness Statement', 'A claimant or someone with firsthand knowledge can submit a supporting statement. This is sometimes called a buddy statement.'),
      vaForm('21-0781', 'Statement about an in-service traumatic event', 'Use this optional statement to support a claim for a mental health condition, including PTSD, related to a traumatic event during military service.'),
      vaForm('21-8940', 'Individual Unemployability', 'Veterans use this form to apply for increased compensation if service-connected disabilities prevent substantially gainful employment.'),
      vaForm('21-4192', 'Employment information', 'The Veteran’s most recent employer completes and submits this information for an Individual Unemployability claim.'),
      vaForm('21-4502', 'Vehicle allowance and adaptive equipment', 'Veterans and service members with qualifying disabilities can apply for help buying a vehicle and approved adaptive equipment.'),
    ],
  },
  {
    id: 'pension-survivors',
    title: 'Pension and survivor benefits',
    forms: [
      vaForm('21P-527EZ', 'Veterans Pension', 'Eligible wartime Veterans use this form to apply for Veterans Pension.', pensionAddress, resources.pension),
      vaForm('21P-534EZ', 'DIC, Survivors Pension, and accrued benefits', 'Eligible surviving spouses or children use this form to apply for Dependency and Indemnity Compensation, Survivors Pension, or accrued benefits.', pensionAddress, resources.survivors),
      vaForm('21-2680', 'Aid and Attendance or Housebound examination', 'A medical examiner completes the examination portion to support a request for regular Aid and Attendance or Housebound benefits.', 'Follow the mailing directions for the benefit you’re requesting on the current form.'),
    ],
  },
  {
    id: 'family-education',
    title: 'Dependents and education',
    forms: [
      vaForm('21-686c', 'Add or remove dependents', 'Ask VA to add or remove a dependent for VA benefits.'),
      vaForm('22-5490', 'Education benefits for survivors and dependents', 'Eligible spouses and dependents use this form to apply for Chapter 35 Survivors’ and Dependents’ Educational Assistance or the Chapter 33 Fry Scholarship.', 'Use the VA Regional Processing Office for your home address. See the mailing table on the current form.'),
    ],
  },
  {
    id: 'healthcare-travel',
    title: 'Healthcare and travel reimbursement',
    forms: [
      vaForm('10-10EZ', 'Application for Health Benefits', 'Veterans use this application to enroll in VA healthcare.', 'Health Eligibility Center, 2957 Clairmont Road, Suite 200, Atlanta, GA 30329.', resources.healthcare),
      vaForm('10-3542', 'Healthcare travel reimbursement', 'Use this paper form to request reimbursement for eligible travel expenses. Sign and date it and include receipts for expenses other than mileage.', 'Mail or bring it to the VA facility where you received care. For VA-approved community care, ask your VA Beneficiary Travel office where to send the form.', resources.travel),
    ],
  },
  {
    id: 'decision-reviews',
    title: 'Decision reviews and appeals',
    forms: [
      vaForm('20-0995', 'Supplemental Claim', 'A claimant can ask VA to review a decision using new and relevant evidence.', 'Use the address for your benefit type in VA’s filing instructions or follow your decision letter.', resources.supplemental),
      vaForm('20-0996', 'Higher-Level Review', 'A claimant can ask a higher-level reviewer to review the decision using the evidence VA had when it made the decision.', 'Use the address for your benefit type in VA’s filing instructions or follow your decision letter.', resources.higherLevel),
      vaForm('10182', 'Board Appeal (Notice of Disagreement)', 'A claimant can appeal a VA decision to a Veterans Law Judge at the Board of Veterans’ Appeals.', 'Follow the Board’s paper filing instructions.', resources.boardAppeal),
    ],
  },
  {
    id: 'records',
    title: 'Military records and DD Form 214',
    forms: [
      {
        number: 'SF-180',
        title: 'Request Pertaining to Military Records',
        description: 'Veterans and eligible requesters can use this form to request a DD Form 214, a military personnel file, or available military health records.',
        url: resources.gsa,
        mailing: 'Use the destination table on the current SF-180. The right office depends on your branch, service dates, and the records you need.',
        instructions: resources.sf180,
      },
    ],
  },
  {
    id: 'representation',
    title: 'Accredited representation',
    forms: [
      vaForm('21-22', 'Appoint a Veterans Service Organization', 'Use this form to appoint a recognized Veterans Service Organization to represent you. The claimant and the organization’s representative sign it.', 'Use VA’s mailing address for the type of claim or appeal you need help with.', resources.representatives),
    ],
  },
];
