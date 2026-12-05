/**
 * Global scholarships shown under the top-bar "Scholarships" tab.
 *
 * To add one: copy an entry below and change the fields. Add a video with
 * `videos: [{ id: 'VIDEO_ID', title: '...' }]` (placeholder video is used otherwise).
 * NOTE: sample guidance. Always verify dates and rules on the official website.
 */
import type { EmSection, GlobalScholarship } from '../types/study';
import { scholarship, scholarshipSteps } from './countriesData';
import { erasmusMundusSections } from './erasmusMundusPrograms';

const commonDocs = [
  'Passport (bio-data page)',
  'Academic certificates and transcripts',
  'Curriculum Vitae (CV)',
  'English proficiency result (IELTS / TOEFL), if required',
];

interface Entry {
  name: string;
  country: string;
  flag: string;
  site: string;
  url: string;
  deadline: string;
  coverage: string;
  eligibility: string[];
  documents?: string[];
  programSections?: EmSection[];
}

const g = (e: Entry): GlobalScholarship => ({
  ...scholarship({
    name: e.name,
    portalName: e.site,
    url: e.url,
    deadline: e.deadline,
    coverage: e.coverage,
    eligibility: e.eligibility,
    documents: e.documents ?? [...commonDocs, 'Motivation letter / personal statement', 'Recommendation letters'],
    steps: scholarshipSteps(e.name, e.site),
  }),
  country: e.country,
  flag: e.flag,
  programSections: e.programSections,
});

