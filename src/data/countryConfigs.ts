/**
 * Short configs for all countries except Germany and Sweden (those are in countriesData.ts).
 *
 * To add a country: copy one config, change the fields, add it to `countryConfigs` at the bottom
 * and to the display order in allCountries.ts.
 *  - universities: applied to DIRECTLY (use `degrees` to limit which degrees).
 *  - portals:      central application portals (one application for many universities).
 *  - scholarships: listed per degree.
 *  - visa:         text snippets used to generate the Visa Processing guides.
 *
 * NOTE: Sample guidance. Deadlines, fees, amounts and links change often. Always verify on official websites.
 */
import type { ProgramItem } from '../types/study';
import type { CountryCfg } from './buildCountry';

const IELTS = 'IELTS 6.5+ / TOEFL 90+ (or the English test the program accepts)';

const usa: CountryCfg = {
  id: 'usa',
  name: 'USA',
  flag: '🇺🇸',
  deadlines: {
    bachelor: 'Early rounds around 1 Nov, regular round around 1 Jan (varies by university)',
    masters: 'Usually December to January for fall intake (varies by program)',
    phd: 'Usually December to January for fall intake',
  },
  language: 'TOEFL 90-100+ / IELTS 6.5-7.0+ (GRE or GMAT for some programs)',
  universities: [
    { name: 'MIT', profile: 'tech', url: 'https://mitadmissions.org/apply/', gradUrl: 'https://oge.mit.edu/graduate-admissions/', portalName: 'MyMIT / MIT graduate application' },
    { name: 'UC Berkeley', profile: 'tech', url: 'https://admissions.berkeley.edu/', gradUrl: 'https://grad.berkeley.edu/admissions/', portalName: 'UC Application / Berkeley Graduate Application' },
    {
      name: 'Stanford University',
      url: 'https://admission.stanford.edu/',
      gradUrl: 'https://gradadmissions.stanford.edu/',
      degrees: ['masters', 'phd'],
      documents: [
        'Curriculum vitae with links to publications and developed software',
        'Research statement (maximum 2 pages): prior work and the future areas you want to work on',
        'Names of 2 or more SAIL professors you are interested in working with',
        'Preferred start date',
        'Names and contact details of two references (two reference letters due by 10 Jan 2027)',
      ],
      notes: [
        'Stanford AI Lab (SAIL) Postdoctoral Fellows Program is open now. Important: this is a postdoctoral fellowship, not a PhD admission. Applicants must have completed their PhD before the fellowship starts.',
        'Applications are submitted through a Google form (needs a Google account). If you cannot use it, email the materials to sail-fellows-program@stanford.edu. Applications are accepted on a rolling basis, and review begins on 4 Jan 2027.',
      ],
      phdPrograms: [
        {
          id: 'stanford-sail-postdoc',
          name: 'SAIL Postdoctoral Fellows Program (Stanford AI Lab)',
          link: 'https://lnkd.in/gucYZGqf',
          professors: [],
          note: 'Two-year funded postdoctoral position with Stanford AI faculty. Possible start date: 1 Aug 2027 to 1 Jan 2028. Open to the full breadth of AI and machine learning: robotics, statistical machine learning, generative AI, reinforcement learning, computer vision, natural language processing, genomics and healthcare, AI’s societal impact, and AI-connected cognitive science and neuroscience. Postdocs may also teach or co-teach courses at Stanford. For full consideration, apply by 4 Jan 2027 (applications are still accepted after that date). Reference letters are due by 10 Jan 2027. Questions: sail-fellows-program@stanford.edu. You choose 2 or more SAIL professors yourself in the application, so no supervisor list is shown here. The link is the LinkedIn short link from the announcement post.',
        },
      ],
    },
    { name: 'Carnegie Mellon University', profile: 'tech', url: 'https://www.cmu.edu/admission/', degrees: ['masters', 'phd'] },
    { name: 'Georgia Tech', profile: 'tech', url: 'https://admission.gatech.edu/', gradUrl: 'https://grad.gatech.edu/', degrees: ['masters', 'phd'] },
  ],
  portals: [
    {
      id: 'common-app',
      name: 'Common App',
      url: 'https://www.commonapp.org/',
      degrees: ['bachelor'],
      deadline: 'Early rounds around 1 Nov, regular round around 1 Jan',
      fee: 'set by each university (often USD 50-90; fee waivers exist)',
      notes: ['Some universities also need their own supplement essays and test scores.'],
      catalog: [
        { name: 'Stanford University', bachelor: ['Computer Science', 'Economics', 'Biology'] },
        { name: 'Carnegie Mellon University', bachelor: ['Computer Science', 'Information Systems', 'Business Administration'] },
        { name: 'Georgia Tech', bachelor: ['Computer Science', 'Industrial Engineering', 'Mechanical Engineering'] },
        { name: 'Boston University', bachelor: ['Computer Science', 'Economics', 'Communication'] },
      ],
    },
  ],
  scholarships: [
    { name: 'Fulbright Foreign Student Program', url: 'https://foreign.fulbrightonline.org/', site: 'Fulbright Online', deadline: 'Set by the Fulbright commission or embassy in your country', coverage: 'Funding for master’s and PhD study. Amount varies by country.', eligibility: ['Citizen of a participating country', 'Strong academic record and leadership', 'English proficiency'], degrees: ['masters', 'phd'] },
    { name: 'Knight-Hennessy Scholars (Stanford)', url: 'https://knight-hennessy.stanford.edu/', site: 'Knight-Hennessy Scholars', deadline: 'Usually early October', coverage: 'Full funding for graduate study at Stanford, plus leadership program.', eligibility: ['Admission to a Stanford graduate program', 'Independence of thought, purposeful leadership, civic mindset'], degrees: ['masters', 'phd'] },
    { name: 'University Merit and Need-based Aid', url: 'https://educationusa.state.gov/', site: 'EducationUSA', deadline: 'Same as the admission deadline (some need a financial aid form)', coverage: 'Partial to full aid from the university, depending on the policy.', eligibility: ['Strong academic and extracurricular record', 'Meet the university’s financial aid rules for international students'], degrees: ['bachelor'] },
  ],
  visa: {
    permit: 'F-1 student visa',
    authority: 'US embassy or consulate',
    admissionDoc: 'Form I-20',
    finance: 'Show funds listed on your I-20 with bank statements, sponsor documents or a scholarship letter.',
    insurance: 'Many universities require health insurance. Check the university rules and buy the required plan.',
    apply: 'Pay the SEVIS I-901 fee, then complete the DS-160 online visa application and pay the visa fee.',
    biometrics: 'Book a visa interview at the US embassy or consulate. Fingerprints are taken at the visit.',
    after: 'If approved, your passport is returned with the visa. You can usually enter up to 30 days before your program starts.',
    extraDocs: ['Form I-20 (or DS-2019)', 'DS-160 confirmation page', 'SEVIS fee receipt'],
  },
};

