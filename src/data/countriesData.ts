/**
 * Self Route data file.
 *
 * HOW TO EXTEND (see README.md for more):
 *  - New country:      add an object to `countries` (copy Germany or Sweden).
 *  - New university:   add `uni({...})` to `directApply` or to a portal's `universities`.
 *  - New portal:       add `{ id, name, universities: [...] }` to `portalApply`.
 *  - New scholarship:  add `scholarship({...})` to `scholarshipApply`.
 *  - New YouTube video: add `{ id: 'VIDEO_ID', title, duration?, description? }` to the
 *                       `videos` array of that university / scholarship.
 *
 * NOTE: This is sample guidance data. Always verify dates, fees and requirements
 * on the official websites before applying.
 */
import { germanyMastersList, tuBerlinMasterPrograms } from './germanyMastersList';
import { germanyMastersSheet, type SheetProgram } from './germanyMastersSheet';
import type {
  ActionLeafData,
  Country,
  PortalCatalogEntry,
  ProgramItem,
  ScholarshipItem,
  StepItem,
  UniversityItem,
  VideoItem,
  VisaTrackData,
} from '../types/study';

export type Degree = 'bachelor' | 'masters' | 'phd';
export type Taught = Exclude<Degree, 'phd'>;

// Placeholder video (YouTube API demo). Replace with real guide IDs.
const PLACEHOLDER_VIDEO = 'M7lc1UVf-VE';

export type Profile = 'tech' | 'general';

/** Sample program names used when a university has no explicit list. Replace with real programs. */
const DEFAULT_PROGRAMS: Record<Profile, Record<Taught, string[]>> = {
  tech: {
    bachelor: ['Computer Science', 'Electrical Engineering', 'Mechanical Engineering', 'Civil Engineering', 'Mathematics'],
    masters: ['Computer Science', 'Data Science', 'Artificial Intelligence', 'Electrical Engineering', 'Mechanical Engineering', 'Energy and Sustainability'],
  },
  general: {
    bachelor: ['Computer Science', 'Economics', 'Business Administration', 'Biology', 'Psychology', 'International Relations'],
    masters: ['Computer Science', 'Data Science', 'Economics', 'Business Administration', 'Public Health', 'International Relations'],
  },
};

export const programsFor = (prefix: string, names: string[]): ProgramItem[] => names.map((n) => ({ id: `${prefix}-${slug(n)}`, name: n }));

export const defaultPrograms = (prefix: string, degree: Degree, profile: Profile): ProgramItem[] =>
  degree === 'phd' ? phdPrograms(prefix) : programsFor(prefix, DEFAULT_PROGRAMS[profile][degree]);

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

interface EntryOptions {
  name: string;
  degree: Degree;
  /** Name of the portal or website used to submit the application */
  portalName: string;
  url: string;
  /** Application window, e.g. "15 Oct – 15 Jan" */
  deadline: string;
  language: string;
  gpa: string;
  videos?: VideoItem[];
  extraSteps?: StepItem[];
  /** Steps added after "Track your status and respond" */
  extraEndSteps?: StepItem[];
  extraEligibility?: string[];
  extraDocuments?: string[];
  extraNotes?: string[];
  /** Programs and professors (mainly PhD). Adds a "Programs and Professors" page. */
  programs?: ProgramItem[];
}

const PHD_DOCS = [
  "Master's degree certificate (certified copy) and transcripts",
  'Research proposal (usually 2-5 pages)',
  'Curriculum Vitae with publications and research experience',
  'Two or three academic Letters of Recommendation',
  'English proficiency result (IELTS / TOEFL), if required',
  'Valid passport (bio-data page)',
  "Supervisor's confirmation email (if the program asks for it)",
  'Publication list or thesis abstract',
];

export const baseDocuments = (degree: Degree): string[] =>
  degree === 'phd'
    ? PHD_DOCS
    : degree === 'bachelor'
    ? [
        'High school certificate / HSC / A-level results (certified copy)',
        'Academic transcripts with grading scale',
        'English proficiency result (IELTS / TOEFL) or German certificate',
        'Motivation letter / Statement of purpose',
        'Curriculum Vitae (CV)',
        'Valid passport (bio-data page)',
        'Recommendation letter (if required by the program)',
      ]
    : [
        "Bachelor's degree certificate (certified copy)",
        'Academic transcripts with grading scale',
        'English proficiency result (IELTS / TOEFL)',
        'Statement of Purpose (SOP)',
        'Two Letters of Recommendation (LORs)',
        'Curriculum Vitae (CV / Europass)',
        'Valid passport (bio-data page)',
        'Work experience certificates (if applicable)',
      ];

const baseEligibility = (o: EntryOptions): string[] => [
  o.degree === 'bachelor'
    ? 'Completed 12 years of schooling with qualification recognised for university entrance'
    : o.degree === 'phd'
      ? "Completed a relevant master's degree (or equivalent) with a research component"
      : "Completed a relevant bachelor's degree (3–4 years) from a recognised institution",
  `Academic performance: ${o.gpa}`,
  `Language proficiency: ${o.language}`,
  o.degree === 'masters'
    ? 'Relevant work experience is an advantage and mandatory for some programs'
    : o.degree === 'phd'
      ? 'Research experience (thesis, publications) and a clear research proposal'
      : 'Subject-specific prerequisites (e.g. Mathematics) for technical programs',
];

