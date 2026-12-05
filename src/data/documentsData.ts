/**
 * Document preparation guides shown under the top-bar "Documents" tab.
 *
 * To add a guide: copy an entry, change the fields. To add a video:
 * `videos: [{ id: 'VIDEO_ID', title: '...', duration?: '...' }]`.
 */
import type { DocumentGuide } from '../types/study';

const PLACEHOLDER_VIDEO = 'M7lc1UVf-VE';

const video = (title: string) => [{ id: PLACEHOLDER_VIDEO, title: `${title} (placeholder video)`, duration: '10 min', description: 'Replace this placeholder with a real guide.' }];

export const documentGuides: DocumentGuide[] = [
  {
    id: 'cv',
    name: 'CV',
    icon: '📄',
    summary: 'A clear, honest one-to-two page summary of your education, experience and skills. Most programs accept a standard academic CV or the Europass format.',
    steps: [
      { title: 'Pick a clean format', description: 'Use a simple single-column layout (or the Europass template). Avoid heavy graphics, tables inside tables and decorative fonts.', tip: 'Plain layouts survive PDF export and automatic screening better.' },
      { title: 'Put the strongest section first', description: 'Fresh graduates start with Education. Applicants with work or research start with Experience or Research. Use reverse chronological order inside each section.' },
      { title: 'Write results, not duties', description: 'Start each bullet with an action verb and add numbers where you can, e.g. "Built a classifier that reached 92% accuracy on 10,000 samples".' },
      { title: 'Add projects, publications and skills', description: 'List thesis, key projects (with links), publications, tools and languages with test scores. Keep skills specific.' },
      { title: 'Check dates and consistency', description: 'Dates, titles and institution names must match your certificates and the other documents you submit.' },
      { title: 'Proofread and export to PDF', description: 'Read it aloud, ask a friend to review it, and export as PDF named like FirstName_LastName_CV.pdf.' },
    ],
    include: [
      'Name, email, phone, city and country, LinkedIn / GitHub / portfolio link',
      'Education with institution, degree, years and CGPA or grade',
      'Research, thesis and academic projects',
      'Work or internship experience with dates',
      'Publications, awards and scholarships',
      'Technical and language skills (IELTS / TOEFL score)',
      'Volunteering or leadership (short)',
    ],
    mistakes: [
      'A photo, age, religion or marital status when the program does not ask for them',
      'Long paragraphs instead of short bullets',
      'Inconsistent date formats or gaps without explanation',
      'Claims you cannot prove or explain in an interview',
      'Typos, or sending a Word file whose layout breaks',
    ],
    videos: video('How to write a CV for university applications'),
  },
  {
    id: 'sop-mol',
    letters: {
      types: [
        {
          id: 'sop',
          abbr: 'SOP',
          name: 'Statement of Purpose',
          length: 'Usually 2 pages',
          usedIn: 'USA, Canada, Australia and the Middle East (Saudi Arabia, Qatar, Dubai)',
          timeFocus: 'Future: what you plan to achieve and discover',
          mainContent: 'Research interests, academic path and professional goals',
        },
        {
          id: 'mol',
          abbr: 'MOL',
          name: 'Motivation Letter',
          length: 'Usually 1 page',
          usedIn: 'Almost all of Europe, including Erasmus Mundus',
          timeFocus: 'Present: why this programme is your logical next step',
          mainContent: "Personal drive, alignment with the programme's values, passion for the field",
          answers: ['Why this programme?', 'Why this university?', 'Your future plans and goals', 'What you will learn here', 'How you will use it back home'],
          example: {
            title: 'Example: what VUB asks for in the motivation letter',
            items: [
              'Why do you want to study at the VUB?',
              'Why do you want to apply for a specific program?',
              'Describe your future plans and the importance of the program in this regard',
              'What knowledge or skills are you hoping to acquire by attending the program?',
              'How will you use the knowledge you have acquired upon returning to your country?',
              'How will it fit in with your present or future professional position?',
              'How will you transfer the acquired knowledge upon returning to your country?',
              'Who will benefit from your knowledge?',
            ],
            note: 'VUB advises a motivation letter of about 1 page in length. Only provide it if it is required.',
          },
        },
        {
          id: 'cl',
          abbr: 'CL',
          name: 'Cover Letter',
          length: 'Usually 1 page',
          usedIn: 'Commonly asked for in France',
          timeFocus: 'Past to present: how your experience qualifies you today',
          mainContent: 'Specific achievements mapped to the job or scholarship description',
        },
      ],
      goldenRules: [
        'Respect the limit: pages, words and characters',
        'Keep it simple and easy to understand',
        'Read the programme catalogue and use its details',
        'Mention 1–2 professors (I mentioned a Flemish professor)',
        'Say you will come back to Bangladesh after graduating',
        'Check the final version with AI for errors',
      ],
    },
    name: 'SOP / MOL',
    icon: '✍️',
    summary: 'The Statement of Purpose (SOP) or Motivation Letter (MOL) explains who you are, why this program and why you will succeed. It must be tailored for every university.',
    steps: [
      { title: 'Study the program', description: 'Read the curriculum, modules, labs and professors. Note exactly what attracts you and write it down.' },
      { title: 'Brainstorm your story', description: 'List key experiences: projects, thesis, work, challenges and what each taught you. Choose the 2–3 that fit this program.' },
      { title: 'Make an outline', description: 'Opening hook, academic background, relevant experience, why this program and university, future goals, short closing.', tip: 'Open with a specific moment or problem, not a cliché like "since childhood".' },
      { title: 'Write the first draft', description: 'Write freely first, then cut. Use clear, direct sentences and show impact with examples.' },
      { title: 'Tailor it for each university', description: 'Change the "why this program" part every time: mention specific courses, labs or professors, and what you will contribute.' },
      { title: 'Get feedback and trim', description: 'Ask a teacher or mentor to review it. Respect the word or page limit and proofread carefully.' },
    ],
    include: [
      'Your academic background and strongest relevant experience',
      'Why this field, this program and this university and country',
      'Specific courses, labs or professors that match your interests',
      'Your short-term and long-term goals',
      'What you will contribute to the class or lab',
    ],
    mistakes: [
      'Sending the same generic letter to every university',
      'Repeating your CV line by line',
      'Exaggerating or using copied text (plagiarism checks are common)',
      'Vague goals with no link to the program',
      'Going over the word limit',
    ],
    videos: video('How to write an SOP / motivation letter'),
  },
  {
    id: 'lor',
    name: 'LOR',
    icon: '✉️',
    summary: 'A Letter of Recommendation is written by someone who knows your work, usually a professor or supervisor. Strong letters give specific examples, not praise alone.',
    steps: [
      { title: 'Choose the right recommenders', description: 'Pick professors or supervisors who taught or supervised you closely and can describe your work in detail. Title matters less than knowing you well.' },
      { title: 'Ask early and politely', description: 'Ask at least 4–6 weeks before the deadline by email or in person, and check that they can write a strong letter for you.' },
      { title: 'Send a recommender packet', description: 'Share your CV, SOP draft, transcript, the program list, deadlines and exact submission instructions.', tip: 'A short list of projects you did with them helps them recall details.' },
      { title: 'Enter their details correctly', description: 'Many portals email the recommender a link. Use their correct institutional email and tell them to expect it.' },
      { title: 'Follow up and say thanks', description: 'Send a polite reminder one week before the deadline, confirm submission and thank them afterwards.' },
    ],
    include: [
      'Recommender name, title, institution and contact details',
      'How long and in what role they have known you',
      'Specific examples of your skills, projects or research',
      'Comparison with other students (rank or percentile) if possible',
      'Official letterhead, signature and date',
    ],
    mistakes: [
      'Asking too late, close to the deadline',
      'Choosing a famous person who barely knows you',
      'Wrong email in the portal so the request never arrives',
      'Writing the whole letter yourself for them to sign without their real input',
      'Missing the portal format (upload by recommender vs. PDF by applicant)',
    ],
    videos: video('How to get a strong letter of recommendation'),
  },
  {
    id: 'work-research-experience',
    name: 'Work / Research Experience',
    icon: '🔬',
    summary: 'Proof of work or research experience supports your application and is mandatory for some programs and scholarships. Prepare it clearly and make it verifiable.',
    steps: [
      { title: 'List every relevant experience', description: 'Write down employers, internships, research projects and thesis with dates, roles and results.' },
      { title: 'Collect proof', description: 'Request experience or internship letters on official letterhead with your role, dates, duties and a signature. For research, keep your thesis abstract and supervisor confirmation.' },
      { title: 'Check the dates and hours', description: 'Dates must match your CV. Some scholarships count full-time months or hours (for example, a minimum of two years), so calculate this carefully.' },
      { title: 'Prepare research evidence', description: 'Collect publications (with DOI links), project repositories, posters or presentations and a short summary of your contribution.' },
      { title: 'Describe it well in your documents', description: 'Summarise your impact in the CV and SOP using results. Make sure what you claim is exactly what the letters say.' },
      { title: 'Prepare for questions', description: 'Be ready to explain your methods, tools and decisions in an interview or follow-up check.' },
    ],
    include: [
      'Experience or internship letters on company letterhead',
      'Employer or supervisor contact for verification',
      'Thesis abstract and supervisor confirmation',
      'Publication list with DOI or links',
      'Project links (GitHub, portfolio) and certificates',
    ],
    mistakes: [
      'Letters without dates, role or signature',
      'Dates that differ between the CV, letter and application form',
      'Counting part-time work as full-time',
      'Listing research you cannot explain in detail',
      'Forgetting to request letters early from previous employers',
    ],
    videos: video('How to document work and research experience'),
  },
];