const canada: CountryCfg = {
  id: 'canada',
  name: 'Canada',
  flag: '🇨🇦',
  deadlines: {
    bachelor: 'Usually December to February for September intake (varies)',
    masters: 'Usually December to February for September intake (varies by program)',
    phd: 'Usually December to February; or through a professor offer',
  },
  language: IELTS,
  universities: [
    { name: 'University of British Columbia', url: 'https://you.ubc.ca/applying-ubc/', gradUrl: 'https://www.grad.ubc.ca/prospective-students/application-admission' },
    { name: 'McGill University', url: 'https://www.mcgill.ca/applying/', gradUrl: 'https://www.mcgill.ca/gradapplicants/' },
    { name: 'University of Alberta', url: 'https://www.ualberta.ca/admissions/', gradUrl: 'https://www.ualberta.ca/graduate-studies/' },
    { name: 'University of Toronto', url: 'https://www.sgs.utoronto.ca/prospective-students/', degrees: ['masters', 'phd'] },
    { name: 'University of Waterloo', profile: 'tech', url: 'https://uwaterloo.ca/future-graduate-students/', degrees: ['masters', 'phd'] },
  ],
  portals: [
    {
      id: 'ouac',
      name: 'OUAC (Ontario Universities Application Centre)',
      url: 'https://www.ouac.on.ca/',
      degrees: ['bachelor'],
      deadline: 'Typically January for fall (check each university)',
      fee: 'set by OUAC and depends on the number of choices (check current fee)',
      catalog: [
        { name: 'University of Toronto', bachelor: ['Computer Science', 'Engineering Science', 'Commerce'] },
        { name: 'University of Waterloo', bachelor: ['Computer Science', 'Software Engineering', 'Mechatronics Engineering'] },
        { name: 'Western University', bachelor: ['Engineering', 'Medical Sciences', 'Data Science'] },
      ],
    },
  ],
  scholarships: [
    { name: 'Lester B. Pearson International Scholarship', url: 'https://future.utoronto.ca/pearson/about/', site: 'University of Toronto', deadline: 'Nomination by your school, usually in autumn', coverage: 'Tuition, books, incidental fees and residence support for four years.', eligibility: ['International student applying to U of T for a bachelor degree', 'Nominated by your school', 'Exceptional academics and leadership'], degrees: ['bachelor'] },
    { name: 'Ontario Graduate Scholarship (OGS)', url: 'https://osap.gov.on.ca/OSAPPortal/en/A-ZListofAid/PRDR019245.html', site: 'Ontario universities', deadline: 'Set by each Ontario university (often autumn)', coverage: 'Merit funding for graduate study in Ontario.', eligibility: ['Admitted to an Ontario graduate program', 'High academic standing'], degrees: ['masters', 'phd'] },
    { name: 'Vanier Canada Graduate Scholarships', url: 'https://vanier.gc.ca/en/home-accueil.html', site: 'Vanier CGS', deadline: 'Nomination by a Canadian university, usually autumn', coverage: 'CAD 50,000 a year for three years for doctoral study.', eligibility: ['Nominated by a Canadian university', 'Doctoral program', 'Academic excellence, research potential and leadership'], degrees: ['phd'] },
  ],
  visa: {
    permit: 'study permit',
    authority: 'IRCC (Immigration, Refugees and Citizenship Canada)',
    admissionDoc: 'letter of acceptance from a Designated Learning Institution',
    finance: 'Show proof of funds for tuition and living costs (bank statements, GIC where required). Check IRCC for the current amount and whether an attestation letter from the province is needed.',
    insurance: 'Check IRCC and your province for health insurance rules, and arrange coverage for the first months.',
    apply: 'Create an IRCC online account, answer the questions, upload documents and pay the fees.',
    biometrics: 'After IRCC asks, book biometrics at a visa application centre and give fingerprints and photo.',
    after: 'If approved you receive a letter of introduction. Show it at the port of entry to receive your study permit.',
    extraDocs: ['Provincial or territorial attestation letter (if required)', 'Statement of purpose or study plan'],
  },
};

const france: CountryCfg = {
  id: 'france',
  name: 'France',
  flag: '🇫🇷',
  deadlines: {
    bachelor: 'Usually December to March (Campus France procedure) for September intake',
    masters: 'Usually between November and March (varies by university and country procedure)',
    phd: 'Rolling, through the research lab and supervisor',
  },
  language: 'English (IELTS 6.0-6.5) for English programs, or French B2 (DELF/TCF) for French programs',
  universities: [
    { name: 'Université Paris-Saclay', url: 'https://www.universite-paris-saclay.fr/en', portalName: 'Paris-Saclay application platform' },
    { name: 'Sorbonne University', url: 'https://www.sorbonne-universite.fr/en', portalName: 'Sorbonne application platform (eCandidat)' },
    { name: 'Université Grenoble Alpes', url: 'https://www.univ-grenoble-alpes.fr/english/', degrees: ['masters', 'phd'] },
  ],
  portals: [
    {
      id: 'campus-france',
      name: 'Campus France - Études en France',
      url: 'https://www.campusfrance.org/en',
      degrees: ['bachelor', 'masters'],
      deadline: 'Varies by country; usually between December and March',
      fee: 'Campus France fee set by the office in your country (check local office)',
      notes: ['The online procedure is mandatory in many countries. Check if your country is covered.'],
      catalog: [
        { name: 'Sorbonne University', bachelor: ['Computer Science', 'Mathematics', 'Physics'], masters: ['Computer Science', 'Data Science', 'Applied Mathematics'] },
        { name: 'Université Paris-Saclay', bachelor: ['Engineering Sciences', 'Biology'], masters: ['Artificial Intelligence', 'Computer Science', 'Cybersecurity'] },
        { name: 'Université Grenoble Alpes', bachelor: ['Computer Science', 'Physics'], masters: ['Informatics', 'Data Science', 'Microelectronics'] },
      ],
    },
  ],
  scholarships: [
    { name: 'Eiffel Excellence Scholarship', url: 'https://www.campusfrance.org/en/eiffel-scholarship-program-of-excellence', site: 'Campus France', deadline: 'Universities nominate candidates, usually before early January', coverage: 'Monthly allowance, travel and insurance for master’s or PhD study.', eligibility: ['Nominated by a French institution', 'Under the age limit for the level', 'Non-French citizen with a strong record'], degrees: ['masters', 'phd'] },
    { name: 'French Government Scholarship (BGF)', url: 'https://www.campusfrance.org/en/scholarships-for-international-students', site: 'French embassy / Campus France', deadline: 'Set by the French embassy in your country', coverage: 'Varies by program: monthly allowance and sometimes travel and insurance.', eligibility: ['Citizen of an eligible country', 'Admission or application to a French institution', 'Strong academic record'], degrees: ['bachelor', 'masters', 'phd'] },
  ],
  visa: {
    permit: 'long-stay student visa (VLS-TS)',
    authority: 'French embassy or consulate (France-Visas)',
    admissionDoc: 'admission or pre-enrolment letter',
    finance: 'Show proof of monthly resources set by the French authorities (check the current amount) with bank statements or an award letter.',
    insurance: 'Arrange health insurance for the first period. Students register for public insurance after arrival.',
    apply: 'Apply on the France-Visas website, print the form and pay the visa fee. Complete the Campus France interview first if your country requires it.',
    biometrics: 'Book an appointment at the visa application centre or consulate to submit documents and give fingerprints.',
    after: 'After arrival, validate your visa online with the immigration office (OFII) within the required time.',
    extraDocs: ['Campus France validation (if required in your country)', 'Proof of accommodation'],
  },
};

const spain: CountryCfg = {
  id: 'spain',
  name: 'Spain',
  flag: '🇪🇸',
  deadlines: {
    bachelor: 'Usually spring and early summer, after UNEDasiss accreditation',
    masters: 'Usually January to June (several rounds; varies by university)',
    phd: 'Rolling, through the research group and doctoral school',
  },
  language: 'Spanish B2 (DELE/SIELE) for Spanish programs, or IELTS 6.0-6.5 for English programs',
  universities: [
    { name: 'Universitat de Barcelona', url: 'https://web.ub.edu/en/web/estudis/', degrees: ['masters', 'phd'] },
    { name: 'Universidad Autónoma de Madrid', url: 'https://www.uam.es/uam/en', degrees: ['masters', 'phd'] },
    { name: 'Universitat Pompeu Fabra', url: 'https://www.upf.edu/web/admissions', degrees: ['masters', 'phd'] },
    { name: 'Universitat Politècnica de València', profile: 'tech', url: 'https://www.upv.es/index-en.html', degrees: ['masters', 'phd'] },
  ],
  portals: [
    {
      id: 'unedasiss',
      name: 'UNEDasiss (access accreditation)',
      url: 'https://www.uned.es/',
      degrees: ['bachelor'],
      deadline: 'Usually between February and June',
      fee: 'accreditation fee set by UNED (check current fee)',
      notes: ['After accreditation you apply to each university in its own pre-enrolment system.'],
      catalog: [
        { name: 'Universitat de Barcelona', bachelor: ['Computer Engineering', 'Economics', 'Biomedical Sciences'] },
        { name: 'Universidad Autónoma de Madrid', bachelor: ['Mathematics', 'Biology', 'Business Administration'] },
        { name: 'Universitat Politècnica de València', bachelor: ['Computer Engineering', 'Industrial Engineering', 'Architecture'] },
      ],
    },
  ],
  scholarships: [
    { name: 'Fundación Carolina Scholarships', url: 'https://www.fundacioncarolina.es/en/', site: 'Fundación Carolina', deadline: 'Usually between January and March', coverage: 'Tuition support, monthly allowance, airfare and insurance for selected programs.', eligibility: ['Citizen of an eligible Ibero-American country', 'University degree, strong record'], degrees: ['masters', 'phd'] },
    { name: 'MAEC-AECID Scholarships', url: 'https://www.aecid.es/', site: 'AECID', deadline: 'Usually opens in spring', coverage: 'Varies by call: allowance, tuition support and insurance.', eligibility: ['Citizen of an eligible country', 'Admission to a Spanish program', 'Strong academic record'], degrees: ['masters', 'phd'] },
    { name: 'Erasmus+ Mobility Grants', url: 'https://erasmus-plus.ec.europa.eu/', site: 'Home university international office', deadline: 'Set by your home university', coverage: 'Monthly grant for an exchange period in Spain.', eligibility: ['Enrolled at a partner university', 'Nominated by the home university'], degrees: ['bachelor'] },
  ],
  visa: {
    permit: 'national student visa',
    authority: 'Spanish embassy or consulate',
    admissionDoc: 'admission letter',
    finance: 'Show proof of funds based on the Spanish indicator (check the current amount) with bank statements or a scholarship letter.',
    insurance: 'Buy Spanish or accepted health insurance with full coverage and no co-payment.',
    apply: 'Apply at the Spanish consulate in your country with the national visa form and fee.',
    biometrics: 'Attend the appointment to submit documents and give fingerprints. A criminal background check and medical certificate are usually required.',
    after: 'After arrival, apply for the foreigner identity card (TIE) within the required time (usually 30 days).',
    extraDocs: ['Apostilled criminal background certificate', 'Medical certificate'],
  },
};