const genericSteps = (o: EntryOptions): StepItem[] => [
  {
    title: 'Choose your program',
    description: `Browse the ${o.degree === 'bachelor' ? "bachelor's" : "master's"} programs of ${o.name}, read the curriculum and confirm that your academic background is accepted.`,
    tip: 'Shortlist 3–5 programs so you have backups.',
  },
  {
    title: 'Check the deadline',
    description: `The usual application window is ${o.deadline}. Programs differ, so confirm the exact dates on the official page.`,
    tip: 'Aim to submit at least one week before the deadline.',
  },
  {
    title: 'Prepare your documents',
    description: 'Scan every document in clear PDF format, keep each file under the size limit and name files clearly (e.g. Transcript.pdf).',
  },
  {
    title: 'Create your account',
    description: `Register on ${o.portalName} with an email you check daily. Fill in personal, academic and language details carefully.`,
  },
  ...(o.extraSteps ?? []),
  {
    title: 'Upload documents and submit',
    description: 'Upload all documents, review the summary page, pay the application fee if one applies and submit before the deadline.',
    tip: 'Save the confirmation email and your application number.',
  },
  {
    title: 'Track your status and respond',
    description: 'Check your email and the portal regularly. Accept the offer within the given time and follow the enrolment instructions.',
  },
  ...(o.extraEndSteps ?? []),
];

const phdSteps = (o: EntryOptions): StepItem[] => [
  { title: 'Define your research area', description: `Decide the topic you want to work on and check which departments at ${o.name} do that research.` },
  { title: 'Find potential supervisors', description: 'Read the Programs and Professors page and the department website. Read two or three recent papers of each professor you shortlist.', tip: 'Shortlist 5–10 professors so you have alternatives.' },
  { title: 'Write a research proposal', description: 'Describe the problem, related work, your method and a rough timeline. Keep it focused and realistic.' },
  { title: 'Email the professor', description: 'Send a short personal email with your CV, transcript and proposal. Say why their work matches yours. Follow up once after two weeks.', tip: 'Never send the same mass email to many professors.' },
  { title: 'Check funding and deadlines', description: `Look at advertised PhD positions, funding and the application window (${o.deadline}). Many PhD roles are paid positions.` },
  { title: 'Prepare documents', description: 'Collect certificates, transcripts, publications, language result and 2–3 recommendation letters from academic referees.' },
  { title: 'Submit the formal application', description: `Apply through ${o.portalName} with all documents. Add the supervisor's name if the form asks for it.` },
  { title: 'Interview and decision', description: 'Prepare to present your research and proposal. Respond to the offer within the given time.' },
];

const baseSteps = (o: EntryOptions): StepItem[] => (o.degree === 'phd' ? phdSteps(o) : genericSteps(o));

export const uni = (o: EntryOptions): UniversityItem => ({
  id: slug(o.name),
  name: o.name,
  ...(o.programs ? { programs: o.programs } : {}),
  details: {
    howToApply: {
      steps: baseSteps(o),
      videos: o.videos ?? [
        {
          id: PLACEHOLDER_VIDEO,
          title: `How to apply to ${o.name} (placeholder video)`,
          duration: '10 min',
          description: 'Replace this placeholder with a real step-by-step walkthrough.',
        },
      ],
    },
    requirements: {
      eligibility: [...baseEligibility(o), ...(o.extraEligibility ?? [])],
      documents: [...baseDocuments(o.degree), ...(o.extraDocuments ?? [])],
    },
    applyPortal: {
      portalName: o.portalName,
      url: o.url,
      notes: [
        `Application window: ${o.deadline}.`,
        'Incomplete applications are usually rejected, so double-check every upload.',
        'Keep your application number and confirmation email safe.',
        ...(o.extraNotes ?? []),
      ],
    },
  } satisfies ActionLeafData,
});

interface ScholarshipOptions {
  name: string;
  url: string;
  portalName: string;
  deadline: string;
  coverage: string;
  eligibility: string[];
  documents: string[];
  steps: StepItem[];
  videos?: VideoItem[];
}

export const scholarship = (o: ScholarshipOptions): ScholarshipItem => ({
  id: slug(o.name),
  name: o.name,
  details: {
    howToApply: {
      steps: o.steps,
      videos: o.videos ?? [
        {
          id: PLACEHOLDER_VIDEO,
          title: `How to apply for ${o.name} (placeholder video)`,
          duration: '12 min',
          description: 'Replace this placeholder with a real scholarship application guide.',
        },
      ],
    },
    requirements: { eligibility: o.eligibility, documents: o.documents },
    applyPortal: {
      portalName: o.portalName,
      url: o.url,
      notes: [
        `Coverage: ${o.coverage}`,
        `Application window: ${o.deadline}.`,
        'Most scholarships require you to apply for admission first, so plan both timelines together.',
      ],
    },
  },
});

export const scholarshipSteps = (name: string, site: string): StepItem[] => [
  {
    title: 'Confirm you are eligible',
    description: `Read the official eligibility rules of ${name} (nationality, degree level, work experience, program list).`,
  },
  {
    title: 'Apply for admission first',
    description: 'Submit your university application in time. Many scholarships ask for the admission offer or proof of application.',
    tip: 'Keep your application number handy.',
  },
  {
    title: 'Write a strong motivation letter',
    description: 'Explain your goals, why this country and program, and how you will contribute back. Keep it specific and honest.',
  },
  {
    title: 'Collect recommendations and documents',
    description: 'Ask referees early, prepare transcripts, CV and certificates in the requested format.',
  },
  {
    title: 'Submit on the official site',
    description: `Create an account on ${site}, complete the form, upload documents and submit before the deadline.`,
  },
  {
    title: 'Wait for the decision',
    description: 'Results are usually emailed several months after the deadline. Prepare backup funding in the meantime.',
  },
];

export const visaStep = (title: string, description: string, tip?: string): StepItem => ({ title, description, tip });

