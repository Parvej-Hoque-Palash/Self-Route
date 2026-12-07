export interface StepItem {
  title: string;
  description: string;
  tip?: string;
}

export interface VideoItem {
  /** YouTube video ID (the part after ?v=) */
  id: string;
  title: string;
  duration?: string;
  description?: string;
  /** Optional start offset in seconds */
  start?: number;
}

export interface ActionLeafData {
  howToApply: { steps: StepItem[]; videos: VideoItem[] };
  requirements: { eligibility: string[]; documents: string[] };
  applyPortal: { portalName: string; url: string; notes: string[] };
}

/** A potential PhD supervisor. */
export interface ProfessorItem {
  id: string;
  name: string;
  /** Optional: leave out when no public email is known */
  email?: string;
  researchInterests: string[];
}

/** A degree program (used mainly for PhD) with its professors. */
export interface ProgramItem {
  id: string;
  name: string;
  /** PhD: potential supervisors */
  professors?: ProfessorItem[];
  /** Optional note shown under the professor list (replaces the sample-data warning) */
  note?: string;
  /** Optional link to the position or program page */
  link?: string;
  /** Optional program-specific guide. Falls back to the university's guide. */
  details?: ActionLeafData;
}

export interface UniversityItem {
  id: string;
  name: string;
  details: ActionLeafData;
  /** Optional: programs and professors. When present, a "Programs and Professors" leaf is added. */
  programs?: ProgramItem[];
}

/** A university and the programs it offers through a portal (used by the search view). */
export interface PortalCatalogEntry {
  id: string;
  name: string;
  programs: string[];
}

/**
 * A central application portal (e.g. Uni-Assist, UniversityAdmissions.se, Common App).
 * It gets its own How to Apply / Requirements / Programs / Apply pages;
 * `catalog` lists the universities and programs you can apply to through it.
 */
export interface PortalItem {
  id: string;
  name: string;
  details: ActionLeafData;
  catalog: PortalCatalogEntry[];
}

export interface ScholarshipItem {
  id: string;
  name: string;
  details: ActionLeafData;
}

/** One Erasmus Mundus joint master program. A missing field means "Check website". */
export interface EmProgram {
  acronym: string;
  number: number;
  name: string;
  status: 'scholarship' | 'none' | 'noIntake' | 'check';
  deadlines?: string;
  scholarship?: string;
  tuition?: string;
  duration?: string;
  nextIntake?: string;
  universities?: string;
  requirements?: string;
  note?: string;
  links: { official?: string; admissions?: string; catalogue?: string };
}

/** Erasmus Mundus programs grouped by field of study. */
export interface EmSection {
  id: string;
  name: string;
  programs: EmProgram[];
}

/** A scholarship listed globally (top-bar Scholarships tab), not tied to one country's admission tree. */
export interface GlobalScholarship extends ScholarshipItem {
  country: string;
  flag?: string;
  /** Optional: adds a "Programs" page (after Requirements) listing programs by section. */
  programSections?: EmSection[];
}

/** A document-preparation guide (CV, SOP, LOR, ...) shown under the top-bar Documents tab. */
/** One kind of application letter (SOP, MOL, CL) shown as a button in the Documents tab. */
export interface LetterType {
  id: string;
  abbr: string;
  name: string;
  length: string;
  usedIn: string;
  timeFocus: string;
  mainContent: string;
  /** Questions this letter should answer */
  answers?: string[];
  /** Real example of what a university asks for */
  example?: { title: string; items: string[]; note: string };
}

export interface LetterGuide {
  types: LetterType[];
  goldenRules: string[];
}

export interface DocumentGuide {
  id: string;
  /** Optional: adds SOP / MOL / CL buttons to the guide page. */
  letters?: LetterGuide;
  name: string;
  icon?: string;
  summary: string;
  steps: StepItem[];
  include: string[];
  mistakes: string[];
  videos: VideoItem[];
}

export interface VisaTrackData {
  howToProcess: StepItem[];
  requiredDocuments: string[];
  /** Optional: the Required Documents page shows these groups instead of the flat list. */
  documentGroups?: { title: string; items: string[] }[];
  documentPreparation: StepItem[];
}

export interface DegreeTracks {
  directApply: UniversityItem[];
  portalApply: PortalItem[];
  scholarshipApply: ScholarshipItem[];
}

export interface Country {
  id: string;
  name: string;
  flag?: string;
  admission: { bachelor: DegreeTracks; masters: DegreeTracks; phd: DegreeTracks };
  /** Visa guide, shown once per country (not per degree) */
  visaProcessing: VisaTrackData;
}