const italy: CountryCfg = {
  id: 'italy',
  name: 'Italy',
  flag: '🇮🇹',
  deadlines: {
    bachelor: 'Usually January to April for the next autumn intake (varies)',
    masters: 'Usually between December and April (varies by university)',
    phd: 'Per advertised call, often between May and July',
  },
  language: 'IELTS 6.0-6.5 for English programs, or Italian B2 for Italian programs',
  universities: [
    {
      name: 'Bocconi University',
      url: 'https://www.unibocconi.it/en/programs/phd/admissions',
      portalName: 'Bocconi PhD School online application',
      degrees: ['phd'],
      deadlines: { phd: 'Opens 3 Nov 2026, closes 8 Feb 2027 at 23:59 CET (for 2027-28)' },
      eligibility: ['Strong scientific and mathematical background and graduate training in Computer Science, Mathematics, Physics, Engineering, Statistics, Data Science or related fields'],
      documents: ['Curriculum Vitae (mandatory)', 'Academic records (mandatory)', 'Statement of purpose (mandatory)'],
      notes: [
        'Program: PhD in Computing Sciences and Artificial Intelligence (CS-AI), four years, full-time, taught in English, Department of Computing Sciences. Program page: https://www.unibocconi.it/en/programs/phd/phd-computing-sciences-and-artificial-intelligence',
        'Program Director: Giulio Malavolta. Program Officer: Angela Baldassarre.',
        'Doctoral fellowships are available, funded by the Tech Europe Foundation (TEF). The official call lists 6 fellowships plus 2 project-based fellowships.',
        'Chiara Plizzari (Assistant Professor, Computer Vision and Video Understanding) says in a LinkedIn post that she welcomes candidates interested in a wide range of areas, including Machine Learning and Computer Science, and is happy to hear from motivated students. Her post gives the same deadline: 8 February 2027 at 11:59 p.m. CET.',
        'Results are announced no later than 15 March 2027. Questions: phdadmission@unibocconi.it',
      ],
      phdPrograms: [
        {
          id: 'bocconi-cs-ai',
          name: 'PhD in Computing Sciences and Artificial Intelligence',
          note: 'Faculty of the Department of Computing Sciences who teach in the program, including PhD supervisors. Emails and research interests are shown only where they are public (Chiara Plizzari so far), so check each professor’s Bocconi page before contacting anyone. Research areas of the program: theoretical computer science, algorithms, computational complexity, cryptography, optimization, and the foundations and applications of machine learning (including natural language processing and computer vision), connected to computational neuroscience, biology and the physics of complex systems.',
          professors: [{ id: 'bocconi-malavolta', name: 'Giulio Malavolta (PhD Program Director)', researchInterests: [] }, { id: 'bocconi-plizzari', name: 'Chiara Plizzari (Assistant Professor)', email: 'chiara.plizzari@unibocconi.it', researchInterests: ['Computer Vision', 'Video Understanding', 'Multi-Modal Learning', 'Egocentric Vision', 'Vision and Language', 'Domain Adaptation and Generalization', '4D Scene Understanding'] }, { id: 'bocconi-celli', name: 'Andrea Celli', researchInterests: [] }, { id: 'bocconi-sanita', name: 'Laura Sanità', researchInterests: [] }, { id: 'bocconi-lucibello', name: 'Carlo Lucibello', researchInterests: [] }, { id: 'bocconi-baldassi', name: 'Carlo Baldassi', researchInterests: [] }, { id: 'bocconi-blasiok', name: 'Jaroslaw Blasiok', researchInterests: [] }, { id: 'bocconi-mezard', name: 'Marc Mezard', researchInterests: [] }, { id: 'bocconi-brunel', name: 'Nicolas Brunel', researchInterests: [] }, { id: 'bocconi-polak', name: 'Adam Teodor Polak', researchInterests: [] }],
        },
      ],
    },
    { name: 'Politecnico di Milano', profile: 'tech', url: 'https://www.polimi.it/en/', portalName: 'Politecnico di Milano application portal' },
    { name: 'University of Bologna', url: 'https://www.unibo.it/en', portalName: 'Studenti Online', urls: { masters: 'https://www.unibo.it/en/study/enrolment-fees-and-other-procedures/degree-programmes' }, deadlines: { masters: 'Opens 28 Nov 2026' } },
    { name: 'Sapienza University of Rome', url: 'https://www.uniroma1.it/en', portalName: 'Infostud' },
    { name: 'Politecnico di Torino', profile: 'tech', url: 'https://www.polito.it/en', portalName: 'Politecnico di Torino application portal' },
    { name: 'University of Milano-Bicocca', url: 'https://apply.unimib.it/', degrees: ['masters'], deadlines: { masters: 'Opened 21 Oct, deadline 22 Dec 2026' } },
    { name: 'University of Pavia', url: 'https://apply.unipv.eu/', degrees: ['masters'], deadlines: { masters: '12–18 Nov 2026' } },
    { name: 'University of Siena', url: 'https://apply.unisi.it/', degrees: ['masters'], deadlines: { masters: 'Programs opened 6 Nov, deadline pending (check the portal)' } },
    { name: 'University of Camerino', url: 'https://www.unicam.it/international-student/study-at-unicam/admissions', degrees: ['masters'], deadlines: { masters: 'Opens mid-November, deadline coming soon (check the page)' } },
    { name: 'University of Genoa', url: 'https://unige.it/en/international-enrolment', degrees: ['masters'], deadlines: { masters: 'Opens 26 Nov' } },
    { name: 'University of Bergamo', url: 'https://apply.unibg.it/', degrees: ['masters'], deadlines: { masters: '26 Nov 2026 – 15 Jan 2027' } },
    { name: 'University of Turin', url: 'https://apply.unito.it/', degrees: ['masters'], deadlines: { masters: 'Opens 26 Nov' } },
  ],
  portals: [
    {
      id: 'universitaly',
      name: 'Universitaly (pre-enrolment)',
      url: 'https://www.universitaly.it/',
      degrees: ['bachelor', 'masters'],
      deadline: 'Usually between January and April (varies by university)',
      notes: ['Required for visa applicants. Many universities also need an application on their own system.'],
      catalog: [
        { name: 'Politecnico di Milano', bachelor: ['Engineering Sciences', 'Architecture'], masters: ['Computer Science and Engineering', 'Data Science', 'Mechanical Engineering'] },
        { name: 'University of Bologna', bachelor: ['Economics', 'Computer Science'], masters: ['Artificial Intelligence', 'Computer Science', 'Economics'] },
        { name: 'Sapienza University of Rome', bachelor: ['Computer Science', 'Medicine'], masters: ['Data Science', 'Cybersecurity', 'Engineering in Computer Science'] },
        { name: 'Politecnico di Torino', bachelor: ['Engineering Sciences'], masters: ['Computer Engineering', 'Automotive Engineering', 'Data Science and Engineering'] },
      ],
    },
  ],
  scholarships: [
    { name: 'Italian Government (MAECI) Scholarships', url: 'https://studyinitaly.esteri.it/en/call-for-procedure', site: 'Study in Italy (MAECI)', deadline: 'Usually opens in spring or summer', coverage: 'Monthly allowance, health insurance and tuition waiver.', eligibility: ['Citizen of an eligible country', 'Qualifying degree for the level', 'Apply through the official call'], degrees: ['masters', 'phd'] },
    { name: 'Regional DSU Scholarship', url: 'https://www.universitaly.it/', site: 'Regional right-to-study agency', deadline: 'Usually between July and September', coverage: 'Tuition exemption, meal and accommodation support (income and merit based).', eligibility: ['Enrolled or applying to an Italian university', 'Meet income and merit rules of the region'], degrees: ['bachelor', 'masters', 'phd'] },
  ],
  visa: {
    permit: 'national (type D) student visa',
    authority: 'Italian embassy or consulate',
    admissionDoc: 'pre-enrolment confirmation or admission letter',
    finance: 'Show proof of annual funds set by the Italian authorities (check the current amount).',
    insurance: 'Arrange health insurance valid in Italy for the first period.',
    apply: 'Pre-enrol on Universitaly, then apply for the visa at the Italian consulate or its partner centre.',
    biometrics: 'Attend the visa appointment to submit documents and give fingerprints.',
    after: 'After arrival, apply for the residence permit (permesso di soggiorno) within the short deadline given (usually 8 days) and get your tax code.',
    extraDocs: ['Universitaly pre-enrolment confirmation', 'Proof of accommodation'],
  },
};

