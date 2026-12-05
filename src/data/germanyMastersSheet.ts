/**
 * Germany Masters: extra programs from the community spreadsheet "German Universities Programs list for masters".
 * route "direct" = apply on the university's own portal (Direct University Apply).
 * route "uniassist" = apply through Uni-Assist (Apply through Portal).
 * The sheet dates are from 2021-22. Always confirm deadlines, fees and requirements on the program page.
 */
export interface SheetProgram {
  university: string;
  program: string;
  route: 'direct' | 'uniassist';
  ielts?: string;
  deadline?: string;
  link?: string;
  notes: string[];
}

export const germanyMastersSheet: SheetProgram[] = [
 {
  "university": "University of Bayreuth",
  "program": "Computer Science",
  "route": "uniassist",
  "ielts": "English: IELTS 6.5 (listed in the sheet)",
  "deadline": "1 April – 15 July",
  "link": "https://www.uni-bayreuth.de/en/studies/master/computer_science/index.php",
  "notes": [
   "Note from the sheet: Original Certificate Needed"
  ]
 },
 {
  "university": "Paderborn University",
  "program": "Computer Science",
  "route": "uniassist",
  "ielts": "English: IELTS 6.5 (listed in the sheet)",
  "deadline": "31 May",
  "link": "https://cs.uni-paderborn.de/en/studies/degree-programs/computer-science/",
  "notes": []
 },
 {
  "university": "Schmalkalden University of Applied Sciences",
  "program": "Computer Science",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 June",
  "link": "https://www.hs-schmalkalden.de/en/studying/programmes/master-degree-courses/applied-computer-science-msc.html",
  "notes": [
   "Note from the sheet: By Post"
  ]
 },
 {
  "university": "Saarland University",
  "program": "Computer Science",
  "route": "direct",
  "ielts": "English: IELTS 7 (listed in the sheet)",
  "deadline": "15 May",
  "link": "https://www.uni-saarland.de/en/study/programmes/master/informatics.html",
  "notes": []
 },
 {
  "university": "University of Bonn",
  "program": "Computer Science",
  "route": "direct",
  "ielts": "English: IELTS 6 (listed in the sheet)",
  "deadline": "3 March – 1 May",
  "link": "https://www.uni-bonn.de/studying/vor-dem-studium/courses/computer-science-en/computer-science-master-of-science",
  "notes": []
 },
 {
  "university": "TU Berlin",
  "program": "Computer Science",
  "route": "uniassist",
  "ielts": "English: IELTS 6.5 (listed in the sheet)",
  "deadline": "1 June – 31 August",
  "link": "https://www.tu.berlin/en/studieren/study-programs/all-programs-offered/study-course/computer-science-informatik-m-sc/",
  "notes": []
 },
 {
  "university": "University of Potsdam",
  "program": "Data Science",
  "route": "uniassist",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "1 April – 1 June",
  "link": "https://www.uni-potsdam.de/en/studium/what-to-study/master/masters-courses-from-a-to-z/data-science-master",
  "notes": [
   "Note from the sheet: Free in Uni-assist"
  ]
 },
 {
  "university": "University of Erlangen-Nuremberg (FAU)",
  "program": "Data Science",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "12 April – 31 May",
  "link": "https://www2.daad.de/deutschland/studienangebote/international-programmes/en/detail/6978/",
  "notes": [
   "Note from the sheet: By Post"
  ]
 },
 {
  "university": "Trier University of Applied Sciences",
  "program": "Data Science",
  "route": "direct",
  "ielts": "English: IELTS 6 (listed in the sheet)",
  "deadline": "1 May – 31 May",
  "link": "https://www.uni-trier.de/index.php?id=58323&no_cache=1&sgaid=225&L=2",
  "notes": [
   "Note from the sheet: 50 euro charge"
  ]
 },
 {
  "university": "Freie Universität Berlin",
  "program": "Data Science",
  "route": "uniassist",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "link": "https://www.fu-berlin.de/en/studium/studienangebot/master/data-science/index.html",
  "notes": []
 },
 {
  "university": "University of Koblenz",
  "program": "Web and Data Science",
  "route": "uniassist",
  "ielts": "English: IELTS 6.5 (listed in the sheet)",
  "deadline": "15 June",
  "link": "https://www.uni-koblenz-landau.de/en/studies/before-studying/our-degree-programs/masters-degree-programs/web-data-science",
  "notes": []
 },
 {
  "university": "Saarland University",
  "program": "Artificial Intelligence and Data Science",
  "route": "direct",
  "ielts": "English: IELTS 7 (listed in the sheet)",
  "deadline": "15 May",
  "link": "https://www.uni-saarland.de/en/study/programmes/master/data-science.html",
  "notes": []
 },
 {
  "university": "Ludwig-Maximilians-Universität München",
  "program": "Data Science",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "19 April – 15 July",
  "link": "https://www.lmu.de/en/study/degree-students/applications-for-admission/index.html",
  "notes": []
 },
 {
  "university": "TU Dortmund University",
  "program": "Data Science",
  "route": "uniassist",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 March – 15 July",
  "link": "https://www.statistik.tu-dortmund.de/2637.htmll",
  "notes": []
 },
 {
  "university": "Heinrich Heine University Düsseldorf",
  "program": "Artificial Intelligence and Data Science",
  "route": "direct",
  "ielts": "English: IELTS 6 (listed in the sheet)",
  "deadline": "31 July",
  "link": "https://www.heicad.hhu.de/lehre/masters-programme-ai-and-data-science/admission",
  "notes": []
 },
 {
  "university": "Rhine-Waal University of Applied Sciences",
  "program": "Information Engineering and Computer Science",
  "route": "uniassist",
  "ielts": "English: IELTS 6.5 (listed in the sheet)",
  "deadline": "15 July – 20 August",
  "link": "https://www.hochschule-rhein-waal.de/en/faculties/communication-and-environment/degree-programmes/master-degree-programmes/information",
  "notes": [
   "Note from the sheet: 3Semester"
  ]
 },
 {
  "university": "University of Passau",
  "program": "Computer Science",
  "route": "uniassist",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 April – 31 May",
  "link": "https://www.uni-passau.de/en/msc-computer-science/",
  "notes": []
 },
 {
  "university": "University of Hildesheim",
  "program": "Data Analytics",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "1 April – 30 June",
  "link": "https://www.ismll.uni-hildesheim.de/da/index_en.html",
  "notes": [
   "Note from the sheet: online application"
  ]
 },
 {
  "university": "Technical University of Munich",
  "program": "Computational Science and Engineering",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "31 May",
  "link": "https://www2.daad.de/deutschland/studienangebote/international-programmes/en/detail/3591/#tab_registration",
  "notes": []
 },
 {
  "university": "Hof University of Applied Sciences",
  "program": "Applied Research in Computer Science",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 April – 31 May",
  "link": "https://www.hof-university.com/studying-in-hof/full-time-programs/master/applied-research-in-computer-science-msc.html",
  "notes": []
 },
 {
  "university": "Bauhaus-Universität Weimar",
  "program": "Digital Engineering",
  "route": "uniassist",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 July",
  "link": "https://www2.daad.de/deutschland/studienangebote/international-programmes/en/detail/5587/#tab_registration",
  "notes": []
 },
 {
  "university": "Technical University of Munich",
  "program": "Communications Engineering",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "31 May extended",
  "link": "https://www2.daad.de/deutschland/studienangebote/international-programmes/en/detail/3768/#tab_registration",
  "notes": []
 },
 {
  "university": "TU Ilmenau",
  "program": "Communications and Signal Processing",
  "route": "direct",
  "ielts": "English: IELTS 6.5 (listed in the sheet)",
  "deadline": "31 May",
  "link": "https://wwwalt.tu-ilmenau.de/international/ds/master/english-master-courses/",
  "notes": []
 },
 {
  "university": "TH Köln (Cologne University of Applied Sciences)",
  "program": "Communication Systems and Networks",
  "route": "uniassist",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "31 March",
  "link": "https://www.th-koeln.de/en/academics/communication-systems-and-networks-master_6840.php",
  "notes": [
   "Note from the sheet: University of Applied Sciences"
  ]
 },
 {
  "university": "Beuth University of Applied Sciences Berlin",
  "program": "Data Science",
  "route": "uniassist",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 April – 15 June",
  "link": "https://www.beuth-hochschule.de/en/m-ds",
  "notes": []
 },
 {
  "university": "TU Darmstadt",
  "program": "Information and Communication Engineering",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "1 Decem – 15 July",
  "link": "https://www.etit.tu-darmstadt.de/ice/about/index.en.jsp",
  "notes": [
   "Note from the sheet: By Post"
  ]
 },
 {
  "university": "University of Augsburg",
  "program": "Software Engineering",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "1 April – 1 May",
  "link": "https://elite-se.informatik.uni-augsburg.de/",
  "notes": [
   "Note from the sheet: online application"
  ]
 },
 {
  "university": "University of Freiburg",
  "program": "Computer Science",
  "route": "direct",
  "ielts": "English: IELTS 7 (listed in the sheet)",
  "deadline": "31 May",
  "link": "https://www.tf.uni-freiburg.de/en/study-programs/computer-science/m-sc-computer-science",
  "notes": []
 },
 {
  "university": "Bielefeld University",
  "program": "Data Science",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "1 June – 15 July",
  "link": "https://www.uni-bielefeld.de/fakultaeten/wirtschaftswissenschaften/studium-und-lehre/studieninteressierte/master_ds/",
  "notes": []
 },
 {
  "university": "OWL University of Applied Sciences",
  "program": "Information Technology",
  "route": "uniassist",
  "ielts": "English: IELTS 6.5 (listed in the sheet)",
  "deadline": "1 April – 1 June",
  "link": "https://www.th-owl.de/en/studies/available-courses/degree-programs/detail/information-technology/",
  "notes": []
 },
 {
  "university": "University of Bremen",
  "program": "Digital Media",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "1 April – 31 May",
  "link": "https://digitalmedia-bremen.de/profile/master/application-and-requirements/",
  "notes": [
   "Note from the sheet: online application"
  ]
 },
 {
  "university": "University of Cologne",
  "program": "Information Systems",
  "route": "uniassist",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 June",
  "link": "https://wiso.uni-koeln.de/en/studies/master/master-information-systems",
  "notes": [
   "Note from the sheet: German A1 Needed"
  ]
 },
 {
  "university": "University of Göttingen",
  "program": "Applied Computer Science",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 April",
  "link": "https://www.uni-goettingen.de/en/619514.html?fbclid=IwAR0n8tDxdlyE6lRx36WGRk2i5z6kG8ueRAS0EoX1ITmau_1lXZWa6gCkcHc",
  "notes": [
   "Note from the sheet: online application"
  ]
 },
 {
  "university": "Leibniz University Hannover",
  "program": "Computational Methods in Engineering (CME)",
  "route": "uniassist",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "31 May",
  "link": "https://www2.daad.de/deutschland/studienangebote/international-programmes/en/detail/5300/#tab_overview",
  "notes": []
 },
 {
  "university": "RPTU Kaiserslautern-Landau",
  "program": "Embedded Computing Systems (ESY)",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "30 April",
  "link": "https://www2.daad.de/deutschland/studienangebote/international-programmes/en/detail/3590/#tab_registration",
  "notes": [
   "Note from the sheet: 60 euro charge for exam"
  ]
 },
 {
  "university": "Mittweida University of Applied Sciences",
  "program": "Applied Mathematics for Network and Data Sciences",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 May",
  "link": "https://www.studium.hs-mittweida.de/en/bewerbung/application-instructions-for-international-applicants/application-documents/",
  "notes": [
   "Note from the sheet: By Post"
  ]
 },
 {
  "university": "University of Erlangen-Nuremberg (FAU)",
  "program": "Artificial Intelligence",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "12 April – 15 July",
  "link": "https://www.ai.study.fau.eu/prospective-students/master-programme-ai/",
  "notes": [
   "Note from the sheet: online application"
  ]
 },
 {
  "university": "Dortmund University of Applied Sciences and Arts",
  "program": "Digital Transformation (MDT)",
  "route": "direct",
  "ielts": "English: IELTS 6.5 (listed in the sheet)",
  "deadline": "1 April – 15 July",
  "link": "https://www.fh-dortmund.de/mdt",
  "notes": []
 },
 {
  "university": "University of Münster",
  "program": "Information Systems (IS)",
  "route": "direct",
  "ielts": "English: IELTS 7 (listed in the sheet)",
  "deadline": "10 May – 15 July",
  "link": "https://www.wi.uni-muenster.de/prospective-students/our-courses-study/master-science-information-systems",
  "notes": []
 },
 {
  "university": "Leuphana University Lüneburg",
  "program": "Management & Data Science",
  "route": "uniassist",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "1 June",
  "link": "https://www.leuphana.de/en/graduate-school/master/course-offerings/management-data-science.htmll",
  "notes": [
   "Note from the sheet: assessment test need after application"
  ]
 },
 {
  "university": "Fulda University of Applied Sciences",
  "program": "Global Software Development",
  "route": "uniassist",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "31 May",
  "link": "https://www.hs-fulda.de/en/studies/departments/applied-computer-science/study-programmes/study-programmes/msc-in-global-software-developmentt",
  "notes": [
   "Note from the sheet: assessment test need after application"
  ]
 },
 {
  "university": "University of Bamberg",
  "program": "International Software Systems Science",
  "route": "direct",
  "ielts": "English: IELTS 6.5 (listed in the sheet)",
  "deadline": "15 May – 15 July",
  "link": "https://www.uni-bamberg.de/en/ma-isosysc/bewerbung/",
  "notes": [
   "Note from the sheet: By Post"
  ]
 },
 {
  "university": "University of Erlangen-Nuremberg (FAU)",
  "program": "Information and Communication Technology",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 July",
  "link": "https://www.fau.eu/education/degree-programmes/international-degree-programmes/degree-programmes-taught-exclusively-in-english/information-and-communication-technology/",
  "notes": [
   "Note from the sheet: By Post"
  ]
 },
 {
  "university": "RWTH Aachen University",
  "program": "Data Analytics and Decision Science",
  "route": "direct",
  "ielts": "English: IELTS 5.5 (listed in the sheet)",
  "deadline": "1 December – 1 March",
  "link": "https://www.business-school.rwth-aachen.de/en/programs/m-sc-data-analytics-and-decision-science/",
  "notes": [
   "Note from the sheet: By Post"
  ]
 },
 {
  "university": "TU Darmstadt",
  "program": "Distributed Software Systems",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 July",
  "link": "https://www.informatik.tu-darmstadt.de/studium_fb20/im_studium/studiengaenge_liste/distributed_softwaresystems.de.jsp",
  "notes": [
   "Note from the sheet: By Post",
   "Note from the sheet: Entrance exam need after application at campus"
  ]
 },
 {
  "university": "TU Dresden",
  "program": "Distributed Systems Engineering",
  "route": "uniassist",
  "ielts": "English: IELTS 6.5 (listed in the sheet)",
  "deadline": "1 st April – 31 st May",
  "link": "https://tu-dresden.de/studium/vor-dem-studium/studienangebot/sins/sins_eignungsfeststellung_detail?autoid=49",
  "notes": []
 },
 {
  "university": "Chemnitz University of Technology",
  "program": "Web Engineering",
  "route": "uniassist",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 July",
  "link": "https://www.tu-chemnitz.de/informatik/studium/studiengaenge/index.php.en?page=ma_we",
  "notes": []
 },
 {
  "university": "Saarland University",
  "program": "Cybersecurity",
  "route": "direct",
  "ielts": "English: IELTS 7 (listed in the sheet)",
  "deadline": "15 June",
  "link": "https://cysec.uni-saarland.de/master/cybersecurity/",
  "notes": []
 },
 {
  "university": "University of Siegen",
  "program": "Human Computer Interaction",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "1 May – 15 July",
  "link": "https://hci-siegen.de/applying/",
  "notes": []
 },
 {
  "university": "University of Siegen",
  "program": "Computer Science",
  "route": "direct",
  "ielts": "English: IELTS 6.5 (listed in the sheet)",
  "deadline": "17 April",
  "link": "http://www.master-cs.eti.uni-siegen.de/en/application",
  "notes": []
 },
 {
  "university": "RPTU Kaiserslautern-Landau",
  "program": "Computer Science",
  "route": "direct",
  "ielts": "English: IELTS 6 (listed in the sheet)",
  "deadline": "30 April",
  "link": "https://applymsc.informatik.uni-kl.de/",
  "notes": [
   "Note from the sheet: 60 euro charge for exam"
  ]
 },
 {
  "university": "TH Köln (Cologne University of Applied Sciences)",
  "program": "Automation & IT (M.Eng.)",
  "route": "uniassist",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "30 April",
  "link": "https://www.th-koeln.de/en/academics/automation--it-master_6815.php",
  "notes": []
 },
 {
  "university": "TH Köln (Cologne University of Applied Sciences)",
  "program": "Digital Sciences",
  "route": "uniassist",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 June",
  "link": "https://www.th-koeln.de/en/academics/digital-sciences-masters-program_83005.php",
  "notes": []
 },
 {
  "university": "Deggendorf Institute of Technology",
  "program": "Applied Computer Science",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 April – 15 July",
  "link": "https://www.th-deg.de/ai-m-en",
  "notes": [
   "Note from the sheet: 26 dollar for exam"
  ]
 },
 {
  "university": "Deggendorf Institute of Technology",
  "program": "Artificial Intelligence and Data Science",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 April – 15 July",
  "link": "https://www.th-deg.de/aid-m-en",
  "notes": [
   "Note from the sheet: 26 dollar for exam"
  ]
 },
 {
  "university": "Deggendorf Institute of Technology",
  "program": "High Performance Computing / Quantum Computing",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 April – 15 July",
  "link": "https://www.th-deg.de/qc-m-en",
  "notes": [
   "Note from the sheet: 26 dollar for exam"
  ]
 },
 {
  "university": "Frankfurt University of Applied Sciences",
  "program": "Information Technology (M.Eng.)",
  "route": "uniassist",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 April",
  "link": "https://www.frankfurt-university.de/en/studies/master-programs/information-technology-meng/for-prospective-students/",
  "notes": []
 },
 {
  "university": "Frankfurt University of Applied Sciences",
  "program": "High Integrity Systems",
  "route": "uniassist",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 April",
  "link": "https://www.frankfurt-university.de/en/studies/master-programs/high-integrity-systems-msc/prospective-students/",
  "notes": []
 },
 {
  "university": "Kiel University",
  "program": "Computer Science",
  "route": "uniassist",
  "ielts": "Test requirement listed in the sheet: GRE-145",
  "deadline": "1 June – 1 August",
  "link": "https://www.studium.uni-kiel.de/de/studienangebot/studienfaecher/informatik-ma",
  "notes": []
 },
 {
  "university": "TU Braunschweig",
  "program": "Computational Sciences in Engineering",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 March",
  "link": "https://www.tu-braunschweig.de/cse",
  "notes": [
   "Note from the sheet: 70 euro for exam"
  ]
 },
 {
  "university": "TU Braunschweig",
  "program": "Data Science",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "1 June – 15 July",
  "link": "https://www.tu-braunschweig.de/en/study-teaching/beginning-your-studies/degree-programmes/data-science-master",
  "notes": [
   "Note from the sheet: 70 euro for exam"
  ]
 },
 {
  "university": "TU Ilmenau",
  "program": "Research in Computer & Systems Engineering",
  "route": "direct",
  "ielts": "English: IELTS 6.5 (listed in the sheet)",
  "deadline": "16 Jan – 31 May",
  "link": "https://www.tu-ilmenau.de/studium/vor-dem-studium/studienangebot/masterstudiengaenge/research-in-computer-systems-engineering-m-sc",
  "notes": [
   "Note from the sheet: 25euro for application fee"
  ]
 },
 {
  "university": "Otto von Guericke University Magdeburg",
  "program": "Data & Knowledge Engineering",
  "route": "uniassist",
  "ielts": "English: IELTS 7 (listed in the sheet)",
  "deadline": "7 June",
  "link": "https://www.ovgu.de/unimagdeburg/en/Study/Study+Programmes/Master/Data+and+Knowledge+Engineering-p-17625.html",
  "notes": []
 },
 {
  "university": "University of Erlangen-Nuremberg (FAU)",
  "program": "Medical Image and Data Processing & Medical Data Analytics",
  "route": "direct",
  "ielts": "English: IELTS 5.5 (listed in the sheet)",
  "deadline": "15 July",
  "link": "https://www2.daad.de/deutschland/studienangebote/international-programmes/en/detail/4407/#tab_registration",
  "notes": [
   "Note from the sheet: By Post"
  ]
 },
 {
  "university": "Emden/Leer University of Applied Sciences",
  "program": "Business Intelligence and Data Analytics (M.Eng.)",
  "route": "uniassist",
  "ielts": "English: IELTS 6 (listed in the sheet)",
  "deadline": "1 Feb – 30 April",
  "link": "https://www.hs-emden-leer.de/en/current-students/degree-courses/all-study-programmes/business-intelligence-and-data-analytics/",
  "notes": []
 },
 {
  "university": "Beuth University of Applied Sciences Berlin",
  "program": "Information and Communications Engineering",
  "route": "uniassist",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 April – 15 June",
  "link": "https://www.beuth-hochschule.de/en/m-ic",
  "notes": []
 },
 {
  "university": "BTU Cottbus-Senftenberg",
  "program": "Cyber Security",
  "route": "uniassist",
  "ielts": "English: IELTS 6 (listed in the sheet)",
  "deadline": "1 May",
  "link": "https://www.b-tu.de/en/cybersecurity-ms/",
  "notes": []
 },
 {
  "university": "University of Duisburg-Essen",
  "program": "Communications Engineering",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 July",
  "link": "https://www.uni-due.de/ise/curriculum/m-come.php",
  "notes": [
   "Note from the sheet: Conditional letter if u don't have german skills"
  ]
 },
 {
  "university": "University of Duisburg-Essen",
  "program": "Computer Engineering",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 July",
  "link": "https://www.uni-due.de/ise/curriculum/m-ce.shtml",
  "notes": [
   "Note from the sheet: Conditional letter if u don't have german skills B2"
  ]
 },
 {
  "university": "Chemnitz University of Technology",
  "program": "Automotive Software Engineering",
  "route": "uniassist",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "30 may exceptional cases – 15 july",
  "link": "https://www.tu-chemnitz.de/informatik/studium/studiengaenge/index.php.en?page=ma_ase",
  "notes": []
 },
 {
  "university": "Technical University of Munich",
  "program": "Data Engineering and Analytics",
  "route": "direct",
  "ielts": "Test requirement listed in the sheet: GRE+6.5",
  "deadline": "31 May",
  "link": "https://www.tum.de/en/studies/degree-programs/detail/detail/StudyCourse/data-engineering-and-analytics-master-of-science-msc/",
  "notes": [
   "Note from the sheet: Uni-Assist VPD is required before applying."
  ]
 },
 {
  "university": "Technical University of Munich",
  "program": "Computational Science and Engineering (CSE)",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "31 May",
  "link": "https://www.tum.de/en/studies/degree-programs/detail/detail/StudyCourse/computational-science-and-engineering-cse-master-of-science-msc/",
  "notes": [
   "Note from the sheet: Uni-Assist VPD is required before applying."
  ]
 },
 {
  "university": "TU Hamburg",
  "program": "Information and Communication Systems",
  "route": "direct",
  "ielts": "English: IELTS 6.5 (listed in the sheet)",
  "deadline": "1 December – 1 March",
  "link": "https://www.tuhh.de/alt/tuhh/education/degree-courses/international-study-programs.html",
  "notes": []
 },
 {
  "university": "Bielefeld University",
  "program": "Intelligent Systems",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "15 July",
  "link": "https://ekvv.uni-bielefeld.de/sinfo/publ/master-as/intsys?lang=EN",
  "notes": []
 },
 {
  "university": "University of Erlangen-Nuremberg (FAU)",
  "program": "Computational Engineering",
  "route": "direct",
  "ielts": "English: listed as \"Both\" in the sheet (IELTS or MOI accepted). Confirm on the program page.",
  "deadline": "12 April – 15 July",
  "link": "https://www.fau.eu/education/degree-programmes/international-degree-programmes/degree-programmes-taught-exclusively-in-english/ce/",
  "notes": [
   "Note from the sheet: online application"
  ]
 },
 {
  "university": "Ruhr University Bochum",
  "program": "Linguistic Data Science",
  "route": "direct",
  "deadline": "15 July",
  "link": "https://studienangebot.rub.de/en/linguistic-data-science/master-1-subject",
  "notes": []
 },
 {
  "university": "TU Berlin",
  "program": "Information Systems Management",
  "route": "uniassist",
  "ielts": "English: IELTS 6 (listed in the sheet)",
  "deadline": "15 May",
  "link": "https://www.tu.berlin/en/studying/study-programs/all-programs-offered/study-course/information-systems-management-wirtschaftsinformatik-m-sc/",
  "notes": []
 },
 {
  "university": "RWTH Aachen University",
  "program": "Software Systems Engineering",
  "route": "direct",
  "ielts": "English: IELTS 6 (listed in the sheet)",
  "deadline": "31 July",
  "link": "https://www.data-science.rwth-aachen.de/cms/Data-Science/Studiengaenge/~bzlvl/M-Sc-Data-Science/lidx/1/",
  "notes": [
   "Note from the sheet: GRE NEEDED"
  ]
 },
 {
  "university": "Otto von Guericke University Magdeburg",
  "program": "Digital Engineering",
  "route": "uniassist",
  "ielts": "English: IELTS 6 (listed in the sheet)",
  "deadline": "7 June",
  "link": "https://www.ovgu.de/unimagdeburg/en/Study/Study+Programmes/Master/Digital+Engineering-p-17626.html",
  "notes": []
 },
 {
  "university": "RWTH Aachen University",
  "program": "Media Informatics",
  "route": "direct",
  "ielts": "English: IELTS 6 (listed in the sheet)",
  "deadline": "15 July",
  "link": "https://www.rwth-aachen.de/go/id/bowk?lidx=1",
  "notes": [
   "Note from the sheet: GRE NEEDED"
  ]
 }
];