/** Germany admission guide (source: BaHSiG "Germany A-Z Guide"), used for every German Direct University Apply entry. */
const germanyAdmissionExtras = {
  extraSteps: [
    visaStep('Check the requirements', 'Start 6 to 9 months before the intake. Match your subjects and credits with the program, check the language rule (IELTS, TOEFL or German certificate; a medium of instruction letter is not accepted everywhere), and compare tuition, semester contribution, living costs and scholarships. Write down the application deadline, the application method and the enrolment deadline.'),
    visaStep('Plan your timeline', 'Winter semester starts around October and summer semester around April. For the summer intake, research and documents are usually done from July to September of the year before, and university, Uni-Assist or VPD applications run from August to January. Deadlines differ by university.', 'Keep the documents of each program in its own folder, and make sure your name and date of birth match on every document.'),
    visaStep('Choose the application method', 'There are three ways to apply, and the university website tells you which one to use. 1) Direct application: create an account on the university’s own application portal and upload your documents. 2) Uni-Assist application: choose the program on the My assist portal, upload documents and pay the fee if one applies. Uni-Assist checks the application and sends it to the university. 3) VPD application: get a preliminary review document (VPD) from Uni-Assist, then apply separately on the university’s own portal.'),
    visaStep('Plan time for the VPD', 'A VPD usually takes 4 to 6 weeks. Apply at least 8 weeks before the university deadline. For example, if the deadline is 15 July, prepare the VPD application by mid-May or earlier.', 'A VPD is not an admission, and asking for a VPD does not complete your university application. You must still send the final application before the deadline.'),
  ],
  extraEndSteps: [
    visaStep('Check your admission letter', 'After applying, check the portal and your email often, and send any extra documents on time. When the admission letter arrives, check the program, intake, conditions, offer acceptance deadline and enrolment deadline. If the admission is conditional, make sure you know how and when to meet each condition. Then accept the offer and pay the semester contribution as the university asks.', 'Keep your application confirmation, VPD (if used), admission letter and offer acceptance confirmation together.'),
  ],
  extraDocuments: ['Course descriptions and grading system, if the university asks', 'Certified copies or translations, where required'],
};

const germanyVisa: VisaTrackData = {
  howToProcess: [
    visaStep('Get your admission letter', 'Admission and visa are two separate processes. Start the visa steps after you have the admission letter, and keep an eye on the enrolment and class start dates.'),
    visaStep('Choose your visa category and read the embassy rules', 'Check the German Embassy Dhaka website (dhaka.diplo.de) for the visa category that fits you, the amount of money you must show and the Financial Proof rules.'),
    visaStep('Set up your financial proof', 'Self-funded students usually use a blocked account (Sperrkonto). A scholarship or a formal sponsorship (Verpflichtungserklärung) can be other options. Choose a blocked account provider that is accepted, open the account with your passport and details, send the required amount and the service fee, and keep the Blocked Account Confirmation for your visa application. The blocked amount for Germany is 11,904 Euro.', 'Also keep extra money for the flight, the housing deposit and your first costs. Allow for transfer costs, bank charges and exchange rates.'),
    visaStep('Arrange your insurance', 'You need two kinds of cover. Travel health insurance covers you from the day you enter Germany until your German health insurance starts, and the policy must follow the embassy rules. German health insurance must be settled for university enrolment: your German insurer can send an electronic confirmation to the university. Insurance rules can differ by age and type of study.'),
    visaStep('Collect your documents', 'Use the Required Documents page to collect every document in the right order. Make photocopies and keep digital copies of everything.'),
    visaStep('Register on the Consular Services Portal (CSP)', 'Create an account on digital.diplo.de and choose your student visa category. Answer the questions, then follow the portal steps for registration, document upload and preliminary review. Fill in the personal checklist and Declaration. Check your email and CSP account often, and reply quickly if the embassy asks for corrections or more documents.', 'Check every detail before you submit.'),
    visaStep('Book and attend your Embassy or VFS appointment', 'Book the appointment for your visa category. Take the appointment confirmation, passport, biometric photo, original documents, photocopies and visa fee. Give your biometrics at the appointment and join an interview if you are asked to.'),
    visaStep('Wait for the visa decision', 'The German Embassy makes the final decision. Send extra documents quickly if they ask. When you get your visa, check your name, passport number, validity and other details.'),
    visaStep('Book your flight and accommodation', 'Start looking for a student dormitory, a shared flat (WG) or private housing early. Check the rental contract, the deposit and the landlord confirmation (Wohnungsgeberbestätigung), and never send money to a person you cannot verify. Book your flight only after the visa arrives, matching the visa validity, orientation and class start date.', 'Do not buy non-refundable tickets before you have the visa.'),
    visaStep('Pack your hand-luggage documents', 'Carry your passport and visa, admission letter, enrolment confirmation (if you have one), financial proof, insurance documents, your address in Germany and your original academic documents. Keep digital copies of the important papers.'),
    visaStep('Enrol at the university', 'If you did not finish enrolment before arriving, complete it before the deadline with the semester contribution, insurance confirmation and the documents the university asks for. Collect your Immatrikulationsbescheinigung (student certificate).'),
    visaStep('Register your address (Anmeldung)', 'Within about 14 days of moving in, register at the local Bürgeramt or Einwohnermeldeamt. Take your passport, the Wohnungsgeberbestätigung and the registration form, and keep the Anmeldung confirmation.'),
    visaStep('Open a bank account and confirm your health insurance', 'Open a German bank account if you need one, activate your blocked account and arrange the monthly payout. Confirm the start date of your student health insurance.'),
    visaStep('Apply for the residence permit (Aufenthaltstitel)', 'Apply at the local Ausländerbehörde before your national visa expires, and start preparing at least 8 weeks earlier if you can. You usually need your passport, visa, Anmeldung, student certificate, insurance, financial proof, a biometric photo and the fee. Follow the checklist of your local office.', 'Tell the International Office if anything changes in your enrolment or class dates.'),
  ],
  requiredDocuments: [
    'Valid passport',
    '1 biometric photo',
    'Visa application form',
    'Declaration form',
    'A4 print of your passport data page',
    'Offer letter, enrolment paper and late arrival letter (from the German side)',
    'IELTS score card',
    'HSC certificate and transcript',
    'Bachelor 25% transcript and Bachelor continue-study testimonial',
    'Letter of motivation (LOM) and CV',
    'Travel insurance (from the German side)',
    'Health insurance (from the German side)',
    'Blocked account confirmation letter (from the German side)',
    'Visa fee',
  ],
  documentGroups: [
    {
      title: 'Main visa documents (general checklist, Summer 2027 intake)',
      items: [
        'Valid passport',
        '1 biometric photo',
        'Visa application form',
        'Declaration form',
        'A4 print of your passport data page',
        'Offer letter, enrolment paper and late arrival letter (from the German side)',
        'IELTS score card',
        'HSC certificate and transcript',
        'Bachelor 25% transcript and Bachelor continue-study testimonial',
        'Letter of motivation (LOM) and CV',
        'Travel insurance (from the German side)',
        'Health insurance (from the German side)',
        'Blocked account confirmation letter (from the German side)',
        'Visa fee',
      ],
    },
    {
      title: 'Original documents',
      items: ['SSC and HSC certificates with marksheets', 'Bachelor 25% transcript', 'IELTS original copy'],
    },
    {
      title: 'Supporting documents',
      items: [
        'Ex-matriculation certificate (from the German side)',
        'Portal details',
        'Bachelor continue-study online transcript',
        'Email copy of your dorm or hostel application',
        'ECA',
      ],
    },
    {
      title: 'Important notes',
      items: [
        'A birth certificate is needed now. Check that yours has English next to the Bangla. Everything on the birth certificate must be in English.',
        'Master’s applicants need transcripts for all Bachelor semesters.',
      ],
    },
    {
      title: 'If you are a PhD applicant',
      items: [
        'University admission: doctoral admission or a supervisor confirmation instead of the usual admission letter',
        'Funding: a funding or scholarship letter, or an employment contract, instead of the blocked account',
      ],
    },
  ],
  documentPreparation: [
    visaStep('Academic documents', 'Get certificates and transcripts attested by the issuing board or university, and by your foreign ministry if required, then make certified copies. Master’s applicants need the transcripts of all Bachelor semesters.'),
    visaStep('Birth certificate', 'Check that your birth certificate has English next to the Bangla. Everything on it must be in English.'),
    visaStep('Translation', 'Translate documents that are not in English or German using a sworn translator, and attach the translator’s stamp and signature.'),
    visaStep('Financial proof', 'Choose an accepted blocked account provider, open the account with your passport, send the blocked amount of 11,904 Euro and the service fee, and download the Blocked Account Confirmation. Ask the bank in advance which papers it needs.'),
    visaStep('Insurance', 'Get travel health insurance that follows the embassy rules, and ask your German insurer to send the electronic confirmation to the university. Keep the policy papers in English or German.'),
    visaStep('Photo, forms and print copies', 'Take a biometric photo, complete and sign the visa application form and the Declaration form, and print your passport data page on A4.'),
    visaStep('Supporting documents', 'Gather the ex-matriculation certificate, portal details, online Bachelor transcript, the email copy of your dorm or hostel application and the ECA.'),
    visaStep('Organise everything', 'Arrange the documents in the order of the CSP checklist, bring originals plus photocopies to the appointment, and keep digital copies of every paper.'),
  ],
};