const portugal: CountryCfg = {
  id: 'portugal',
  name: 'Portugal',
  flag: '🇵🇹',
  deadlines: {
    bachelor: 'International student call, usually between spring and July (varies)',
    masters: 'Usually in several phases between February and July',
    phd: 'Rolling, through the research center and supervisor',
  },
  language: 'IELTS 6.0-6.5 for English programs, or Portuguese B2 for Portuguese programs',
  universities: [
    { name: 'University of Lisbon', url: 'https://www.ulisboa.pt/en' },
    { name: 'University of Porto', url: 'https://www.up.pt/portal/en/' },
    { name: 'University of Coimbra', url: 'https://www.uc.pt/en' },
    { name: 'NOVA University Lisbon', url: 'https://www.unl.pt/en' },
  ],
  scholarships: [
    { name: 'Erasmus+ Mobility Grants', url: 'https://erasmus-plus.ec.europa.eu/', site: 'Home university international office', deadline: 'Set by your home university', coverage: 'Monthly grant for an exchange period in Portugal.', eligibility: ['Enrolled at a partner university', 'Nominated by the home university'], degrees: ['bachelor'] },
    { name: 'Erasmus Mundus Joint Masters', url: 'https://erasmus-plus.ec.europa.eu/opportunities/opportunities-for-individuals/students/erasmus-mundus-joint-masters', site: 'Each program website', deadline: 'Set by each program (commonly October to January)', coverage: 'Tuition, travel and living allowance for a joint master’s.', eligibility: ["Bachelor's degree with a strong record", 'Meet the program’s entry requirements'], degrees: ['masters'] },
    { name: 'FCT Doctoral Scholarships', url: 'https://www.fct.pt/en/', site: 'FCT (Fundação para a Ciência e a Tecnologia)', deadline: 'Per annual call', coverage: 'Monthly stipend and tuition support for doctoral research.', eligibility: ["Master's degree", 'Supervisor and host institution in Portugal'], degrees: ['phd'] },
  ],
  visa: {
    permit: 'student visa',
    authority: 'Portuguese embassy or consulate',
    admissionDoc: 'acceptance letter',
    finance: 'Show proof of funds linked to the Portuguese minimum wage (check the current amount) with bank statements or a scholarship letter.',
    insurance: 'Buy travel or health insurance covering the first period.',
    apply: 'Submit the visa application at the embassy or its partner centre, including proof of accommodation and a criminal record certificate.',
    biometrics: 'Attend the appointment to submit documents and give biometrics.',
    after: 'After arrival, apply for or renew your residence permit with the Portuguese immigration agency before the visa expires.',
    extraDocs: ['Proof of accommodation', 'Criminal record certificate'],
  },
};

const switzerland: CountryCfg = {
  id: 'switzerland',
  name: 'Switzerland',
  flag: '🇨🇭',
  deadlines: {
    bachelor: 'Usually between February and April (earlier for non-Swiss qualifications at some universities)',
    masters: 'Usually between December and April (varies by university)',
    phd: 'Per advertised position or through the professor',
  },
  language: 'English (IELTS 6.5-7.0 / TOEFL 90+) or German/French as required by the program',
  universities: [
    { name: 'ETH Zurich', profile: 'tech', url: 'https://ethz.ch/en/studies.html', portalName: 'ETH Zurich application portal' },
    { name: 'EPFL', profile: 'tech', url: 'https://www.epfl.ch/education/admission/', portalName: 'EPFL application portal' },
    { name: 'University of Zurich', url: 'https://www.uzh.ch/en/studies/application.html', portalName: 'UZH application portal' },
    { name: 'University of Geneva', url: 'https://www.unige.ch/en', portalName: 'UNIGE application portal' },
  ],
  scholarships: [
    { name: 'ETH Excellence Scholarship and Opportunity Programme (ESOP)', url: 'https://ethz.ch/en/studies/financial/scholarships/esop.html', site: 'ETH Zurich', deadline: 'Usually in December for the next autumn', coverage: 'Living costs and tuition support for master’s students at ETH.', eligibility: ['Applied to a master’s program at ETH Zurich', 'Outstanding academic results'], degrees: ['masters'] },
    { name: 'EPFL Excellence Fellowships', url: 'https://www.epfl.ch/education/studies/en/financial-aid/', site: 'EPFL', deadline: 'Usually in December', coverage: 'Monthly support for master’s students at EPFL.', eligibility: ['Applied to a master’s program at EPFL', 'Outstanding academic results'], degrees: ['masters'] },
    { name: 'Swiss Government Excellence Scholarships', url: 'https://www.sbfi.admin.ch/sbfi/en/home/education/scholarships-and-grants/swiss-government-excellence-scholarships.html', site: 'Swiss Government (via your country’s embassy)', deadline: 'Set by the Swiss representation in your country (often autumn)', coverage: 'Monthly allowance, tuition exemption and insurance for research or doctoral study.', eligibility: ['Citizen of an eligible country', "Master's degree and a research plan", 'Host professor in Switzerland'], degrees: ['phd'] },
  ],
  visa: {
    permit: 'national (type D) student visa',
    authority: 'Swiss embassy or consulate',
    admissionDoc: 'admission letter',
    finance: 'Show proof of funds for the stay (the Swiss authorities and universities state the current amount) with bank statements or a scholarship letter.',
    insurance: 'Arrange health insurance valid in Switzerland, as required by the canton.',
    apply: 'Apply at the Swiss representation in your country with the visa form, study plan and proof of finances.',
    biometrics: 'Attend the appointment to submit documents and give fingerprints.',
    after: 'After arrival, register with the municipality within the deadline (usually 14 days) to receive your residence permit.',
    extraDocs: ['Study plan and CV', 'Proof of accommodation'],
  },
};

