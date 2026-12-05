/**
 * Germany Masters: public universities for CSE / Computer Science background.
 * Source: community list (credit: Abdul Hakim). Programs and links are copied from that list.
 * Verify each program's admission requirements and deadlines on the official page.
 * (TU Berlin from the list is under the Uni-Assist portal in countriesData.ts.)
 */
export interface GermanyMasterEntry {
  name: string;
  url: string;
  programs: string[];
  notes?: string[];
}

export const germanyMastersList: GermanyMasterEntry[] = [
  { name: 'University of Potsdam', url: 'https://www.uni-potsdam.de/en/studium/what-to-study/master', programs: ['Computer Science', 'Data Science', 'IT Systems Engineering'] },
  { name: 'University of Regensburg', url: 'https://www.uni-regensburg.de/en/studies/prospective-students/study-programs/master', programs: ['Computer Science', 'AI / Data-related specializations'] },
  { name: 'Leibniz University Hannover', url: 'https://www.uni-hannover.de/en/studium/studienangebot', programs: ['Computer Science', 'Computer Engineering'] },
  { name: 'University of Cologne', url: 'https://www.uni-koeln.de/en/studying', programs: ['Computer Science', 'Information Systems-related options'] },
  { name: 'TU Dortmund University', url: 'https://international.tu-dortmund.de/en/studies/', programs: ['Applied Computer Science', 'Computer Science-related programmes', 'Automation & Robotics', 'Data/IT-related fields'], notes: ['Summer 2027 options available (per the list).'] },
  { name: 'University of Bremen', url: 'https://www.uni-bremen.de/en/studies', programs: ['Computer Science', 'Digital Media', 'IT/Computing-related programmes'] },
  { name: 'University of Oldenburg', url: 'https://uol.de/en/study', programs: ['Computing Science', 'Computer Science-related programmes'] },
  { name: 'University of Hildesheim', url: 'https://www.uni-hildesheim.de/en/study/', programs: ['Computer Science', 'Data Analytics', 'IT-related programmes'] },
  { name: 'University of Kassel', url: 'https://www.uni-kassel.de/maschinenbau/en/studium', programs: ['Computer Science', 'IT / Engineering Informatics-related programmes', 'Electrical/Computer Engineering', 'Data & IT fields'] },
  { name: 'University of Siegen', url: 'https://www.uni-siegen.de/en/study/', programs: ['Computer Science', 'Embedded Systems', 'IT-related programmes'] },
  { name: 'University of Duisburg-Essen', url: 'https://www.uni-due.de/en/studium/', programs: ['Computer Engineering', 'Computer Science / IT-related programmes'] },
  { name: 'University of Wuppertal', url: 'https://www.uni-wuppertal.de/en/', programs: ['Computer Science', 'Information Technology-related programmes'] },
  { name: 'Paderborn University', url: 'https://www.uni-paderborn.de/en/studies', programs: ['Computer Science', 'Computer Engineering', 'Data/AI-related research'] },
  { name: 'Bielefeld University', url: 'https://www.uni-bielefeld.de/en/studying/', programs: ['Computer Science', 'Data Science / AI-related fields'] },
  { name: 'Ruhr University Bochum', url: 'https://www.ruhr-uni-bochum.de/en/studies', programs: ['Computer Science', 'IT Security', 'Data/AI-related research'] },
  { name: 'Heinrich Heine University Düsseldorf', url: 'https://www.hhu.de/en/studies', programs: ['Computer Science', 'AI / Data Science-related programmes'] },
  { name: 'University of Münster', url: 'https://www.uni-muenster.de/en/studying/', programs: ['Computer Science', 'Information Systems', 'Data Science-related fields'] },
  { name: 'University of Bonn', url: 'https://www.uni-bonn.de/en/studying', programs: ['Computer Science', 'Cyber Security / AI-related fields'] },
  { name: 'Saarland University', url: 'https://www.uni-saarland.de/en/study.html', programs: ['Computer Science', 'Cybersecurity', 'Data Science / AI'] },
  { name: 'University of Augsburg', url: 'https://www.uni-augsburg.de/en/study/', programs: ['Computer Science', 'Data Science', 'Mathematics & Computer Science'] },
  { name: 'University of Passau', url: 'https://www.uni-passau.de/en/study/', programs: ['Computer Science', 'Artificial Intelligence Engineering', 'Information Systems'] },
  { name: 'University of Bayreuth', url: 'https://www.uni-bayreuth.de/en/studying', programs: ['Computer Science', 'Data Science / AI-related programmes'] },
  { name: 'University of Würzburg', url: 'https://www.uni-wuerzburg.de/en/study/', programs: ['Computer Science', 'Information Systems', 'AI/Data-related fields'] },
  { name: 'University of Jena', url: 'https://www.uni-jena.de/en/studies', programs: ['Computational & Data Science', 'Computer Science-related programmes'] },
  { name: 'TU Ilmenau', url: 'https://www.tu-ilmenau.de/en/study', programs: ['Computer Science', 'Computer Engineering', 'IT / AI-related fields'] },
  { name: 'BTU Cottbus-Senftenberg', url: 'https://www.b-tu.de/en/study', programs: ['Computer Science', 'Cyber Security', 'Artificial Intelligence / IT-related fields'] },
  { name: 'Chemnitz University of Technology', url: 'https://www.tu-chemnitz.de/english/study/', programs: ['Computer Science', 'Automation', 'Robotics', 'AI / IT-related fields'] },
  { name: 'TU Dresden', url: 'https://tu-dresden.de/studium', programs: ['Computer Science', 'Distributed Systems', 'AI / Data-related fields'] },
  { name: 'Leipzig University', url: 'https://www.uni-leipzig.de/en/studium', programs: ['Computer Science', 'Data Science', 'Digital/Computational fields'] },
  { name: 'University of Rostock', url: 'https://www.uni-rostock.de/en/study/', programs: ['Computer Science', 'Computer Engineering', 'Computational Science'] },
  { name: 'University of Lübeck', url: 'https://www.uni-luebeck.de/en/study/', programs: ['Computer Science', 'IT Security', 'Digital Health / AI-related fields'] },
  { name: 'University of Hamburg', url: 'https://www.uni-hamburg.de/en/studying.html', programs: ['Computer Science', 'Informatics', 'Data/AI-related research'] },
  { name: 'TU Hamburg', url: 'https://www.tuhh.de/tuhh/en/studying', programs: ['Computer Science', 'Computer Engineering', 'Data/AI-related fields'] },
  { name: 'Kiel University', url: 'https://www.uni-kiel.de/en/study', programs: ['Computer Science', 'Data Science', 'IT-related research'] },
  { name: 'University of Göttingen', url: 'https://www.uni-goettingen.de/en/study/119.html', programs: ['Applied Computer Science', 'Data Science', 'Computer Science-related fields'] },
  { name: 'University of Marburg', url: 'https://www.uni-marburg.de/en/studying', programs: ['Computer Science', 'Data Science / AI-related research'] },
  { name: 'Johannes Gutenberg University Mainz', url: 'https://www.studium.uni-mainz.de/en/', programs: ['Computer Science', 'Computational Science', 'Data-related fields'] },
  { name: 'RPTU Kaiserslautern-Landau', url: 'https://rptu.de/en/studium', programs: ['Computer Science', 'Artificial Intelligence', 'Data Science', 'Software Engineering'] },
  { name: 'University of Koblenz', url: 'https://www.uni-koblenz.de/en/study', programs: ['Computer Science', 'Web & Data Science', 'Software Engineering', 'AI-related fields'] },
  { name: 'University of Trier', url: 'https://www.uni-trier.de/en/study', programs: ['Computer Science', 'Digital/IT-related programmes'] },
  { name: 'University of Freiburg', url: 'https://www.tf.uni-freiburg.de/en/study-programs', programs: ['Computer Science', 'Embedded Systems', 'AI / Data-related research'] },
  { name: 'University of Stuttgart', url: 'https://www.uni-stuttgart.de/en/study/', programs: ['Computer Science', 'Software Engineering', 'Data Engineering / AI-related fields'] },
  { name: 'University of Mannheim', url: 'https://www.uni-mannheim.de/en/study/', programs: ['Data Science', 'Business Informatics', 'Computer Science-related fields'] },
  { name: 'University of Erlangen-Nuremberg (FAU)', url: 'https://www.fau.eu/education/', programs: ['Computer Science', 'Artificial Intelligence', 'Information Technology'] },
  { name: 'University of Bamberg', url: 'https://www.uni-bamberg.de/en/studies/', programs: ['Applied Computer Science', 'Information Systems', 'AI/Data-related fields'] },
  { name: 'University of Hohenheim', url: 'https://www.uni-hohenheim.de/en/study', programs: ['Computer Science / Data-related programmes', 'Business Informatics-related fields'] },
  { name: 'University of Konstanz', url: 'https://www.uni-konstanz.de/en/study/', programs: ['Computer Science', 'Data Science', 'Information Engineering-related fields'] },
];

/** TU Berlin entry from the list (applied through Uni-Assist, see countriesData.ts) */
export const tuBerlinMasterPrograms = ['Computer Science', 'Computer Engineering / IT-related programmes'];