const swedenVisa: VisaTrackData = {
  howToProcess: [
    visaStep('Accept your offer and pay tuition', 'Accept your admission on the portal and pay the first tuition instalment (if you are fee-paying) to receive your payment confirmation.'),
    visaStep('Apply for residence permit online', 'Create an account on the Swedish Migration Agency (Migrationsverket) website and complete the student permit application.'),
    visaStep('Upload documents', 'Upload passport copy, admission confirmation, proof of funds and insurance details.'),
    visaStep('Pay the fee', 'Pay the residence permit application fee online.'),
    visaStep('Book biometrics', 'Book an appointment at the Swedish embassy or visa application centre in your country to give photo and fingerprints.'),
    visaStep('Wait for decision', 'Check your case online. Processing can take a few months, so apply as soon as you are able.'),
    visaStep('Collect permit card and travel', 'After approval, collect your residence permit card if required and travel to Sweden.'),
  ],
  requiredDocuments: [
    'Valid passport',
    'Admission confirmation from the university (PhD: admission decision for doctoral education)',
    'Proof of tuition fee payment, first instalment (not needed for most PhD students)',
    'Proof of funds for living costs (PhD: employment contract or funding letter)',
    'Comprehensive health insurance (for programs shorter than one year)',
    'Completed online application receipt',
    'Fee payment receipt',
    'Biometric passport photograph',
  ],
  documentPreparation: [
    visaStep('Financial proof', 'Show that you can cover living costs for the permit period. Prepare recent bank statements in your own name or a sponsor’s declaration with proof.'),
    visaStep('Tuition payment proof', 'Keep the bank transfer receipt and the university confirmation showing the payment was received.'),
    visaStep('Passport scan', 'Scan the full passport (all pages with data) in colour at good resolution.'),
    visaStep('Insurance', 'If your program is under one year, buy insurance that meets the Migration Agency requirements and keep the certificate.'),
    visaStep('Photos and appointment', 'Prepare photos and the application receipt, and bring originals to the biometrics appointment.'),
  ],
};

/* ------------------------------------------------------------------ */
/* Sweden: "How to Apply" video supplied by the project owner          */
/* ------------------------------------------------------------------ */
const swedenApplyVideos: VideoItem[] = [
  {
    id: 'EDvWwwsYuXA',
    start: 1071,
    title: 'How to apply to Swedish universities step by step',
    duration: 'Guide',
    description: 'Full walkthrough of the Swedish university application process.',
  },
];


/* ------------------------------------------------------------------ */
/* Uni-Assist: central application service for many German universities */
/* ------------------------------------------------------------------ */
const uniAssistCatalog: Record<Taught, PortalCatalogEntry[]> = {
  masters: [
    { id: 'tu-berlin', name: 'TU Berlin', programs: tuBerlinMasterPrograms },
    { id: 'heidelberg', name: 'Heidelberg University', programs: ['Computer Science', 'Data and Computer Science'] },
  ],
  bachelor: [
    { id: 'tu-berlin', name: 'TU Berlin', programs: ['Computer Science', 'Mechanical Engineering'] },
    { id: 'heidelberg', name: 'Heidelberg University', programs: ['Computer Science', 'Physics'] },
  ],
};