const finland: CountryCfg = {
  id: 'finland',
  name: 'Finland',
  flag: '🇫🇮',
  deadlines: {
    bachelor: 'Joint application in January for autumn intake (check each program)',
    masters: 'Joint application in January for autumn intake (check each program)',
    phd: 'Per advertised position or through the professor',
  },
  language: 'IELTS 6.5+ / TOEFL 92+ for English-taught programs',
  universities: [
    { name: 'Aalto University', url: 'https://www.aalto.fi/en', degrees: ['phd'] },
    { name: 'University of Helsinki', url: 'https://www.helsinki.fi/en', degrees: ['phd'] },
    { name: 'Tampere University', url: 'https://www.tuni.fi/en', degrees: ['phd'] },
    { name: 'University of Oulu', url: 'https://www.oulu.fi/en', degrees: ['phd'] },
  ],
  portals: [
    {
      id: 'studyinfo',
      name: 'Studyinfo.fi (Joint Application)',
      url: 'https://opintopolku.fi/konfo/en/',
      degrees: ['bachelor', 'masters'],
      deadline: 'Usually in January for autumn intake',
      fee: 'application fee for non-EU/EEA applicants is usually around EUR 100 (check current fee)',
      notes: ['One application can include several programs. Documents are often sent to the university separately after the application.'],
      catalog: [
        { name: 'Aalto University', bachelor: ['Science and Technology', 'Business'], masters: ['Computer, Communication and Information Sciences', 'Data Science', 'Mechanical Engineering'] },
        { name: 'University of Helsinki', bachelor: ['Computer Science', 'Biosciences'], masters: ['Data Science', 'Computer Science', 'Environmental Change'] },
        { name: 'Tampere University', bachelor: ['Industrial Engineering and Management'], masters: ['Computing Sciences', 'Software Development', 'Biomedical Engineering'] },
        { name: 'University of Oulu', bachelor: ['Process Engineering'], masters: ['Computer Science and Engineering', 'Biochemistry', 'Environmental Engineering'] },
      ],
    },
  ],
  scholarships: [
    { name: 'Aalto University Scholarship', url: 'https://www.aalto.fi/en/studies/scholarships', site: 'Aalto University', deadline: 'Same as the admission deadline', coverage: 'Tuition fee waiver, partial or full, for non-EU/EEA students.', eligibility: ['Apply to an Aalto program', 'Strong academic merit'], degrees: ['bachelor', 'masters'] },
    { name: 'University of Helsinki Scholarship', url: 'https://www.helsinki.fi/en/admissions-and-education/tuition-fees-and-scholarships', site: 'University of Helsinki', deadline: 'Same as the admission deadline', coverage: 'Tuition fee waiver, partial or full, for non-EU/EEA students.', eligibility: ['Apply to a Helsinki program', 'Strong academic merit'], degrees: ['bachelor', 'masters'] },
  ],
  visa: {
    permit: 'residence permit for studies',
    authority: 'Finnish Immigration Service (Migri)',
    admissionDoc: 'admission letter',
    finance: 'Show that you have the monthly funds required by Migri (check the current amount) with bank statements or a scholarship letter.',
    insurance: 'Arrange health insurance if required for your permit period.',
    apply: 'Apply online on Enter Finland with your documents and pay the fee.',
    biometrics: 'Visit the Finnish mission to verify identity and give fingerprints after submitting the application.',
    after: 'After approval you receive the residence permit card in Finland or at the mission. Register your residence and get your personal identity code.',
    extraDocs: ['Enter Finland application receipt', 'Proof of funds for the permit period'],
  },
};

const norway: CountryCfg = {
  id: 'norway',
  name: 'Norway',
  flag: '🇳🇴',
  deadlines: {
    bachelor: 'Usually 1 December for non-Nordic applicants (autumn intake)',
    masters: 'Usually between 1 December and 1 March (varies by university)',
    phd: 'Per advertised position',
  },
  language: 'IELTS 6.5+ / TOEFL 90+ for English programs',
  universities: [
    { name: 'University of Oslo', url: 'https://www.uio.no/english/', degrees: ['phd'] },
    { name: 'NTNU', profile: 'tech', url: 'https://www.ntnu.edu/', degrees: ['phd'] },
    { name: 'University of Bergen', url: 'https://www.uib.no/en', degrees: ['phd'] },
  ],
  portals: [
    {
      id: 'soknadsweb',
      name: 'Søknadsweb',
      url: 'https://www.soknadsweb.no/',
      degrees: ['bachelor', 'masters'],
      deadline: 'Usually 1 December for non-Nordic applicants (check each program)',
      fee: 'usually no application fee (check each university)',
      catalog: [
        { name: 'University of Oslo', bachelor: ['Informatics', 'Economics'], masters: ['Informatics: Digital Economics and Data Analysis', 'Computational Science', 'Energy and Environment'] },
        { name: 'NTNU', bachelor: ['Engineering'], masters: ['Computer Science', 'Industrial Economics', 'Renewable Energy'] },
        { name: 'University of Bergen', bachelor: ['Informatics'], masters: ['Data Science', 'Marine Biology', 'Climate Science'] },
      ],
    },
  ],
  scholarships: [
    { name: 'Norwegian Quota Scheme', url: 'https://www.studyinnorway.no/', site: 'Study in Norway / Norwegian universities', deadline: 'Same as the admission deadline', coverage: 'Support for students from eligible developing countries (conditions apply).', eligibility: ['Citizen of an eligible country', 'Admission to a participating program', 'Commit to return home after study'], degrees: ['bachelor', 'masters'] },
  ],
  visa: {
    permit: 'student residence permit',
    authority: 'UDI (Norwegian Directorate of Immigration)',
    admissionDoc: 'admission letter',
    finance: 'Show funds for the study year using the amount set by Norwegian authorities (check current amount).',
    insurance: 'Check the insurance rules for your permit period and arrange coverage.',
    apply: 'Apply online on the UDI portal, upload documents and pay the fee.',
    biometrics: 'Book an appointment at the Norwegian mission or application centre to submit documents and give biometrics.',
    after: 'After approval, travel to Norway. Register with the police and the tax office and collect your residence card.',
    extraDocs: ['Proof of accommodation', 'Study plan'],
  },
};

const uk: CountryCfg = {
  id: 'uk',
  name: 'United Kingdom',
  flag: '🇬🇧',
  deadlines: {
    bachelor: 'UCAS main deadline is usually 31 January (15 October for Oxford, Cambridge and medicine)',
    masters: 'Rolling, often between October and July (earlier for competitive programs)',
    phd: 'Per advertised position or rolling, with funding deadlines around December to January',
  },
  language: 'IELTS 6.5+ (Academic) or equivalent. Some programs need higher scores.',
  universities: [
    { name: 'University of Oxford', url: 'https://www.ox.ac.uk/admissions', gradUrl: 'https://www.ox.ac.uk/admissions/graduate', degrees: ['masters', 'phd'] },
    { name: 'University of Cambridge', url: 'https://www.undergraduate.study.cam.ac.uk/', gradUrl: 'https://www.postgraduate.study.cam.ac.uk/', degrees: ['masters', 'phd'] },
    { name: 'Imperial College London', profile: 'tech', url: 'https://www.imperial.ac.uk/study/apply/', degrees: ['masters', 'phd'] },
    { name: 'University College London', url: 'https://www.ucl.ac.uk/prospective-students/graduate/apply', degrees: ['masters', 'phd'] },
    { name: 'University of Edinburgh', url: 'https://www.ed.ac.uk/studying/postgraduate/applying', degrees: ['masters', 'phd'] },
  ],
  portals: [
    {
      id: 'ucas',
      name: 'UCAS',
      url: 'https://www.ucas.com/',
      degrees: ['bachelor'],
      deadline: 'Usually 31 January (15 October for Oxford, Cambridge and medicine)',
      fee: 'a single UCAS fee covers up to five choices (check the current amount)',
      notes: ['Includes a personal statement and an academic reference.'],
      catalog: [
        { name: 'University of Oxford', bachelor: ['Computer Science', 'Economics and Management', 'Engineering Science'] },
        { name: 'University of Cambridge', bachelor: ['Computer Science', 'Natural Sciences', 'Engineering'] },
        { name: 'Imperial College London', bachelor: ['Computing', 'Mechanical Engineering', 'Mathematics'] },
        { name: 'University College London', bachelor: ['Computer Science', 'Economics', 'Architecture'] },
        { name: 'University of Edinburgh', bachelor: ['Informatics', 'Business', 'Physics'] },
      ],
    },
  ],
  scholarships: [
    { name: 'Chevening Scholarship', url: 'https://www.chevening.org/scholarships/', site: 'Chevening Website', deadline: 'Usually closes in early October', coverage: 'Tuition, stipend, travel and visa costs for a one-year master’s.', eligibility: ['Citizen of a Chevening-eligible country', 'At least two years of work experience', 'Apply to three eligible UK programs'], degrees: ['masters'] },
    { name: 'Commonwealth Scholarships', url: 'https://cscuk.fcdo.gov.uk/scholarships/', site: 'Commonwealth Scholarship Commission', deadline: 'Usually closes between October and December', coverage: 'Tuition, stipend and airfare.', eligibility: ['Citizen of an eligible Commonwealth country', 'Strong academic record', 'Unable to afford UK study without support'], degrees: ['masters', 'phd'] },
    { name: 'Gates Cambridge Scholarship', url: 'https://www.gatescambridge.org/', site: 'Gates Cambridge Website', deadline: 'Usually between October and December', coverage: 'Full cost of study at Cambridge.', eligibility: ['Citizen of a country outside the UK', 'Apply to a full-time postgraduate program at Cambridge', 'Outstanding academic record'], degrees: ['masters', 'phd'] },
    { name: 'University International Merit Scholarships', url: 'https://study-uk.britishcouncil.org/scholarships', site: 'British Council / each university', deadline: 'Usually the same as the admission deadline', coverage: 'Partial tuition discounts from individual universities.', eligibility: ['Offer holder, international fee status', 'Strong academic record'], degrees: ['bachelor'] },
  ],
  visa: {
    permit: 'Student visa',
    authority: 'UK Visas and Immigration (UKVI)',
    admissionDoc: 'Confirmation of Acceptance for Studies (CAS)',
    finance: 'Show funds for tuition and monthly living costs held for the required period (check the current amount).',
    insurance: 'Pay the Immigration Health Surcharge as part of the application. It gives access to the NHS.',
    apply: 'Apply online on GOV.UK with your CAS number and pay the visa fee. Some subjects need an ATAS certificate.',
    biometrics: 'Enrol your biometrics at a visa application centre or with the UKVI app, as instructed.',
    after: 'After approval, use your eVisa to travel. A tuberculosis test certificate may be needed in some countries.',
    extraDocs: ['CAS statement', 'ATAS certificate (for some subjects)', 'Tuberculosis test certificate (if required)'],
  },
};

