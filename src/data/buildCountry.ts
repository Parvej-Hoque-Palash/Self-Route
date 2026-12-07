/**
 * Builds a full Country (Bachelor, Masters, PhD) from a short config.
 * Configs live in countryConfigs.ts. Germany and Sweden are hand-written in countriesData.ts.
 */
import type { ActionLeafData, Country, DegreeTracks, PortalItem, ProgramItem, StepItem, VisaTrackData } from '../types/study';
import { baseDocuments, defaultPrograms, programsFor, scholarship, scholarshipSteps, uni, visaStep, type Degree, type Profile, type Taught } from './countriesData';

export interface UniCfg {
  name: string;
  url: string;
  /** Different link for Masters / PhD (graduate admissions page) */
  gradUrl?: string;
  portalName?: string;
  /** Official application link / window for a specific degree (replaces the country default for that degree) */
  urls?: Partial<Record<Degree, string>>;
  deadlines?: Partial<Record<Degree, string>>;
  /** Real PhD programs with professors (replaces the sample PhD programs) */
  phdPrograms?: ProgramItem[];
  /** Extra notes, eligibility lines and documents shown in this university's PhD guide (PhD only) */
  notes?: string[];
  eligibility?: string[];
  documents?: string[];
  /** Degrees this university is applied to DIRECTLY (default: all three) */
  degrees?: Degree[];
  /** 'tech' (engineering-focused) or 'general'. Picks the sample program list. */
  profile?: Profile;
  /** Explicit program names for Bachelor / Masters (replaces the sample list) */
  programs?: Partial<Record<Taught, string[]>>;
}

export interface PortalCfg {
  id: string;
  name: string;
  url: string;
  /** Degrees handled by this central portal */
  degrees: Taught[];
  deadline: string;
  fee?: string;
  notes?: string[];
  catalog: { name: string; bachelor?: string[]; masters?: string[] }[];
}

export interface ScholarshipCfg {
  name: string;
  url: string;
  site: string;
  deadline: string;
  coverage: string;
  eligibility: string[];
  degrees: Degree[];
  documents?: string[];
}

export interface VisaCfg {
  permit: string;
  authority: string;
  admissionDoc: string;
  finance: string;
  insurance: string;
  apply: string;
  biometrics: string;
  after: string;
  extraDocs?: string[];
}

export interface CountryCfg {
  id: string;
  name: string;
  flag: string;
  deadlines: Record<Degree, string>;
  language: string;
  universities: UniCfg[];
  portals?: PortalCfg[];
  scholarships: ScholarshipCfg[];
  visa: VisaCfg;
}