/** Name key used to skip programs that already exist. */
const progKey = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '');

/** Adds the community-sheet programs that apply through Uni-Assist. Existing programs are skipped. */
const withSheetCatalog = (base: PortalCatalogEntry[]): PortalCatalogEntry[] => {
  const out = base.map((e) => ({ ...e, programs: [...e.programs] }));
  for (const r of germanyMastersSheet.filter((x) => x.route === 'uniassist')) {
    let entry = out.find((e) => e.name === r.university);
    if (!entry) {
      entry = { id: slug(r.university), name: r.university, programs: [] };
      out.push(entry);
    }
    if (!entry.programs.some((p) => progKey(p) === progKey(r.program))) entry.programs.push(r.program);
  }
  return out;
};

const uniAssistDetails = (degree: Taught): ActionLeafData => ({
  howToApply: {
    steps: [
      { title: 'Check how your university wants applications', description: 'Open the program page and confirm that international applicants must apply through Uni-Assist.', tip: 'Some universities also ask for a VPD (preliminary review documentation) from Uni-Assist first.' },
      { title: 'Check the deadline', description: 'Winter intake usually closes around 15 July and summer intake around 15 January. Confirm on the program page.' },
      { title: 'Create a Uni-Assist account', description: 'Register on Uni-Assist with an email you check daily and fill in your personal and academic details.' },
      { title: 'Select university and program', description: 'Choose each university and program you want. You can apply to several in the same account.' },
      { title: 'Prepare certified documents', description: 'Get certified copies of your certificates and transcripts, with translations if they are not in English or German.' },
      { title: 'Upload and pay the evaluation fee', description: 'Upload the documents, send originals or copies by post if asked, and pay the Uni-Assist fee (check the current amount).' },
      { title: 'Track the status', description: 'Uni-Assist checks your documents and forwards the application to the university. Follow the status online and reply to any request quickly.' },
      { title: 'If the university asks for a VPD', description: 'Some universities want a preliminary review document (VPD) from Uni-Assist first, and then a separate application on their own portal. A VPD usually takes 4 to 6 weeks, so apply at least 8 weeks before the university deadline. A VPD is not an admission.' },
      { title: 'Check your admission letter', description: 'Check the portal and your email often. When the admission letter arrives, check the program, intake, conditions, offer acceptance deadline and enrolment deadline, then accept the offer and pay the semester contribution as the university asks.' },
    ],
    videos: [{ id: PLACEHOLDER_VIDEO, title: 'How to apply through Uni-Assist (placeholder video)', duration: '10 min', description: 'Replace this placeholder with a real step-by-step guide.' }],
  },
  requirements: {
    eligibility: [
      degree === 'masters' ? "Bachelor's degree recognised by the university, with a relevant major" : 'School-leaving certificate that qualifies for German university entrance (a Studienkolleg may be needed)',
      degree === 'masters' ? 'English proficiency: IELTS 6.5+ / TOEFL 88+ for English-taught programs' : 'Language: IELTS 6.0+ / TOEFL 80+ for English programs, or German B2-C1 for German programs',
      'Each university and program sets its own extra requirements (grades, subject credits, tests)',
    ],
    documents: baseDocuments(degree),
  },
  applyPortal: {
    portalName: 'Uni-Assist',
    url: 'https://www.uni-assist.de/en/',
    notes: [
      'Winter intake usually closes around 15 July, summer intake around 15 January (check each university).',
      'Uni-Assist charges an evaluation fee (check the current amount).',
      'Only the universities that use Uni-Assist are listed on the Programs page.',
      'Keep your application number and confirmation email safe.',
    ],
  },
});

/** Program-specific guide for a sheet program: its own page as the Apply link, plus deadline, English and sheet notes. */
const sheetDetails = (base: ActionLeafData, r: SheetProgram): ActionLeafData => ({
  ...base,
  requirements: { ...base.requirements, eligibility: r.ielts ? [...base.requirements.eligibility, r.ielts] : base.requirements.eligibility },
  applyPortal: {
    ...base.applyPortal,
    ...(r.link ? { url: r.link, portalName: `${r.program} program page` } : {}),
    notes: [
      ...(r.deadline ? [`Winter semester deadline in the community sheet: ${r.deadline}. The sheet is from 2021-22, so confirm the current date.`] : []),
      ...r.notes,
      ...base.applyPortal.notes,
    ],
  },
});

/** Adds the community-sheet programs that apply directly. Programs that already exist are skipped. */
const withSheetPrograms = (u: UniversityItem): UniversityItem => {
  const programs = [...(u.programs ?? [])];
  for (const r of germanyMastersSheet.filter((x) => x.route === 'direct' && x.university === u.name)) {
    if (programs.some((p) => progKey(p.name) === progKey(r.program))) continue;
    programs.push({ id: `${u.id}-${slug(r.program)}`, name: r.program, details: sheetDetails(u.details, r) });
  }
  return { ...u, programs };
};

/** Universities that only appear in the sheet (direct apply) become new Direct University Apply entries. */
const addSheetUniversities = (list: UniversityItem[]): UniversityItem[] => {
  const deg = { ...germanyAdmissionExtras, gpa: 'Typically CGPA 3.0/4.0 or equivalent (top programs expect higher)', language: 'IELTS 6.5+ / TOEFL 88+ for English-taught programs' };
  const known = new Set(list.map((u) => u.name));
  const added: UniversityItem[] = [];
  for (const name of new Set(germanyMastersSheet.filter((r) => r.route === 'direct').map((r) => r.university))) {
    if (known.has(name)) continue;
    const first = germanyMastersSheet.find((r) => r.route === 'direct' && r.university === name)!;
    added.push(
      withSheetPrograms(
        uni({ name, degree: 'masters', programs: [], portalName: `${name} application portal`, url: first.link ?? 'https://www.daad.de/en/', deadline: 'Varies by program (see each program)', ...deg }),
      ),
    );
  }
  return [...list, ...added];
};