const austria: CountryCfg = {
  id: 'austria',
  name: 'Austria',
  flag: '🇦🇹',
  deadlines: {
    bachelor: 'Usually 1 July to 5 September (non-EU applicants often earlier, check each university)',
    masters: 'Usually between spring and early September (varies by university)',
    phd: 'Per advertised position or through the supervisor',
  },
  language: 'German B2 for German programs or IELTS 6.0-6.5 for English programs',
  universities: [
    { name: 'TU Wien', profile: 'tech', url: 'https://www.tuwien.at/en/studies/admission' },
    { name: 'University of Vienna', url: 'https://studieren.univie.ac.at/en/' },
    { name: 'TU Graz', profile: 'tech', url: 'https://www.tugraz.at/en/studying-and-teaching/' },
    { name: 'University of Innsbruck', url: 'https://www.uibk.ac.at/en/' },
  ],
  scholarships: [
    { name: 'OeAD Ernst Mach Grant', url: 'https://grants.at/en/', site: 'OeAD Scholarship Database', deadline: 'Usually between spring and summer', coverage: 'Monthly allowance and support for study or research in Austria.', eligibility: ['Citizen of an eligible country', 'Enrolled or admitted at an Austrian institution', 'Strong academic record'], degrees: ['masters', 'phd'] },
  ],
  visa: {
    permit: 'residence permit for students',
    authority: 'Austrian embassy or consulate',
    admissionDoc: 'admission letter',
    finance: 'Show monthly funds at the level set by Austrian authorities (check current amount).',
    insurance: 'Arrange health insurance valid in Austria.',
    apply: 'Submit the residence permit application at the Austrian embassy in your country.',
    biometrics: 'Attend the appointment to submit documents and give fingerprints.',
    after: 'After approval, collect your permit in Austria and register your address within the deadline.',
    extraDocs: ['Proof of accommodation', 'Criminal record certificate (if required)'],
  },
};

const LINKEDIN = 'a LinkedIn shortlist of Danish PhD positions (Dec 2026)';

/** One open, funded PhD position. Sources: EveryPhD list (Machine Learning in Denmark, updated 6 Dec 2026) and a LinkedIn shortlist of Danish PhD positions. */
const dkPosition = (
  id: string,
  title: string,
  description: string,
  location: string,
  deadline: string,
  topics: string[],
  o: { funding?: string; link?: string; source?: string } = {},
): ProgramItem => ({
  id,
  name: title,
  professors: [],
  ...(o.link ? { link: o.link } : {}),
  note: `${description} Location: ${location}. ${o.funding ?? 'Fully funded, 3 years'}. Application deadline: ${deadline}.${topics.length ? ` Topics: ${topics.join(', ')}.` : ''} No supervisor names are listed for this position, so check the university’s job page for the contact person, the exact application link and the requirements. Source: ${o.source ?? 'EveryPhD list updated 6 Dec 2026'}.`,
});