export const globalScholarships: GlobalScholarship[] = [
  g({
    name: 'Chevening Scholarship',
    country: 'United Kingdom',
    flag: '🇬🇧',
    site: 'Chevening Website',
    url: 'https://www.chevening.org/scholarships/',
    deadline: 'Usually opens in August and closes in early October',
    coverage: "Tuition fees, monthly stipend, travel and visa costs for a one-year master's in the UK.",
    eligibility: [
      'Citizen of a Chevening-eligible country',
      "Undergraduate degree that allows entry to a UK master's program",
      'At least two years (2,800 hours) of work experience',
      'Return to your home country for at least two years after the award',
      'Apply to three eligible UK university programs',
    ],
  }),
  g({
    name: 'Fulbright Foreign Student Program',
    country: 'United States',
    flag: '🇺🇸',
    site: 'Fulbright Online',
    url: 'https://foreign.fulbrightonline.org/',
    deadline: 'Set by the Fulbright commission or embassy in your country (often spring to summer)',
    coverage: "Funding for master's and PhD study in the USA. Amount varies by country.",
    eligibility: ['Citizen of a participating country', "Bachelor's degree for master's study, strong academic record", 'Leadership and community service', 'English proficiency'],
  }),
  g({
    name: 'DAAD Scholarships',
    country: 'Germany',
    flag: '🇩🇪',
    site: 'DAAD Portal',
    url: 'https://www.daad.de/en/study-and-research-in-germany/scholarships/',
    deadline: 'Varies by program (many close between August and November)',
    coverage: 'Monthly stipend, health insurance, travel allowance and more, depending on program.',
    eligibility: ['Strong academic record', 'Meet the program-specific requirements', 'Admission to, or application to, an eligible German program', 'Language proficiency'],
  }),
  g({
    name: 'Erasmus Mundus Joint Masters',
    country: 'Europe',
    flag: '🇪🇺',
    site: 'Each program website',
    url: 'https://erasmus-plus.ec.europa.eu/opportunities/opportunities-for-individuals/students/erasmus-mundus-joint-masters',
    deadline: 'Set by each program (commonly October to January)',
    coverage: 'Tuition, travel and monthly living allowance for a joint master’s across several European universities.',
    eligibility: ["Bachelor's degree with a strong record", 'Meet the chosen program’s entry requirements', 'Language proficiency required by the consortium'],
    programSections: erasmusMundusSections,
  }),
  g({
    name: 'Swedish Institute Scholarships for Global Professionals',
    country: 'Sweden',
    flag: '🇸🇪',
    site: 'Swedish Institute Application Portal',
    url: 'https://si.se/en/apply/scholarships/',
    deadline: 'Typically opens in November and closes in January',
    coverage: 'Tuition fees, living allowance, travel grant and insurance.',
    eligibility: ['Citizen of an eligible country', "Applied for a master's program at a Swedish university", 'Work and leadership experience', 'Meet the admission requirements of the program'],
  }),
  g({
    name: 'Gates Cambridge Scholarship',
    country: 'United Kingdom',
    flag: '🇬🇧',
    site: 'Gates Cambridge Website',
    url: 'https://www.gatescambridge.org/',
    deadline: 'Usually in October (US/Rest of World rounds differ) or December',
    coverage: 'Full cost of study at the University of Cambridge, including maintenance allowance.',
    eligibility: ['Citizen of any country outside the UK', 'Apply to a full-time postgraduate program at Cambridge', 'Outstanding academic record and leadership potential'],
  }),
  g({
    name: 'Commonwealth Scholarships',
    country: 'United Kingdom',
    flag: '🇬🇧',
    site: 'Commonwealth Scholarship Commission',
    url: 'https://cscuk.fcdo.gov.uk/scholarships/',
    deadline: 'Usually closes between October and December',
    coverage: 'Tuition, stipend, airfare and other allowances for study in the UK.',
    eligibility: ['Citizen of an eligible Commonwealth country', 'Strong academic record', 'Unable to afford UK study without this support', 'Nominated through your national body where required'],
  }),
  g({
    name: 'Australia Awards Scholarships',
    country: 'Australia',
    flag: '🇦🇺',
    site: 'Australia Awards',
    url: 'https://www.dfat.gov.au/people-to-people/australia-awards',
    deadline: 'Varies by country (commonly February to April)',
    coverage: 'Tuition, return airfare, living expenses and health cover.',
    eligibility: ['Citizen of an eligible partner country', 'Meet the admission requirements of an Australian university', 'Commit to return home after study'],
  }),
  g({
    name: 'MEXT Scholarship',
    country: 'Japan',
    flag: '🇯🇵',
    site: 'Japanese Embassy / Study in Japan',
    url: 'https://www.studyinjapan.go.jp/en/',
    deadline: 'Varies by route (embassy track usually opens in spring)',
    coverage: 'Tuition exemption, monthly allowance and airfare.',
    eligibility: ['Citizen of a country with Japanese diplomatic relations', 'Meet age and academic requirements for the chosen level', 'Good health'],
  }),
  g({
    name: 'Chinese Government Scholarship (CSC)',
    country: 'China',
    flag: '🇨🇳',
    site: 'CSC Online Application',
    url: 'https://www.csc.edu.cn/',
    deadline: 'Usually between January and April',
    coverage: 'Tuition, accommodation, stipend and medical insurance.',
    eligibility: ['Non-Chinese citizen in good health', 'Meet the academic requirements for the chosen level', 'Pre-admission or application to a participating Chinese university'],
  }),
  g({
    name: 'Türkiye Scholarships',
    country: 'Türkiye',
    flag: '🇹🇷',
    site: 'Türkiye Scholarships Portal',
    url: 'https://turkiyeburslari.gov.tr/',
    deadline: 'Usually opens in January and closes in February',
    coverage: 'Tuition, accommodation, monthly stipend, flight ticket and health insurance.',
    eligibility: ['International applicant within the age limit for the level', 'Minimum academic score for the level', 'Not a Turkish citizen'],
  }),
  g({
    name: 'Global Korea Scholarship (GKS)',
    country: 'South Korea',
    flag: '🇰🇷',
    site: 'Study in Korea',
    url: 'https://www.studyinkorea.go.kr/',
    deadline: 'Embassy track usually opens in spring; university track varies',
    coverage: 'Tuition, monthly allowance, airfare, language training and medical insurance.',
    eligibility: ['Citizen of an eligible country (not Korean)', 'Meet age and GPA limits', 'Good health'],
  }),
  g({
    name: 'Stipendium Hungaricum',
    country: 'Hungary',
    flag: '🇭🇺',
    site: 'Stipendium Hungaricum Portal',
    url: 'https://stipendiumhungaricum.hu/',
    deadline: 'Usually closes in January',
    coverage: 'Tuition, monthly stipend, accommodation support and health insurance.',
    eligibility: ['Citizen of a partner country', 'Meet the academic requirements of the chosen program', 'Nomination by your national authority where required'],
  }),
  g({
    name: 'Eiffel Excellence Scholarship',
    country: 'France',
    flag: '🇫🇷',
    site: 'Campus France',
    url: 'https://www.campusfrance.org/en/eiffel-scholarship-program-of-excellence',
    deadline: 'Universities nominate candidates, usually before early January',
    coverage: "Monthly allowance, travel and insurance for a master's or PhD in France.",
    eligibility: ["Nominated by a French higher education institution", "Under the age limit for the level", 'Non-French citizen with a strong record'],
  }),
];