const germany = (degree: Taught) => {
  const deg = { ...germanyAdmissionExtras, ...(degree === 'bachelor' ? { gpa: 'Strong grades in subjects relevant to the program', language: 'IELTS 6.0+ / TOEFL 80+ for English programs, or German B2–C1 for German programs' }
    : { gpa: 'Typically CGPA 3.0/4.0 or equivalent (top programs expect higher)', language: 'IELTS 6.5+ / TOEFL 88+ for English-taught programs' }) };
  return {
    directApply: (degree === 'masters' ? (list: UniversityItem[]) => addSheetUniversities(list.map(withSheetPrograms)) : (list: UniversityItem[]) => list)([
      uni({ name: 'Technical University of Munich', degree, programs: defaultPrograms('tum', degree, 'tech'), portalName: 'TUMonline Application Portal', url: 'https://www.tum.de/en/studies/application', deadline: degree === 'masters' ? '1 Dec – 31 Jan (winter intake)' : '1 Apr – 31 May (winter intake)', ...deg, extraEligibility: ['Some programs require GRE / GMAT or a subject-specific aptitude assessment'] }),
      uni({ name: 'RWTH Aachen University', degree, programs: defaultPrograms('rwth', degree, 'tech'), portalName: 'RWTHonline Application Portal', url: 'https://www.rwth-aachen.de/cms/root/studium/Vor-dem-Studium/Bewerbung/~bsnf/Bewerbung/?lidx=1', deadline: 'Varies by program (winter intake usually closes 15 Jul)', ...deg }),
      ...(degree === 'masters'
        ? germanyMastersList.map((e) =>
            uni({
              name: e.name,
              degree,
              programs: programsFor(slug(e.name), e.programs),
              portalName: `${e.name} application portal`,
              url: e.url,
              deadline: 'Varies by university and program (check the official page)',
              ...deg,
              extraNotes: ['A community CSE/CS list says some programs accept a lower CGPA. Check each program’s admission requirements.', ...(e.notes ?? [])],
            }),
          )
        : []),
    ]),
    portalApply: [{ id: 'uni-assist', name: 'Uni-Assist', details: uniAssistDetails(degree), catalog: degree === 'masters' ? withSheetCatalog(uniAssistCatalog.masters) : uniAssistCatalog[degree] }],
    scholarshipApply:
      degree === 'masters'
        ? [
            scholarship({ name: 'DAAD EPOS Scholarship', portalName: 'DAAD Portal', url: 'https://www.daad.de/en/study-and-research-in-germany/scholarships/', deadline: 'Varies by program (typically Aug–Oct)', coverage: 'Monthly stipend, travel allowance, insurance and tuition support.', eligibility: ['Citizen of an eligible developing country', "Bachelor's degree with above-average results", 'At least two years of relevant professional experience', 'Admission to an eligible EPOS master’s program'], documents: ['DAAD online application form', 'CV in tabular format', 'Motivation letter', 'Two recommendation letters', 'Employer reference', 'Degree certificates and transcripts', 'Language certificate'], steps: scholarshipSteps('DAAD EPOS', 'the DAAD portal') }),
            scholarship({ name: 'Deutschlandstipendium', portalName: 'University Scholarship Office', url: 'https://www.deutschlandstipendium.de/en/', deadline: 'Set by each university', coverage: 'Monthly stipend, awarded after enrolment.', eligibility: ['Enrolled at a participating German university', 'Strong academic record and social engagement'], documents: ['Application form', 'Transcripts', 'CV', 'Letter of motivation'], steps: scholarshipSteps('Deutschlandstipendium', 'your university scholarship portal') }),
          ]
        : [
            scholarship({ name: 'Deutschlandstipendium', portalName: 'University Scholarship Office', url: 'https://www.deutschlandstipendium.de/en/', deadline: 'Set by each university', coverage: 'Monthly stipend, awarded after enrolment.', eligibility: ['Enrolled at a participating German university', 'Strong academic record and social engagement'], documents: ['Application form', 'Transcripts', 'CV', 'Letter of motivation'], steps: scholarshipSteps('Deutschlandstipendium', 'your university scholarship portal') }),
            scholarship({ name: 'DAAD STIBET Support', portalName: 'University International Office', url: 'https://www.daad.de/en/the-daad/what-we-do/funding-programmes/', deadline: 'Set by each university', coverage: 'Support for international students already studying in Germany.', eligibility: ['Enrolled international student', 'Good academic progress'], documents: ['Application form', 'Enrolment certificate', 'Transcripts'], steps: scholarshipSteps('DAAD STIBET', 'your university international office') }),
          ],
  };
};


/* ------------------------------------------------------------------ */
/* UniversityAdmissions.se: one application for up to 4 programs       */
/* ------------------------------------------------------------------ */
const swedenCatalog: Record<Taught, PortalCatalogEntry[]> = {
  masters: [
    { id: 'kth', name: 'KTH Royal Institute of Technology', programs: ['Computer Science', 'Machine Learning', 'Data Science', 'Software Engineering of Distributed Systems'] },
    { id: 'chalmers', name: 'Chalmers University of Technology', programs: ['Computer Science - Algorithms, Languages and Logic', 'Data Science and AI', 'Software Engineering and Technology', 'Interaction Design and Technologies'] },
    { id: 'lund', name: 'Lund University', programs: ['Computer Science', 'Data Science', 'Environmental Management and Policy'] },
    { id: 'uppsala', name: 'Uppsala University', programs: ['Computer Science', 'Data Science', 'Sustainable Development'] },
    { id: 'stockholm', name: 'Stockholm University', programs: ['Computer and Systems Sciences', 'Environmental Social Science', 'Economics'] },
  ],
  bachelor: [
    { id: 'lund', name: 'Lund University', programs: ['International Development and Management', 'Economics and Management'] },
    { id: 'uppsala', name: 'Uppsala University', programs: ['Computer Science', 'Peace and Conflict Studies'] },
    { id: 'stockholm', name: 'Stockholm University', programs: ['Global Studies', 'Business and Economics'] },
  ],
};