const denmark: CountryCfg = {
  id: 'denmark',
  name: 'Denmark',
  flag: '🇩🇰',
  deadlines: {
    bachelor: 'Usually 15 March (non-EU: 1 February at some universities)',
    masters: 'Usually 1 March for non-EU applicants (varies by university)',
    phd: 'Per advertised position',
  },
  language: 'IELTS 6.5+ / TOEFL 83+ for English programs',
  universities: [
    {
      name: 'University of Copenhagen',
      url: 'https://www.ku.dk/english/',
      degrees: ['masters', 'phd'],
      deadlines: { phd: '31 Jan 2027 (open position)' },
      notes: ['Open position: AI-driven knowledge graphs and network models of plant stress responses, deadline 31 Jan 2027.'],
      phdPrograms: [
        dkPosition('ku-plant-knowledge-graphs', 'PhD fellowship in AI-driven knowledge graphs and network models of plant stress responses', 'The Department of Plant and Environmental Sciences invites applicants for a PhD fellowship in computational plant biology. The project focuses on fine-tuning large language models to extract knowledge from plant literature, building provenance-aware knowledge graphs, and predicting gene function and stress regulatory networks.', 'Copenhagen', '31 Jan 2027', ['Artificial Intelligence', 'Plant Science', 'Machine Learning', 'Life Sciences', 'Natural Language Processing', 'Knowledge Graphs', 'Large Language Models', 'Plant stress responses', 'Gene function prediction', 'Network models']),
      ],
    },
    {
      name: 'Technical University of Denmark (DTU)',
      profile: 'tech',
      url: 'https://www.dtu.dk/english/education',
      degrees: ['masters', 'phd'],
      deadlines: { phd: 'Varies by position (20 Dec 2026 to 18 Jan 2027)' },
      notes: ['Open position: Data Science for Healthy and Sustainable Microbial Foods and Food Systems, deadline 20 Dec 2026.', 'Open position: AI Supported Modelling of Product Architecture and Configurator for Logistics Services, deadline 16 Jan 2027.', 'Open position: Billion-atom simulations on supercomputers, deadline 17 Jan 2027.', 'Open positions: Quantum science and technology fellowships (4 positions), deadline 18 Jan 2027.'],
      phdPrograms: [
        dkPosition('dtu-microbial-foods', 'PhD scholarship in Data Science for Healthy and Sustainable Microbial Foods and Food Systems', 'This PhD project focuses on creating a FAIR-compliant foundational database that integrates environmental impact data and nutritional metrics for over 500 foods, including novel microbial alternatives. The student will harmonize food records, develop machine learning applications for dataset extension, and build modeling frameworks to estimate environmental and health impacts. The work is part of the BRIGHT research… (the source text is cut off here).', 'Kgs. Lyngby', '20 Dec 2026', ['Artificial Intelligence', 'Renewable Energy', 'Environmental Engineering', 'Machine Learning', 'Energy Systems', 'Data Science', 'Life Cycle Assessment', 'Microbial foods', 'Sustainable food systems'], { funding: 'Fully funded, 3 years (full-time post under the Danish academics’ agreement). Start: 1 March 2027, or by agreement', link: 'https://lnkd.in/deNuUXdd', source: 'EveryPhD list updated 6 Dec 2026 and a LinkedIn shortlist' }),
        dkPosition('dtu-logistics-configurator', 'PhD in AI Supported Modelling of Product Architecture and Configurator for Logistics Services', 'This PhD project investigates how artificial intelligence, particularly large language models and retrieval-augmented generation, can support the modeling of service architectures and configurators for global logistics services. The student will combine conceptual research, industrial case studies, and design science research in collaboration with industrial partners such as DSV and Aalto University.', 'Kgs. Lyngby', '16 Jan 2027', ['Artificial Intelligence', 'Manufacturing', 'Information Systems', 'Machine Learning', 'Engineering', 'Natural Language Processing', 'Product architecture', 'Configurators', 'Logistics services', 'Large Language Models']),
        dkPosition('dtu-billion-atom', 'Billion-atom simulations on supercomputers', 'Run massively parallel simulations of metals and write data analysis methods for how defects organise.', 'not listed in the source', '17 Jan 2027', [], { funding: 'Salaried PhD position at DTU', link: 'https://lnkd.in/dhwzHs4x', source: LINKEDIN }),
        dkPosition('dtu-quantum-fellowships', 'Quantum science and technology fellowships (4 positions)', 'Design your own quantum research project across DTU and the University of Copenhagen.', 'DTU and University of Copenhagen', '18 Jan 2027', [], { funding: 'Fully funded fellowships, with salary or grants', link: 'https://lnkd.in/dCFQKyZy', source: LINKEDIN }),
      ],
    },
    {
      name: 'Aarhus University',
      url: 'https://www.au.dk/en/',
      degrees: ['masters', 'phd'],
      deadlines: { phd: '3 Jan 2027 (open position)' },
      notes: ['Open position: Advancing Environmental Risk Prediction through Distributional Regression, deadline 3 Jan 2027.'],
      phdPrograms: [
        dkPosition('au-environmental-risk', 'Advancing Environmental Risk Prediction through Distributional Regression', 'This PhD project focuses on advancing environmental risk prediction in aquatic ecosystems using machine-learning-enhanced distributional regression. The student will compile large-scale environmental datasets, model phytoplankton dynamics and water quality, and quantify extreme environmental conditions and climate change impacts.', 'Aarhus', '3 Jan 2027', ['Artificial Intelligence', 'Environmental Engineering', 'Ecology & Evolution', 'Machine Learning', 'Engineering', 'Life Sciences', 'Distributional regression', 'Environmental risk prediction', 'Aquatic Ecosystems', 'Phytoplankton dynamics'], { funding: 'Fully funded, 3 years (salaried academic staff post, salary grades 4 to 8)', link: 'https://lnkd.in/dtbZ-HbJ', source: 'EveryPhD list updated 6 Dec 2026 and a LinkedIn shortlist' }),
      ],
    },
    {
      name: 'University of Southern Denmark (SDU)',
      url: 'https://www.sdu.dk/en',
      degrees: ['phd'],
      deadlines: { phd: 'Varies by position (14 Dec 2026 to 28 Jan 2027; one position lists no date)' },
      notes: ['Open position: Dexterous Manipulation for Laboratory Automation (Odense), deadline 28 Jan 2027, DKK 37,313 per month.', 'Open position: Sustainable and AI-Driven Software Development (Vejle), deadline 14 Dec 2026.', 'Open position: Foundation Models for Multi-Agent Reinforcement Learning, no deadline listed in the source.', 'Open position: Transformer pose estimation for physical AI, deadline 4 Jan 2027, DKK 37,313 per month including pension.'],
      phdPrograms: [
        dkPosition('sdu-dexterous-manipulation', 'PhD in Dexterous Manipulation for Laboratory Automation', 'This 3-year PhD position at SDU Robotics focuses on enabling robots with dexterous grippers to perform laboratory automation tasks previously requiring human labor. The successful candidate will develop physical AI, robot simulation models, control algorithms, and perception systems.', 'Odense', '28 Jan 2027', ['Artificial Intelligence', 'Control Engineering', 'Computer Vision', 'Machine Learning', 'Engineering', 'Dexterous manipulation', 'Robot Control', 'Reinforcement Learning', 'Robot simulation', 'Laboratory automation'], { funding: 'Fully funded, DKK 37,313 per month, 3 years' }),
        dkPosition('sdu-ai-software-development', 'PhD in Sustainable and AI-Driven Software Development', 'The Sustainable and AI-Driven Software Development Group at the University of Southern Denmark invites applications for PhD fellowships in computer science. The successful candidates will conduct research at the intersection of software engineering, artificial intelligence, and sustainability.', 'Vejle', '14 Dec 2026', ['Artificial Intelligence', 'Software', 'Machine Learning', 'Sustainable software engineering', 'AI-driven software development', 'Software Architecture', 'Cloud and distributed computing', 'Empirical software engineering']),
        dkPosition('sdu-foundation-models-marl', 'PhD Position in Foundation Models for Multi-Agent Reinforcement Learning', 'This PhD position focuses on investigating new algorithmic principles for foundation models and multi-agent reinforcement learning. The successful candidate will develop theoretical insights into autonomous behavior, test them in simulation environments, and publish at top-tier venues.', 'Odense', 'not listed in the source', ['Artificial Intelligence', 'Applied Mathematics', 'Machine Learning', 'Mathematics & Statistics', 'Reinforcement Learning', 'Multi-Agent Systems', 'Probabilistic Models', 'Algorithmic principles']),
        dkPosition('sdu-transformer-pose', 'Transformer pose estimation for physical AI', 'Design multi-modal transformer models that track the pose of non-rigid objects, then train and test them on robots.', 'not listed in the source', '4 Jan 2027', [], { funding: '3-year salaried post, DKK 37,313 a month including pension', link: 'https://lnkd.in/dshDrabh', source: LINKEDIN }),
      ],
    },
    {
      name: 'Aalborg University',
      url: 'https://www.aau.dk/',
      degrees: ['phd'],
      deadlines: { phd: '18 Dec 2026 (open position)' },
      notes: ['Open position: Marine Vision and Artificial Intelligence (Visual Analysis and Perception Lab), deadline 18 Dec 2026. One or more stipends are offered.'],
      phdPrograms: [
        dkPosition('aau-marine-vision', 'PhD in Marine Vision and Artificial Intelligence', 'The Visual Analysis and Perception Lab at Aalborg University is offering one or more PhD stipends in Marine Vision and Artificial Intelligence. The successful candidate will investigate computer vision and AI techniques for reliable visual monitoring in complex marine environments, focusing on tasks such as species identification, tracking, and anomaly detection.', 'Aalborg', '18 Dec 2026', ['Computer Vision', 'Aquatic Science', 'Artificial Intelligence', 'Life Sciences', 'Machine Learning', 'Marine monitoring', 'Species Identification', 'Image Processing']),
      ],
    },
  ],
  portals: [
    {
      id: 'optagelse',
      name: 'Optagelse.dk',
      url: 'https://www.optagelse.dk/',
      degrees: ['bachelor'],
      deadline: 'Usually 15 March (some programs 1 February for non-EU applicants)',
      fee: 'usually no application fee (check each university)',
      catalog: [
        { name: 'University of Copenhagen', bachelor: ['Computer Science', 'Economics', 'Biology'] },
        { name: 'Aarhus University', bachelor: ['Software Engineering', 'Molecular Biology'] },
        { name: 'Technical University of Denmark (DTU)', bachelor: ['Software Technology', 'Mechanical Engineering'] },
        { name: 'Copenhagen Business School', bachelor: ['Business Administration', 'Economics'] },
      ],
    },
  ],
  scholarships: [
    { name: 'Danish Government Scholarship', url: 'https://ufm.dk/en/education/studying-in-denmark', site: 'Danish Agency for Higher Education', deadline: 'Per call, often in spring', coverage: 'Funding for selected programs (conditions apply).', eligibility: ['Admission to a participating program', 'Meet the call’s nationality and academic rules'], degrees: ['masters'] },
  ],
  visa: {
    permit: 'residence permit for studies',
    authority: 'Danish Agency for International Recruitment and Integration (SIRI)',
    admissionDoc: 'admission letter',
    finance: 'Show funds for the study period at the level set by Danish authorities (check current amount).',
    insurance: 'Arrange health insurance covering the first period.',
    apply: 'Apply online on the Danish immigration portal with your documents and pay the fee.',
    biometrics: 'Give fingerprints and photo at the Danish mission or application centre.',
    after: 'After approval, collect your residence card and register in Denmark within the deadline.',
    extraDocs: ['Proof of accommodation', 'Application receipt'],
  },
};