const PLACEHOLDER_VIDEO = 'M7lc1UVf-VE';
const DEGREES: Degree[] = ['bachelor', 'masters', 'phd'];
const GPA: Record<Degree, string> = {
  bachelor: 'Strong secondary school results, including subjects required by the program',
  masters: "Bachelor's degree with strong grades (typically CGPA 3.0/4.0 or equivalent)",
  phd: "Master's degree (or equivalent) with strong grades and research experience",
};
const DEGREE_NAME: Record<Degree, string> = { bachelor: 'bachelor', masters: 'master', phd: 'PhD' };

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const portalDetails = (c: CountryCfg, p: PortalCfg, d: Taught): ActionLeafData => {
  const steps: StepItem[] = [
    { title: 'Search programs', description: `Use the Universities and Programs page and the ${p.name} search to find ${DEGREE_NAME[d]} programs that match your background.`, tip: 'Shortlist several programs so you have backups.' },
    { title: 'Check the deadline', description: `The usual window is: ${p.deadline}. Confirm exact dates on the portal.` },
    { title: 'Create your account', description: `Register on ${p.name} with an email you check daily and fill in personal and academic details carefully.` },
    { title: 'Choose your programs', description: 'Add your programs to the application and rank them if the portal asks for preferences. Read each program’s own extra requirements.' },
    { title: 'Pay the application fee', description: p.fee ? `Fee: ${p.fee}.` : 'Check whether the portal or the university charges an application fee, and pay it online if required.' },
    { title: 'Upload documents', description: `Upload ${baseDocuments(d).slice(0, 4).join(', ')} and any program-specific documents, in the requested format.` },
    { title: 'Submit and track', description: 'Review the summary, submit before the deadline, then follow your status and reply to offers within the given time.' },
  ];
  return {
    howToApply: {
      steps,
      videos: [{ id: PLACEHOLDER_VIDEO, title: `How to apply through ${p.name} (placeholder video)`, duration: '10 min', description: 'Replace this placeholder with a real step-by-step guide.' }],
    },
    requirements: {
      eligibility: [
        GPA[d],
        `Language proficiency: ${c.language}`,
        'Meet each program’s own entry requirements; you must qualify for a program to be admitted',
      ],
      documents: baseDocuments(d),
    },
    applyPortal: {
      portalName: p.name,
      url: p.url,
      notes: [`Application window: ${p.deadline}.`, ...(p.fee ? [`Application fee: ${p.fee}.`] : []), ...(p.notes ?? []), 'Keep your application number and confirmation email safe.'],
    },
  };
};

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const visa = (c: CountryCfg): VisaTrackData => {
  const v = c.visa;
  return {
    howToProcess: [
      visaStep(`Receive your ${v.admissionDoc}`, `Wait for the official ${v.admissionDoc} from your university before you apply for the ${v.permit}.`),
      visaStep('Prove your finances', `${v.finance} PhD applicants can usually show a funding letter, scholarship letter or employment contract instead of personal funds.`),
      visaStep('Arrange insurance', v.insurance),
      visaStep(`Apply for the ${v.permit}`, v.apply),
      visaStep('Biometrics and submission', v.biometrics),
      visaStep('Decision and arrival', v.after, 'Do not buy non-refundable tickets until the visa is approved.'),
    ],
    requiredDocuments: [
      'Valid passport',
      cap(v.admissionDoc),
      'Proof of financial means (PhD: funding letter, scholarship letter or employment contract)',
      'Health insurance proof (if required)',
      'Academic certificates and transcripts',
      'Language proficiency result',
      'Completed application form and payment receipt',
      'Biometric passport photographs',
      ...(v.extraDocs ?? []),
    ],
    documentPreparation: [
      visaStep('Academic documents', 'Get certificates and transcripts attested or legalised if required, and make certified copies. Translate documents that are not in the official language using a certified translator.'),
      visaStep('Financial proof', `Prepare bank statements, sponsor documents or award letters that clearly show the required amount. ${v.finance}`),
      visaStep('Insurance', v.insurance),
      visaStep('Forms, photos and checklist', `Complete the forms, take photos to the official standard, and arrange documents in the order of the ${v.authority} checklist.`),
    ],
  };
};

const tracks = (c: CountryCfg, d: Degree): DegreeTracks => ({
  directApply: c.universities
    .filter((u) => (u.degrees ?? DEGREES).includes(d))
    .map((u) =>
      uni({
        name: u.name,
        degree: d,
        portalName: u.portalName ?? `${u.name} application portal`,
        url: u.urls?.[d] ?? (d !== 'bachelor' && u.gradUrl ? u.gradUrl : u.url),
        deadline: u.deadlines?.[d] ?? c.deadlines[d],
        language: c.language,
        gpa: GPA[d],
        programs: d === 'phd' && u.phdPrograms ? u.phdPrograms : d !== 'phd' && u.programs?.[d] ? programsFor(slug(u.name), u.programs[d]!) : defaultPrograms(slug(u.name), d, u.profile ?? 'general'),
        ...(d === 'phd' ? { extraNotes: u.notes, extraEligibility: u.eligibility, extraDocuments: u.documents } : {}),
      }),
    ),
  portalApply:
    d === 'phd'
      ? []
      : (c.portals ?? [])
          .filter((p) => p.degrees.includes(d))
          .map(
            (p): PortalItem => ({
              id: p.id,
              name: p.name,
              details: portalDetails(c, p, d),
              catalog: p.catalog.filter((e) => e[d]?.length).map((e) => ({ id: slug(e.name), name: e.name, programs: e[d]! })),
            }),
          ),
  scholarshipApply: c.scholarships
    .filter((s) => s.degrees.includes(d))
    .map((s) =>
      scholarship({
        name: s.name,
        portalName: s.site,
        url: s.url,
        deadline: s.deadline,
        coverage: s.coverage,
        eligibility: s.eligibility,
        documents: s.documents ?? [
          'Passport (bio-data page)',
          'Academic certificates and transcripts',
          'CV',
          'Motivation letter / personal statement',
          'Recommendation letters',
          'Language proficiency result',
        ],
        steps: scholarshipSteps(s.name, s.site),
      }),
    ),
});

export const buildCountry = (c: CountryCfg): Country => ({
  id: c.id,
  name: c.name,
  flag: c.flag,
  admission: { bachelor: tracks(c, 'bachelor'), masters: tracks(c, 'masters'), phd: tracks(c, 'phd') },
  visaProcessing: visa(c),
});