const universityAdmissionsDetails = (degree: Taught): ActionLeafData => ({
  howToApply: {
    steps: [
      { title: 'Search programs', description: 'Use the Universities and Programs page (or the portal search) to find programs. You can choose up to four programs in one application.', tip: 'Rank them by real preference. You are offered your highest-ranked program you qualify for.' },
      { title: 'Check the deadline', description: 'The main round for autumn intake usually runs from mid October to mid January. Confirm exact dates on the portal.' },
      { title: 'Create an account', description: 'Register on UniversityAdmissions.se with an email you check daily.' },
      { title: 'Select up to 4 programs and rank them', description: 'Add programs to your application and put them in order of preference.' },
      { title: 'Pay the application fee', description: 'The fee is 900 SEK and covers up to four programs in the same round. Pay online by card.', tip: 'Applying to 1 or 4 programs costs the same, so use all four slots.' },
      { title: 'Upload documents', description: `Upload ${degree === 'masters' ? 'degree certificate, transcripts, English test result, CV and any program-specific documents (such as SOP or LORs)' : 'upper secondary certificate, transcripts, English test result and any program-specific documents'}. Do this before the documentation deadline.` },
      { title: 'Submit and track', description: 'Check that every program shows as complete, then follow your status and answer emails and the offer response deadline.' },
    ],
    videos: swedenApplyVideos,
  },
  requirements: {
    eligibility: [
      degree === 'masters' ? "Bachelor's degree (at least 180 ECTS) with the major required by each program" : 'Upper secondary qualification with the required subjects (e.g. English 6, Mathematics for technical programs)',
      'English proficiency: IELTS 6.5+ (no band below 5.5) or TOEFL 90+',
      'Meet each program’s own entry requirements; you must qualify for a program to be admitted',
    ],
    documents: baseDocuments(degree),
  },
  applyPortal: {
    portalName: 'UniversityAdmissions.se',
    url: 'https://www.universityadmissions.se/',
    notes: [
      'Application fee: 900 SEK for one application with up to 4 programs.',
      'Applicants who must pay tuition fees need to pay the application fee. Check the portal for exemptions.',
      'The fee is generally non-refundable, so confirm your programs before paying.',
      'Documents must reach the portal by the documentation deadline, not only the application deadline.',
    ],
  },
});

const sweden = (degree: Taught) => {
  const deg = degree === 'bachelor' ? { gpa: 'Upper secondary qualification with the required subjects (e.g. English 6, Mathematics for technical programs)', language: 'IELTS 6.5+ (no band below 5.5) or TOEFL 90+' }
    : { gpa: "Bachelor's degree (at least 180 ECTS) with a relevant major and good grades", language: 'IELTS 6.5+ (no band below 5.5) or TOEFL 90+' };
  const common = { degree, videos: swedenApplyVideos, deadline: degree === 'masters' ? '15 Oct – 15 Jan (autumn intake)' : '15 Oct – 15 Jan (autumn intake)', ...deg } as const;
  return {
    directApply: [
      uni({ ...common, name: 'KTH Royal Institute of Technology', programs: defaultPrograms('kth', degree, 'tech'), portalName: 'KTH / UniversityAdmissions.se', url: 'https://www.kth.se/en/studies/master/apply', extraSteps: [{ title: 'Review KTH specific instructions', description: 'KTH publishes program-specific requirements and sample documents. Read them before you open the national portal.' }] }),
      uni({ ...common, name: 'Chalmers University of Technology', programs: defaultPrograms('chalmers', degree, 'tech'), portalName: 'Chalmers / UniversityAdmissions.se', url: 'https://www.chalmers.se/en/education/apply-to-chalmers/', extraSteps: [{ title: 'Review Chalmers specific instructions', description: 'Check the program page for extra tests, portfolios or prerequisites required by Chalmers.' }] }),
    ],
    portalApply: [
      {
        id: 'universityadmissions-se',
        name: 'UniversityAdmissions.se',
        details: universityAdmissionsDetails(degree),
        catalog: swedenCatalog[degree],
      },
    ],
    scholarshipApply:
      degree === 'masters'
        ? [
            scholarship({ name: 'Swedish Institute (SI) Scholarship', portalName: 'Swedish Institute Application Portal', url: 'https://si.se/en/apply/scholarships/', deadline: 'Typically opens in Nov and closes in Jan', coverage: 'Tuition fees, living allowance, travel grant and insurance.', eligibility: ['Citizen of an eligible country', "Applied for a master's program at a Swedish university", 'Leadership experience and work experience', 'Meet the admission requirements of the chosen program'], documents: ['Online SI application form', 'Proof of application for admission (application number)', 'Proof of leadership / work experience', 'Motivation letter', 'CV', 'Degree certificate and transcripts'], steps: scholarshipSteps('SI Scholarship', 'the SI application portal'), videos: swedenApplyVideos }),
            scholarship({ name: 'Lund University Global Scholarship', portalName: 'Lund University', url: 'https://www.lunduniversity.lu.se/admissions/fees-and-scholarships', deadline: 'Same as the admission deadline', coverage: 'Partial tuition fee waiver.', eligibility: ['Fee-paying applicant admitted to a Lund master’s program', 'Strong academic merit'], documents: ['Admission application (automatic consideration)', 'Academic records'], steps: scholarshipSteps('Lund University Global Scholarship', 'Lund University admissions') }),
          ]
        : [
            scholarship({ name: 'Lund University Global Scholarship', portalName: 'Lund University', url: 'https://www.lunduniversity.lu.se/admissions/fees-and-scholarships', deadline: 'Same as the admission deadline', coverage: 'Partial tuition fee waiver.', eligibility: ['Fee-paying applicant admitted to a Lund program', 'Strong academic merit'], documents: ['Admission application (automatic consideration)', 'Academic records'], steps: scholarshipSteps('Lund University Global Scholarship', 'Lund University admissions') }),
            scholarship({ name: 'KTH Scholarship', portalName: 'KTH', url: 'https://www.kth.se/en/studies/scholarships', deadline: 'Same as the admission deadline', coverage: 'Tuition fee coverage (partial or full) for admitted students.', eligibility: ['Fee-paying applicant admitted to a KTH program', 'Excellent academic merit'], documents: ['Admission application (automatic consideration)', 'Academic records'], steps: scholarshipSteps('KTH Scholarship', 'KTH admissions') }),
          ],
  };
};