const australia: CountryCfg = {
  id: 'australia',
  name: 'Australia',
  flag: '🇦🇺',
  deadlines: {
    bachelor: 'Usually between August and November for the February intake (July intake also available)',
    masters: 'Usually between September and November for February intake, and spring for July intake',
    phd: 'Rolling, with scholarship rounds around October to November',
  },
  language: 'IELTS 6.5+ / TOEFL 80-90+ (some programs need higher)',
  universities: [
    { name: 'University of Melbourne', url: 'https://study.unimelb.edu.au/how-to-apply' },
    { name: 'Australian National University', url: 'https://www.anu.edu.au/study/apply' },
    { name: 'Monash University', url: 'https://www.monash.edu/study/how-to-apply' },
    { name: 'UNSW Sydney', url: 'https://www.unsw.edu.au/study/how-to-apply', degrees: ['masters', 'phd'] },
    { name: 'University of Sydney', url: 'https://www.sydney.edu.au/study/applying.html', degrees: ['masters', 'phd'] },
  ],
  portals: [
    {
      id: 'uac',
      name: 'UAC International',
      url: 'https://www.uac.edu.au/international',
      degrees: ['bachelor'],
      deadline: 'Usually between September and December (check each university)',
      fee: 'set by UAC (check current fee)',
      catalog: [
        { name: 'UNSW Sydney', bachelor: ['Computer Science', 'Engineering', 'Commerce'] },
        { name: 'University of Sydney', bachelor: ['Computing', 'Science', 'Business'] },
      ],
    },
  ],
  scholarships: [
    { name: 'Australia Awards Scholarships', url: 'https://www.dfat.gov.au/people-to-people/australia-awards', site: 'Australia Awards', deadline: 'Varies by country (commonly February to April)', coverage: 'Tuition, return airfare, living expenses and health cover.', eligibility: ['Citizen of an eligible partner country', 'Meet the admission requirements', 'Commit to return home after study'], degrees: ['masters', 'phd'] },
    { name: 'University International Scholarships', url: 'https://www.studyaustralia.gov.au/en/plan-your-studies/scholarships', site: 'Study Australia / each university', deadline: 'Usually the same as the admission deadline', coverage: 'Partial tuition discounts for international students.', eligibility: ['Offer holder with international student status', 'Strong academic record'], degrees: ['bachelor', 'masters'] },
    { name: 'University International Research Scholarship', url: 'https://www.studyaustralia.gov.au/en/plan-your-studies/scholarships', site: 'Each university', deadline: 'Usually around October to November', coverage: 'Tuition and living stipend for research degrees.', eligibility: ['Strong research record', 'Supervisor agreement'], degrees: ['phd'] },
  ],
  visa: {
    permit: 'Student visa (subclass 500)',
    authority: 'Australian Department of Home Affairs',
    admissionDoc: 'Confirmation of Enrolment (CoE)',
    finance: 'Show funds for tuition, living costs and travel at the level set by the government (check current amount).',
    insurance: 'Buy Overseas Student Health Cover (OSHC) for the whole visa period.',
    apply: 'Apply online through ImmiAccount. Include a genuine student statement and pay the visa fee.',
    biometrics: 'Complete the health examination and biometrics if requested.',
    after: 'After the grant, check the visa conditions (work and attendance rules) and travel before the course start date.',
    extraDocs: ['Confirmation of Enrolment (CoE)', 'OSHC certificate', 'Genuine student statement'],
  },
};

const japan: CountryCfg = {
  id: 'japan',
  name: 'Japan',
  flag: '🇯🇵',
  deadlines: {
    bachelor: 'Usually between autumn and winter for April intake (varies; some programs apply for October)',
    masters: 'Usually between autumn and winter for April or October intake',
    phd: 'Usually between autumn and winter, after contacting the supervisor',
  },
  language: 'IELTS 6.0-6.5 for English programs, or JLPT N2 for Japanese programs',
  universities: [
    { name: 'University of Tokyo', url: 'https://www.u-tokyo.ac.jp/en/prospective-students/' },
    { name: 'Kyoto University', url: 'https://www.kyoto-u.ac.jp/en/admissions' },
    { name: 'Osaka University', url: 'https://www.osaka-u.ac.jp/en/admissions' },
    { name: 'Tohoku University', url: 'https://www.tohoku.ac.jp/en/admissions/' },
  ],
  scholarships: [
    { name: 'MEXT Scholarship', url: 'https://www.studyinjapan.go.jp/en/', site: 'Japanese Embassy / Study in Japan', deadline: 'Embassy track usually opens in spring', coverage: 'Tuition exemption, monthly allowance and airfare.', eligibility: ['Citizen of a country with Japanese diplomatic relations', 'Meet age and academic requirements for the level', 'Good health'], degrees: ['bachelor', 'masters', 'phd'] },
    { name: 'JASSO Honors Scholarship', url: 'https://www.jasso.go.jp/en/', site: 'JASSO', deadline: 'Through your university after enrolment', coverage: 'Monthly allowance for privately-financed international students.', eligibility: ['Enrolled international student', 'High academic performance'], degrees: ['bachelor', 'masters', 'phd'] },
  ],
  visa: {
    permit: 'student visa',
    authority: 'Japanese embassy or consulate',
    admissionDoc: 'admission letter and Certificate of Eligibility (COE)',
    finance: 'Show proof of funds for the study period with bank statements, sponsor documents or a scholarship letter.',
    insurance: 'Enrol in National Health Insurance after arrival, as required for residents.',
    apply: 'The university applies for your Certificate of Eligibility (COE). Then apply for the visa at the Japanese embassy with the COE.',
    biometrics: 'Submit documents at the embassy or its application center. Fingerprints are taken at the airport on arrival.',
    after: 'On arrival you receive your residence card. Register your address at the city office and enrol in health insurance.',
    extraDocs: ['Certificate of Eligibility (COE)'],
  },
};

const hungary: CountryCfg = {
  id: 'hungary',
  name: 'Hungary',
  flag: '🇭🇺',
  deadlines: {
    bachelor: 'Usually between January and April for September intake (Stipendium Hungaricum closes in January)',
    masters: 'Usually between January and April for September intake (Stipendium Hungaricum closes in January)',
    phd: 'Usually between January and April, with supervisor agreement',
  },
  language: 'IELTS 6.0+ / TOEFL 80+ for English programs',
  universities: [
    { name: 'Eötvös Loránd University (ELTE)', url: 'https://www.elte.hu/en/' },
    { name: 'Budapest University of Technology and Economics (BME)', profile: 'tech', url: 'https://www.bme.hu/?language=en' },
    { name: 'University of Debrecen', url: 'https://unideb.hu/en' },
    { name: 'University of Szeged', url: 'https://u-szeged.hu/english' },
  ],
  scholarships: [
    { name: 'Stipendium Hungaricum', url: 'https://stipendiumhungaricum.hu/', site: 'Stipendium Hungaricum Portal', deadline: 'Usually closes in January', coverage: 'Tuition, monthly stipend, accommodation support and health insurance.', eligibility: ['Citizen of a partner country', 'Meet the academic requirements of the chosen program', 'Nomination by your national authority where required'], degrees: ['bachelor', 'masters', 'phd'] },
  ],
  visa: {
    permit: 'residence permit for study',
    authority: 'Hungarian embassy or consulate',
    admissionDoc: 'admission letter',
    finance: 'Show funds for the study period or a scholarship award letter (check the current requirements).',
    insurance: 'Arrange health insurance valid in Hungary for the first period.',
    apply: 'Apply at the Hungarian embassy in your country with the application form and fee.',
    biometrics: 'Attend the appointment to submit documents and give biometrics.',
    after: 'After arrival, apply for or collect the residence permit at the immigration office within the deadline.',
    extraDocs: ['Proof of accommodation'],
  },
};

export const countryConfigs: Record<string, CountryCfg> = {
  usa, canada, france, spain, italy, portugal, switzerland, finland, norway, uk, austria, denmark, australia, japan, hungary,
};