/* ------------------------------------------------------------------ */
/* PhD                                                                 */
/* Sample professors are PLACEHOLDERS. Replace with real names/emails. */
/* ------------------------------------------------------------------ */
const prof = (n: number, interests: string[]) => ({
  id: `sample-professor-${n}`,
  name: `Prof. Sample Professor ${n}`,
  email: `sample.professor${n}@example.edu`,
  researchInterests: interests,
});

export const phdPrograms = (prefix: string): ProgramItem[] => [
  {
    id: `${prefix}-informatics`,
    name: 'Computer Science / Informatics',
    professors: [
      prof(1, ['Machine Learning', 'Natural Language Processing']),
      prof(2, ['Distributed Systems', 'Cloud Computing']),
      prof(3, ['Computer Vision', 'Robotics']),
    ],
  },
  {
    id: `${prefix}-engineering`,
    name: 'Electrical and Computer Engineering',
    professors: [prof(4, ['Wireless Communication', 'Signal Processing']), prof(5, ['Embedded Systems', 'Energy Efficient Computing'])],
  },
];

const germanyPhd = () => {
  const base = { degree: 'phd', language: 'English (IELTS 6.5+ / TOEFL 88+) or German as required by the group', gpa: "Master's with strong grades, usually top of class for funded positions" } as const;
  return {
    directApply: [
      uni({ ...base, name: 'Technical University of Munich', portalName: 'TUM Graduate School / supervisor', url: 'https://www.gs.tum.de/en/doctoral-studies/', deadline: 'Rolling, through the supervisor and TUM Graduate School', programs: phdPrograms('tum') }),
      uni({ ...base, name: 'RWTH Aachen University', portalName: 'RWTH department / supervisor', url: 'https://www.rwth-aachen.de/cms/root/Forschung/Promovieren/~ensh/Promotion/', deadline: 'Rolling, through the supervisor and faculty', programs: phdPrograms('rwth') }),
      uni({ ...base, name: 'TU Berlin', portalName: 'TU Berlin faculty / supervisor', url: 'https://www.tu.berlin/en/research/doctorate', deadline: 'Rolling, through the supervisor and faculty', programs: phdPrograms('tub') }),
      uni({ ...base, name: 'Heidelberg University', portalName: 'Heidelberg graduate academy / supervisor', url: 'https://www.uni-heidelberg.de/en/research/doctoral-studies', deadline: 'Rolling, through the supervisor and faculty', programs: phdPrograms('heidelberg') }),
    ],
    portalApply: [],
    scholarshipApply: [
      scholarship({ name: 'DAAD Research Grants - Doctoral Programmes in Germany', portalName: 'DAAD Portal', url: 'https://www.daad.de/en/study-and-research-in-germany/scholarships/', deadline: 'Usually closes between August and November', coverage: 'Monthly stipend, health insurance, travel allowance and other allowances.', eligibility: ["Master's degree with outstanding results", 'Accepted or planned doctoral supervision in Germany', 'Research proposal and a supervisor who supports the plan'], documents: ['DAAD online application', 'Research proposal', 'CV and publication list', 'Degree certificates and transcripts', 'Two recommendation letters', 'Supervisor confirmation', 'Language certificate'], steps: scholarshipSteps('DAAD Doctoral Research Grant', 'the DAAD portal') }),
    ],
  };
};

const swedenPhd = () => {
  const base = { degree: 'phd', language: 'English (IELTS 6.5+ / TOEFL 90+)', gpa: "Master's degree (at least 240 ECTS) with strong grades in the subject", videos: swedenApplyVideos } as const;
  return {
    directApply: [
      uni({ ...base, name: 'KTH Royal Institute of Technology', portalName: 'KTH vacancies page', url: 'https://www.kth.se/en/om/work-at-kth/vacancies', deadline: 'Per advertised position', programs: phdPrograms('kth') }),
      uni({ ...base, name: 'Chalmers University of Technology', portalName: 'Chalmers vacancies page', url: 'https://www.chalmers.se/en/about-chalmers/work-with-us/vacancies/', deadline: 'Per advertised position', programs: phdPrograms('chalmers') }),
      uni({ ...base, name: 'Uppsala University', portalName: 'Uppsala vacancies page', url: 'https://www.uu.se/en/about-uu/join-us/jobs', deadline: 'Per advertised position', programs: phdPrograms('uppsala') }),
      uni({ ...base, name: 'Lund University', portalName: 'Lund vacancies page', url: 'https://www.lunduniversity.lu.se/about-the-university/jobs-and-vacancies', deadline: 'Per advertised position', programs: phdPrograms('lund') }),
    ],
    portalApply: [],
    scholarshipApply: [],
  };
};

/** Germany and Sweden (hand-written). All countries are combined in allCountries.ts. */
export const detailedCountries: Country[] = [
  { id: 'germany', name: 'Germany', flag: '🇩🇪', admission: { bachelor: germany('bachelor'), masters: germany('masters'), phd: germanyPhd() },
    visaProcessing: germanyVisa },
  { id: 'sweden', name: 'Sweden', flag: '🇸🇪', admission: { bachelor: sweden('bachelor'), masters: sweden('masters'), phd: swedenPhd() },
    visaProcessing: swedenVisa },
];
