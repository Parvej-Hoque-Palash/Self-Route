/**
 * Erasmus Mundus Joint Masters: program list grouped by field of study.
 * Source: "Erasmus Mundus Joint Masters 2027 guide" (compiled by Muhammad Asad, checked 25-26 Nov 2026).
 * Not an official EU document. Always confirm deadlines, funding and requirements on each program website.
 * Missing field = "Check website".
 */
import type { EmSection } from '../types/study';

export const erasmusMundusSections: EmSection[] = [
 {
  "id": "engineering-technology",
  "name": "Engineering & Technology",
  "programs": [
   {
    "acronym": "AMIR-EM",
    "number": 172,
    "name": "Master Program in Advanced Materials Innovative Recycling AMIR EM",
    "status": "none",
    "deadlines": "29 Jan",
    "scholarship": "No EM scholarships (EIT scholarship call instead)",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027–29",
    "universities": "France (Bordeaux); Spain (UPM); Germany (TU Darmstadt); Belgium (Liège); Portugal (NOVA); Hungary (Miskolc)",
    "links": {
     "official": "https://www.amir-em-master.com/",
     "admissions": "https://www.amir-em-master.com/fees-and-scholarships/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   },
   {
    "acronym": "BIM A+",
    "number": 189,
    "name": "European Master in Building Information Modelling",
    "status": "none",
    "deadlines": "Three calls (first open)",
    "scholarship": "No EM scholarship; consortium scholarships up to €14,000",
    "duration": "1 year",
    "nextIntake": "Oct 2027",
    "universities": "Portugal (Minho); Slovenia (Ljubljana) + partners",
    "requirements": "English-taught",
    "links": {
     "official": "https://bimaplus.org/",
     "admissions": "https://bimaplus.org/application/#key-dates",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=9"
    }
   },
   {
    "acronym": "Bioceb",
    "number": 49,
    "name": "European Master in Biological and Chemical Engineering for a Sustainable Bioeconomy",
    "status": "check",
    "deadlines": "3 Nov 2026 – 19 Jan 2027",
    "nextIntake": "2027",
    "universities": "Finland (Aalto); Belgium (Liège); France (Reims) + partners",
    "links": {
     "official": "https://www.bioceb.eu/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "CNE",
    "number": 17,
    "name": "Chemical Nano-Engineering",
    "status": "scholarship",
    "deadlines": "1 Nov 2026 – 15 Feb 2027",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027",
    "universities": "France (Aix-Marseille); Italy (Tor Vergata Rome); Poland (Wrocław Tech)",
    "requirements": "Science bachelor (chemistry, physics, engineering, materials); IELTS 6.2 or TOEFL iBT 91",
    "links": {
     "official": "https://master-cne.eu/",
     "admissions": "https://master-cne.eu/index.php/application-information",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   },
   {
    "acronym": "CoMEM+",
    "number": 161,
    "name": "Master of Science in Coastal and Marine Engineering and Management",
    "status": "noIntake",
    "deadlines": "Closed",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "None (closed; last intake 2025)",
    "universities": "Norway (NTNU); France; Spain; Italy (5 universities)",
    "requirements": "BSc in coastal/civil/ocean/env. engineering or marine sciences",
    "note": "No longer accepting students",
    "links": {
     "official": "https://www.ntnu.edu/studies/mscomem",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   },
   {
    "acronym": "DENSYS 2.0",
    "number": 91,
    "name": "Decentralised Smart Energy Systems 2.0",
    "status": "scholarship",
    "deadlines": "27 Jan 2027",
    "scholarship": "Yes",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027–29",
    "universities": "France (Lorraine); Sweden (KTH); Italy (PoliTo); Spain (UPC)",
    "links": {
     "official": "https://densys.univ-lorraine.fr/",
     "admissions": "https://densys.univ-lorraine.fr/fees-and-scholarships/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   },
   {
    "acronym": "DREAM",
    "number": 175,
    "name": "European Master in Dynamics of Renewables-based Power Systems",
    "status": "noIntake",
    "deadlines": "No intake",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "No 2026–28 recruitment (per site)",
    "universities": "France (Centrale Nantes); Spain (UPC); Germany (HTW Berlin); Romania (Politehnica Bucharest)",
    "links": {
     "official": "https://master-dream.ec-nantes.fr/",
     "admissions": "https://master-dream.ec-nantes.fr/admission/students/deadlines",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   },
   {
    "acronym": "EESIC",
    "number": 41,
    "name": "Engineering for Environmental Sustainability and International Cooperation",
    "status": "scholarship",
    "deadlines": "Check website (2027–29 call open)",
    "scholarship": "Yes: €1,400/month",
    "tuition": "€8,000/yr",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027–29",
    "universities": "Italy (Trento); Portugal (IST Lisbon); Spain (UPV Valencia)",
    "requirements": "Bachelor 180 ECTS in civil/environmental eng. or related; English B2",
    "links": {
     "official": "https://eesic.eu/",
     "admissions": "https://eesic.eu/admission",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "EMerald",
    "number": 95,
    "name": "EMerald Master in Georesources Engineering",
    "status": "scholarship",
    "deadlines": "28 Feb 2027 (round 1, scholarship)",
    "scholarship": "Yes",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027",
    "universities": "4 EU universities (coordinated by Liège, Belgium)",
    "requirements": "Higher-education diploma; IELTS 6.5 / TOEFL 87 / Duolingo 120",
    "links": {
     "official": "https://www.em-georesources.eu/",
     "admissions": "https://www.emerald.uliege.be/apply-3/apply/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   },
   {
    "acronym": "EMIMEP",
    "number": 98,
    "name": "European Master For Industry in Microwave Electronics and Photonics",
    "status": "scholarship",
    "deadlines": "Check website (scholarship applications from Nov 2026)",
    "scholarship": "Yes (covers the fee)",
    "tuition": "€750/month (non-EU and EU)",
    "duration": "2 years",
    "nextIntake": "2027",
    "universities": "France (Limoges); Italy (Brescia); Spain (Basque Country); Germany (Jena)",
    "links": {
     "official": "https://www.erasmus-mundus.emimep.eu/",
     "admissions": "https://www.erasmus-mundus.emimep.eu/admission-applications/tuition-fees/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   },
   {
    "acronym": "EMINENT",
    "number": 126,
    "name": "European Master on Embedded Intelligence Nanosystems Engineering – from Nanoscale Technologies to Ubiquitous Smart Sensors",
    "status": "check",
    "deadlines": "1 Nov 2026 – 1 Mar 2027",
    "nextIntake": "2027",
    "universities": "Germany (Siegen); Greece (Hellenic Mediterranean); France (Orléans); Lithuania (Vilnius Tech); Portugal (NOVA)",
    "links": {
     "official": "http://eminent-master.eu/",
     "admissions": "https://eminent-master.eu/important-dates/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   },
   {
    "acronym": "EMJM STEPS",
    "number": 24,
    "name": "Erasmus Mundus Joint Master in Sustainable Transportation and Electric Power Systems",
    "status": "check",
    "deadlines": "8 Jan 2027",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "Sep 2027",
    "universities": "Spain (Oviedo); Germany (Kiel); Italy (Sapienza); Portugal (Coimbra)",
    "links": {
     "official": "https://www.emjmdstepsrock.eu/",
     "admissions": "https://www.emjmdstepsrock.eu/tution-fees",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   },
   {
    "acronym": "EMSHIP",
    "number": 119,
    "name": "International Master in Advanced Design of Sustainable Ships and Offshore Structures",
    "status": "scholarship",
    "deadlines": "31 Jan (scholarship); 1 Apr (self-funded with visa); 1 Jun (without visa)",
    "scholarship": "Yes",
    "duration": "2 years (2 × 60 ECTS)",
    "nextIntake": "2027/28 (applications open)",
    "universities": "Belgium; Romania; Germany; France; Portugal; Spain (7 universities)",
    "requirements": "Bachelor 180+ ECTS in mechanical, naval architecture, marine tech or related; IELTS 6.5 (6.0 each)",
    "links": {
     "official": "http://www.emship.eu/",
     "admissions": "https://emship.eu/how-to-apply/#deadlines",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   },
   {
    "acronym": "EMSSE",
    "number": 125,
    "name": "European Master in Sustainable Systems Engineering",
    "status": "scholarship",
    "deadlines": "15 Feb 2027",
    "scholarship": "Yes",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027–29",
    "universities": "France (UTC Compiègne); Italy (Genoa); Spain (UPC); Albania (Polytechnic Tirana)",
    "links": {
     "official": "https://www.emsse.eu/",
     "admissions": "https://emsse.eu/admission-and-scholarships/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   },
   {
    "acronym": "E-PiCo Plus",
    "number": 89,
    "name": "Electric vehicle PropulsIon & COntrol Plus",
    "status": "scholarship",
    "scholarship": "Yes: 20 per year, €1,400/month for 24 months + tuition waiver",
    "tuition": "Non-EU €18,000; EU €9,000 (2 years)",
    "duration": "2 years",
    "nextIntake": "2027 (applications open 1 Nov 2026)",
    "universities": "France (Centrale Nantes); Italy (L'Aquila); Germany (Kiel); Romania (Politehnica Bucharest); Mexico (CINVESTAV)",
    "links": {
     "official": "https://master-epico.ec-nantes.fr/",
     "admissions": "https://master-epico.ec-nantes.fr/english-version/admission/fees-scholarships",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   },
   {
    "acronym": "EU4M",
    "number": 67,
    "name": "Erasmus Mundus Master Course in Mechatronics",
    "status": "scholarship",
    "deadlines": "15 Jan",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027–29",
    "universities": "Spain (Oviedo); Germany (Karlsruhe); France (ENSMM Besançon); HiS",
    "links": {
     "official": "https://www.eu4m.eu/",
     "admissions": "https://www.eu4m.eu/students",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "EU-CORE",
    "number": 82,
    "name": "EUropean master on COntrol of Renewable Energy systems",
    "status": "scholarship",
    "deadlines": "1 Nov 2026 – 31 Jan 2027 (scholarship)",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027",
    "universities": "France (Centrale Nantes); Germany (BTU Cottbus); Croatia (Zagreb)",
    "links": {
     "official": "https://master-eu-core.ec-nantes.fr/",
     "admissions": "https://master-eu-core.ec-nantes.fr/admission/students/fees-scholarships",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   },
   {
    "acronym": "FRP++",
    "number": 178,
    "name": "European Master in Advanced Structural Analysis and Design using Composite Materials",
    "status": "scholarship",
    "deadlines": "31 Jan 2027 (call 1, scholarships); 11 Jun 2027; 15 Jul 2027",
    "scholarship": "Yes (call 1 only)",
    "tuition": "€9,000",
    "duration": "1 year, 60 ECTS",
    "nextIntake": "2027/28",
    "universities": "Portugal (Minho); Spain (Girona); Italy (Naples); France (INSA Toulouse, Toulouse)",
    "requirements": "Engineering bachelor 240 ECTS; IELTS 6.5 / TOEFL iBT 72",
    "links": {
     "official": "https://msc-frp.org/",
     "admissions": "https://msc-frp.org/applications/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   },
   {
    "acronym": "HySET",
    "number": 133,
    "name": "Hydrogen Systems and Enabling Technologies",
    "status": "scholarship",
    "deadlines": "Scholarship round closed 15 Nov",
    "scholarship": "Yes",
    "universities": "Italy (PoliTo, PoliMi); Norway (NTNU); Spain (UPC); Netherlands (TU/e)",
    "links": {
     "official": "https://www.hysetmaster.polito.it/",
     "admissions": "https://hysetmaster.polito.it/self-funded-students",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   },
   {
    "acronym": "IMATEC",
    "number": 151,
    "name": "International Master in Technology and Management for Circular Economy",
    "status": "check",
    "deadlines": "31 Jan 2027",
    "scholarship": "Possibly, depends on funding",
    "duration": "2 years",
    "nextIntake": "13 Sep 2027 (5th cohort)",
    "universities": "Czechia (UCT Prague); Spain (Oviedo); Finland (Åbo Akademi)",
    "requirements": "Science bachelor (180 ECTS) incl. 20 ECTS chemistry, 5 physics, 5 maths",
    "links": {
     "official": "https://imatec-mundus.eu/",
     "admissions": "https://www.imatec-mundus.eu/admissions/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "IMETE-C",
    "number": 177,
    "name": "International Masters in Environmental Technology and Engineering – Consolidation phase",
    "status": "none",
    "deadlines": "15 Mar 2027",
    "scholarship": "No (reduced fee offered)",
    "duration": "2 years (4 semesters)",
    "nextIntake": "2027–29 (self-funded)",
    "universities": "Czechia (UCT Prague); Netherlands (IHE Delft); Belgium (Ghent)",
    "links": {
     "official": "https://www.imete.eu/",
     "admissions": "https://www.imete.eu/applications-and-scholarships",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   },
   {
    "acronym": "IMFSE",
    "number": 156,
    "name": "International Master of Science in Fire Safety Engineering",
    "status": "scholarship",
    "deadlines": "1 Feb (scholarship); 1 Apr (self-funded, visa); 1 Jun (no visa)",
    "scholarship": "Yes",
    "duration": "2 years",
    "universities": "Belgium (Ghent); Sweden (Lund); UK (Edinburgh) + partners (11 in total)",
    "links": {
     "official": "https://imfse.be/",
     "admissions": "https://imfse.be/deadlines",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "IMLEX",
    "number": 76,
    "name": "Erasmus Mundus - Master of Science in Imaging and Light in Extended Reality",
    "status": "scholarship",
    "deadlines": "Dec–Jan each year",
    "scholarship": "Yes, full scholarship with monthly allowance",
    "tuition": "Non-EU €9,000/yr; EU none",
    "nextIntake": "2027",
    "universities": "Finland (Eastern Finland); France (Saint-Étienne); Belgium (KU Leuven); Japan (Toyohashi Tech)",
    "requirements": "Bachelor in IT, CS, electrical eng., photonics or related",
    "links": {
     "official": "https://imlex.org/",
     "admissions": "https://www.imlex.org/fees-and-scholarships/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "iPSRS",
    "number": 78,
    "name": "Intelligent Photonics for Security Reliability Sustainability and Safety",
    "status": "scholarship",
    "deadlines": "7 Feb (applications from 21 Oct)",
    "scholarship": "Yes: €1,400/month",
    "nextIntake": "2027",
    "universities": "France (Saint-Étienne, UPEC Créteil); Finland (Eastern Finland); Lithuania (Vilnius)",
    "links": {
     "official": "https://www.master-photonics4security.eu/",
     "admissions": "https://master-photonics4security.eu/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "JEMARO",
    "number": 180,
    "name": "JAPAN-EUROPE MASTER ON ADVANCED ROBOTICS",
    "status": "scholarship",
    "scholarship": "Yes",
    "duration": "2 years",
    "universities": "France (Centrale Nantes); Japan (Keio); Italy (Genoa); Poland (Warsaw Tech)",
    "links": {
     "official": "https://jemaro.ec-nantes.fr/",
     "admissions": "https://jemaro.ec-nantes.fr/english-version/admission-1",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   },
   {
    "acronym": "MBUILD",
    "number": 170,
    "name": "Master Degree in Sustainable Design, Construction and Management of the Built Environment",
    "status": "none",
    "deadlines": "31 Jan 2027",
    "scholarship": "No (self-funded only this call)",
    "nextIntake": "2027",
    "universities": "Portugal (Porto) + partners",
    "links": {
     "official": "http://www.mbuild.eu/",
     "admissions": "https://www.up.pt/mbuild/web/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   },
   {
    "acronym": "MESD",
    "number": 141,
    "name": "Master in Membrane Engineering for Sustainable Development",
    "status": "check",
    "deadlines": "Check website (last: 28 Jan 2026)",
    "scholarship": "Yes (automatic for all applicants)",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "Check website (site shows 2026–28, closed)",
    "universities": "France (Montpellier, Toulouse); Czechia (UCT Prague); Portugal (NOVA); Spain (Zaragoza); Netherlands (Twente); Sweden (Lund)",
    "requirements": "Bachelor in chemistry, physics, materials or chemical eng.; English B2 (IELTS 6.5 / TOEFL iBT 90)",
    "note": "Info may be outdated",
    "links": {
     "official": "https://mesd.edu.umontpellier.fr/",
     "admissions": "https://mesd.edu.umontpellier.fr/how-to-apply/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "META 4.0",
    "number": 129,
    "name": "Manufacturing 4.0 by intElligent and susTAinable technologies - META 4.0",
    "status": "scholarship",
    "deadlines": "15 Nov – 15 Feb",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "Sep 2027",
    "universities": "France; Slovenia; Norway; Germany; Italy (6 universities)",
    "requirements": "Bachelor 180 ECTS in mechanics, mech. eng., materials or mechatronics; English B2 (IELTS/TOEFL/TOEIC)",
    "links": {
     "official": "https://www.master-meta4-0.eu/",
     "admissions": "https://www.master-meta4-0.eu/application/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   },
   {
    "acronym": "MINDER",
    "number": 8,
    "name": "Master in Nuclear Decommissioning and Environmental Remediation",
    "status": "check",
    "note": "Page loads but shows no readable text; check it yourself",
    "links": {
     "official": "https://www.up.pt/minder/web/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   },
   {
    "acronym": "MS2",
    "number": 93,
    "name": "Mechanics of Sustainable Materials and Structures",
    "status": "check",
    "deadlines": "Each year: 1 Jan – 15 Jul (non-EU); 1 Jan – 15 Oct (EU)",
    "scholarship": "15 merit-based fee waivers per year (no EM mention)",
    "tuition": "Non-EU €13,600; EU €7,600 (total)",
    "duration": "2 years, 120 ECTS",
    "universities": "Germany (TU Dortmund); Italy (Trento); France (Centrale Nantes)",
    "requirements": "Civil engineering degree (or equivalent); English B2",
    "links": {
     "official": "https://www.ms2master.com/",
     "admissions": "https://www.ms2master.com/how-to-apply",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   },
   {
    "acronym": "MULTIPHASE",
    "number": 99,
    "name": "Multiphase Systems for Sustainable Engineering",
    "status": "scholarship",
    "deadlines": "31 Jan 2027",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027–29 (open since 16 Nov 2026)",
    "universities": "France (Mines Saint-Étienne); Italy (PoliTo); Germany (TUM)",
    "links": {
     "official": "https://www.multiphase-master.eu/",
     "admissions": "https://multiphase-master.eu/apply-multiphase/important-dates",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   },
   {
    "acronym": "NORISK",
    "number": 107,
    "name": "International Masters in Risk Assessment and Management of Civil Infrastructures",
    "status": "check",
    "scholarship": "Yes, up to €25,800",
    "tuition": "€9,000",
    "duration": "1 year, 60 ECTS (site)",
    "nextIntake": "Check website (site shows 2024/25)",
    "note": "Info may be outdated",
    "links": {
     "official": "https://msc-norisk.org/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   },
   {
    "acronym": "PROMISE",
    "number": 163,
    "name": "Erasmus Mundus Joint Master in Sustainable Mineral and Metal Processing Engineering",
    "status": "check",
    "deadlines": "Check website (2026 intake cancelled; no 2027 date yet)",
    "scholarship": "Yes: €1,400/month for 24 months",
    "nextIntake": "Next call expected autumn 2027",
    "universities": "Finland (Oulu); Croatia (Zagreb); Austria (Leoben); Chile (Santa María)",
    "links": {
     "official": "https://www.master-promise.eu/",
     "admissions": "https://www.master-promise.eu/scholarships-fees/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   },
   {
    "acronym": "RADMEP",
    "number": 33,
    "name": "Radiation and its Effects on MicroElectronics and Photonics Technologies",
    "status": "scholarship",
    "deadlines": "9 Feb 2027",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027",
    "universities": "Finland (Jyväskylä); Belgium (KU Leuven, Ghent, VUB); France (Saint-Étienne, Montpellier)",
    "links": {
     "official": "https://master-radmep.org/",
     "admissions": "https://master-radmep.org/deadlines/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   },
   {
    "acronym": "REM Plus Plus",
    "number": 37,
    "name": "Renewable Energy in the Marine environment",
    "status": "scholarship",
    "deadlines": "Eligibility 23 Nov – 29 Jan; scholarship 16 Feb – 15 Mar; self-funded 15 May",
    "scholarship": "Yes, 15 scholarships",
    "duration": "2 years",
    "nextIntake": "2027–29 (applications open 23 Nov 2026)",
    "universities": "Spain (UPV/EHU); Ireland (UCC); Italy (PoliTo); France (Centrale Nantes)",
    "links": {
     "official": "https://master-remplus2.eu/",
     "admissions": "https://master-remplus2.eu/application-and-selection-timeline/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   },
   {
    "acronym": "RESCO",
    "number": 27,
    "name": "Renewable Energy and Sustainable COnstruction, RESCO",
    "status": "scholarship",
    "deadlines": "Feb 2027 (scholarship; portal opens 16 Nov 2026)",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027",
    "universities": "Hungary (BME); Spain (A Coruña); Portugal (Minho); France (INSA)",
    "links": {
     "official": "http://resco-master.eu/",
     "admissions": "https://resco-master.eu/admission/deadlines/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   },
   {
    "acronym": "SARENA",
    "number": 100,
    "name": "Safe and Reliable Nuclear Applications",
    "status": "scholarship",
    "deadlines": "Usually Oct – Feb",
    "scholarship": "Yes",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027",
    "universities": "France (IMT Atlantique); Spain (UPM); Finland (LUT); Slovenia (Ljubljana)",
    "requirements": "Nuclear, engineering or science degree; taught in English",
    "links": {
     "official": "https://www.imt-atlantique.fr/en/study/masters/emjmd/sarena",
     "admissions": "https://www.imt-atlantique.fr/en/study/masters/emjmd/sarena/fees-scholarship",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   },
   {
    "acronym": "SMACCs",
    "number": 97,
    "name": "MSc in Smart Cities and Communities",
    "status": "scholarship",
    "deadlines": "1 Feb 2027 (scholarship); 30 Apr 2027 (self-funded, visa); 8 Jun 2027 (no visa)",
    "scholarship": "Yes",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "Sep 2027 (scholarship applications open late Nov 2026)",
    "universities": "Belgium (Mons); Greece (Intl Hellenic Univ.); Spain (Basque Country); Finland (Vaasa)",
    "links": {
     "official": "https://www.smaccs.eu/",
     "admissions": "https://www.smaccs.eu/admissions/deadlines/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   },
   {
    "acronym": "SSI2",
    "number": 7,
    "name": "Joint International Master in Semiconductor ChipS Integration and Innovation",
    "status": "scholarship",
    "deadlines": "10 Jan (scholarship + non-EU); 15 Apr (self-funded EU)",
    "scholarship": "Yes",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027",
    "universities": "Finland (Aalto); Norway (USN); Hungary (BME)",
    "links": {
     "official": "https://ssi-master.eu/",
     "admissions": "https://ssi-master.eu/fees-and-scholarships/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   },
   {
    "acronym": "STRAINS",
    "number": 16,
    "name": "European master in Advanced Solid Mechanics",
    "status": "scholarship",
    "deadlines": "Check website (call opens autumn 2026)",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027–29",
    "universities": "France; Greece; Belgium; Italy; Poland",
    "requirements": "English",
    "links": {
     "official": "https://www.master-strains.eu/",
     "admissions": "https://www.master-strains.eu/fees-scholarship",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   },
   {
    "acronym": "Sus2BioEng",
    "number": 165,
    "name": "Sustainable Biomass and Bioproducts Engineering",
    "status": "none",
    "scholarship": "No (EM scholarships ended after 2025/26; NAWA grant 2,250 PLN/month for 15 months)",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027/28",
    "universities": "Poland (Wrocław Tech); Spain (Castilla-La Mancha); Finland (LUT)",
    "links": {
     "official": "https://emjm-sbbe.eu/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   },
   {
    "acronym": "TERRA",
    "number": 30,
    "name": "European Masters in Earthen Architecture and Construction",
    "status": "scholarship",
    "deadlines": "15 Jan 2027 (1st call, scholarships); 15 Apr and 15 Jun 2027",
    "scholarship": "Yes (first call only)",
    "tuition": "€9,000",
    "nextIntake": "2027/28",
    "universities": "Portugal (Minho); Spain (UPV Valencia); France (ENTPE); Italy (Florence)",
    "requirements": "Civil engineering or architecture degree (240 ECTS); IELTS 6.5 / TOEFL iBT 72",
    "links": {
     "official": "https://msc-terra.org/",
     "admissions": "https://msc-terra.org/applications/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   },
   {
    "acronym": "TFMASA",
    "number": 31,
    "name": "Transfers-Fluids-Materials Aeronautical Sustainable Applications",
    "status": "check",
    "deadlines": "1 Sep – 1 Dec 2026",
    "nextIntake": "2027–29",
    "universities": "France (Bordeaux); Germany (BTU Cottbus); Belgium (UCLouvain)",
    "links": {
     "official": "https://tfmasa.com/",
     "admissions": "https://tfmasa.com/key-dates-admission/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   }
  ]
 },
 {
  "id": "computing-ai-data",
  "name": "Computing, AI & Data",
  "programs": [
   {
    "acronym": "CoDaS",
    "number": 102,
    "name": "Communications Engineering and Data Science",
    "status": "scholarship",
    "deadlines": "5 Jan 2027",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027",
    "universities": "Germany (TU Braunschweig); France (Grenoble INP); Spain (UPC); Finland (Aalto); Portugal (IST Lisbon)",
    "links": {
     "official": "https://www.unite-codas-master.eu/",
     "admissions": "https://www.unite-codas-master.eu/admission.html#schedule",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   },
   {
    "acronym": "CyberMACS",
    "number": 146,
    "name": "Master of Applied Cybersecurity",
    "status": "check",
    "universities": "Türkiye (Kadir Has) + partners",
    "note": "Site has little information",
    "links": {
     "official": "http://cybermacs.eu/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "CYBERSURE",
    "number": 35,
    "name": "Master's Programme in Cybersecurity and Assurance",
    "status": "scholarship",
    "deadlines": "16 Nov 2026 – 4 Jan 2027",
    "scholarship": "Yes, 50+",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027",
    "universities": "Norway (NTNU); Finland (Aalto); Sweden (KTH); Denmark (DTU); Estonia (Tartu); France (EURECOM); Austria (TU Graz)",
    "links": {
     "official": "https://www.cybersure-master.eu/",
     "admissions": "https://www.cybersure-master.eu/scholarships-and-fees",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   },
   {
    "acronym": "CYBERUS",
    "number": 174,
    "name": "Erasmus Mundus Joint Master in Cybersecurity",
    "status": "scholarship",
    "deadlines": "31 Mar 2027",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027",
    "universities": "France (Bretagne Sud); Luxembourg; Belgium (ULB); Estonia",
    "links": {
     "official": "https://cyberus.univ-ubs.fr/en/index.html",
     "admissions": "https://master-cyberus.eu/admission/schedule-and-selection-process",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   },
   {
    "acronym": "DEAI",
    "number": 36,
    "name": "Data Engineering and Artificial Intelligence",
    "status": "scholarship",
    "scholarship": "Yes: €1,400/month",
    "tuition": "Non-EU €9,000/yr; EU €4,500/yr",
    "duration": "2 years, 120 ECTS",
    "universities": "Belgium (ULB); Spain (UPC); Austria (TU Wien); France (Lyon 1); Italy (Padova)",
    "requirements": "Bachelor 180 ECTS in computer science; English B2",
    "links": {
     "official": "https://deai.ulb.be/",
     "admissions": "https://deai.ulb.be/home/students/tuition-fees-scholarships/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   },
   {
    "acronym": "EDISS",
    "number": 32,
    "name": "Erasmus Mundus Joint Master Programme on the Engineering of Data-intensive Intelligent Software Systems",
    "status": "scholarship",
    "deadlines": "25 Feb – 11 Mar 2027 (scholarships); 6–15 Apr 2027 (self-funded)",
    "scholarship": "Yes: €1,400/month + fees covered (€51,600 over 2 years)",
    "tuition": "€9,000/yr (all students)",
    "nextIntake": "Aug 2027 (intake 7)",
    "universities": "Finland (Åbo Akademi) + partners",
    "requirements": "Bachelor in CS, software eng. or applied maths; TOEFL or IELTS",
    "links": {
     "official": "https://www.master-ediss.eu/",
     "admissions": "https://www.master-ediss.eu/scholarship/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   },
   {
    "acronym": "EMAI",
    "number": 135,
    "name": "Erasmus Mundus Joint Master In Artificial Intelligence",
    "status": "check",
    "deadlines": "2 Feb 2027 (fee-waiver candidates)",
    "scholarship": "Tuition fee waivers",
    "nextIntake": "2027 (5th cohort)",
    "universities": "Spain (Pompeu Fabra) + partners",
    "links": {
     "official": "https://emai-master.eu/",
     "admissions": "https://www.upf.edu/web/emai/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   },
   {
    "acronym": "EMLDS",
    "number": 64,
    "name": "European Master in Linguistic Data Science",
    "status": "scholarship",
    "deadlines": "29 Jan 2027",
    "scholarship": "Yes",
    "nextIntake": "2027–29",
    "universities": "Portugal (NOVA Lisbon) + partners",
    "links": {
     "official": "https://emlds.fcsh.unl.pt/",
     "admissions": "https://emlds.fcsh.unl.pt/whentoapply/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "IPCVai",
    "number": 111,
    "name": "Image Processing and Computer Vision ai",
    "status": "scholarship",
    "deadlines": "2 Feb 2027",
    "scholarship": "Yes",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027–29",
    "universities": "Hungary (PPKE Budapest); Spain (UAM Madrid); France (Bordeaux)",
    "requirements": "Taught in English",
    "links": {
     "official": "http://ipcv.eu/",
     "admissions": "https://ipcv.eu/application-and-selection/application/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   },
   {
    "acronym": "MULTICOM",
    "number": 46,
    "name": "Data Science of Human Multimodal Communication: European and International Joint Masters Degree",
    "status": "scholarship",
    "scholarship": "Yes: 10–15 per edition, €1,400/month",
    "tuition": "About €17,000/yr (€34,000 total)",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027 (applications from ~1 Nov 2026)",
    "universities": "Spain (Murcia); Sweden (Lund); Germany (Erlangen-Nürnberg)",
    "requirements": "Excellent English; basic quantitative skills",
    "links": {
     "official": "https://multicom-em.eu/",
     "admissions": "https://multicom-em.eu/costs-and-financial-aid/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "SITeS-JM",
    "number": 121,
    "name": "Sustainable Information Technologies for Societies Joint Masters",
    "status": "check",
    "deadlines": "2 Dec 2026 – 2 Feb 2027 (best by 15 Jan)",
    "tuition": "Check website (self-funded pay first semester)",
    "duration": "2 years",
    "nextIntake": "Sep 2027",
    "universities": "Estonia (Tallinn); Portugal (Lusófona); Finland (Tampere)",
    "links": {
     "official": "https://aissprogram.eu/",
     "admissions": "https://aissprogram.eu/participation-costs/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   }
  ]
 },
 {
  "id": "natural-sciences-maths",
  "name": "Natural Sciences & Maths",
  "programs": [
   {
    "acronym": "BIOPHAM",
    "number": 34,
    "name": "Bio and Pharmaceutical Materials Science",
    "status": "scholarship",
    "deadlines": "1 Feb 2027 (opened 1 Nov 2026)",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027 (call opens 1 Nov 2026)",
    "universities": "France (Lille); Poland (Silesia); Spain (UPC); Italy (Pisa)",
    "requirements": "Taught in English",
    "links": {
     "official": "https://www.master-biopham.eu/",
     "admissions": "https://www.master-biopham.eu/apply/apply",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   },
   {
    "acronym": "ChEMoinformaticsplus",
    "number": 167,
    "name": "ChEMoinformaticsplus - Artificial Intelligence in Chemistry",
    "status": "scholarship",
    "deadlines": "15 Mar 2027",
    "scholarship": "Yes: about 20, €1,400/month",
    "duration": "2 years",
    "nextIntake": "2027–29",
    "universities": "France (Strasbourg, Paris Cité); Portugal (NOVA); Italy (Milan); Slovenia (Ljubljana); Israel (Bar-Ilan); Ukraine (Kyiv)",
    "links": {
     "official": "https://masterchemoinfo.u-strasbg.fr/",
     "admissions": "https://masterchemoinfo.u-strasbg.fr/en/application/scolarships",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   },
   {
    "acronym": "EACH",
    "number": 58,
    "name": "Excellence in Analytical Chemistry",
    "status": "check",
    "duration": "2 years",
    "universities": "Estonia (Tartu) + partners",
    "note": "Site looks outdated (shows 2021 intake)",
    "links": {
     "official": "https://www.analyticalchemistry.eu/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "EMMNano",
    "number": 186,
    "name": "Erasmus Mundus Master Nanoscience and Nanotechnology",
    "status": "check",
    "deadlines": "Check website (last: 31 Jan 2026 non-EU; 31 May 2026 EU)",
    "scholarship": "Yes",
    "duration": "2 years, 120 ECTS",
    "universities": "Belgium (KU Leuven); Sweden (Chalmers); France (Grenoble Alpes); Germany (TU Dresden); Spain (Barcelona)",
    "requirements": "IELTS or TOEFL",
    "links": {
     "official": "http://www.emm-nano.org/",
     "admissions": "https://www.emm-nano.org/how-to-apply/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=9"
    }
   },
   {
    "acronym": "EUROPHOTONICS",
    "number": 120,
    "name": "EUROPHOTONICS",
    "status": "scholarship",
    "scholarship": "Yes",
    "duration": "2 years",
    "universities": "France (Aix-Marseille); Germany (KIT); Spain (Barcelona); Finland (Tampere); Lithuania (Vilnius) + non-EU partners",
    "requirements": "Entry at M1 or M2 level by diploma",
    "links": {
     "official": "http://www.europhotonics.org/wordpress/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   },
   {
    "acronym": "FAMEAIS",
    "number": 148,
    "name": "Functional Advanced Materials Engineering with Artificial Intelligence for Sustainability",
    "status": "none",
    "scholarship": "No",
    "tuition": "€4,000/yr (all students)",
    "universities": "Belgium (UCLouvain, Liège); France (Grenoble); Germany (Darmstadt, Augsburg); Portugal (Aveiro)",
    "links": {
     "official": "https://www.fame-master.eu/",
     "admissions": "https://www.fame-master.eu/admissions/tuition-fees-scholarships/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "GREENANO",
    "number": 117,
    "name": "Joint Master's in Nanomaterials for Green and Digital Transitions",
    "status": "scholarship",
    "scholarship": "Yes: full grant €1,400/month; partial = tuition waiver",
    "duration": "2 years",
    "nextIntake": "2027 (applications open 15 Oct 2026)",
    "universities": "France (Lorraine); Italy (Tor Vergata, ISM-CNR); Slovenia (Jožef Stefan)",
    "links": {
     "official": "https://www.greenanomaster.eu/",
     "admissions": "https://www.greenanomaster.eu/fees-and-scholarships",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   },
   {
    "acronym": "IBISA",
    "number": 4,
    "name": "Innovative Bioinspired Materials for Sustainable Applications",
    "status": "check",
    "duration": "2 years",
    "universities": "Spain (Cantabria); Poland (Poznań Tech); Italy (Catania) + 3 partners",
    "links": {
     "official": "https://put.poznan.pl/en",
     "admissions": "https://ibisa.unican.es/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   },
   {
    "acronym": "IMAGING",
    "number": 106,
    "name": "Erasmus Mundus Joint Master Programme in Imaging",
    "status": "check",
    "deadlines": "Round 1: 23 Nov 2026 – 12 Jan 2027 (all applicants); round 2 for EU/EEA only",
    "duration": "2 years",
    "nextIntake": "2027",
    "universities": "3 universities",
    "links": {
     "official": "https://www.emjm-imaging.eu/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   },
   {
    "acronym": "IMAPP",
    "number": 137,
    "name": "International Master of Advanced Methods in Particle Physics",
    "status": "scholarship",
    "deadlines": "15 May 2027 (non-EU)",
    "scholarship": "Yes",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "Sep 2027",
    "universities": "France (Clermont Auvergne); Germany (TU Dortmund); Italy (Bologna)",
    "requirements": "English",
    "links": {
     "official": "https://imapp.eu/",
     "admissions": "https://imapp.eu/how-to-apply/application-timeline-2027-2028/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   },
   {
    "acronym": "i-MESC",
    "number": 108,
    "name": "Interdisciplinarity in Materials for Energy Storage and Conversion",
    "status": "check",
    "deadlines": "9 Nov 2026 – 26 Jan 2027",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027–29",
    "universities": "France (Amiens, Toulouse); Poland (Warsaw Tech); Spain (UPV/EHU); Slovenia (Ljubljana); USA (Drexel); Australia (Deakin)",
    "links": {
     "official": "https://i-mesc.eu/",
     "admissions": "https://i-mesc.eu/application/student",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   },
   {
    "acronym": "InterMaths",
    "number": 53,
    "name": "Interdisciplinary Mathematics",
    "status": "scholarship",
    "deadlines": "17 Feb 2027 (scholarship)",
    "scholarship": "Yes: 18 full scholarships, €33,600",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027",
    "universities": "Italy (L'Aquila); Austria (TU Wien); France (Côte d'Azur); Germany (TUHH Hamburg); Spain (UAB Barcelona)",
    "links": {
     "official": "https://www.intermaths.eu/erasmus-mundus",
     "admissions": "https://www.intermaths.eu/apply",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "LASCALA",
    "number": 43,
    "name": "Large Scale Accelerators and Lasers",
    "status": "scholarship",
    "deadlines": "17 Feb 2027 (scholarship); 30 Apr 2027 (self-funded)",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027–29",
    "universities": "France (Paris-Saclay); Italy (Sapienza); Spain (Salamanca); Sweden (Lund); Hungary (Szeged)",
    "links": {
     "official": "https://www.master-lascala.eu/",
     "admissions": "https://www.master-lascala.eu/apply/application-procedure",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "MaMaSELF",
    "number": 138,
    "name": "Master in Materials Science powEred by Large-Scale Facilities",
    "status": "scholarship",
    "deadlines": "Feb 2027 (non-EU); Mar 2027 (EU); May 2027 (unfunded)",
    "scholarship": "Yes (mobility scholarships)",
    "tuition": "Non-EU €6,000/yr; EU €3,000/yr",
    "duration": "2 years",
    "nextIntake": "2027–29",
    "universities": "France; Germany; Italy; Poland (6 universities)",
    "requirements": "Bachelor 180 ECTS in physics, chemistry, materials or related; TOEFL iBT 80 / IELTS 6.5 / Cambridge CAE",
    "links": {
     "official": "https://www.mamaself.eu/",
     "admissions": "https://www.mamaself.eu/admission",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   },
   {
    "acronym": "MASS",
    "number": 171,
    "name": "Master in Astrophysics and Space Science",
    "status": "check",
    "deadlines": "Check website (last: 14 Feb 2025)",
    "scholarship": "Yes: about 15 per edition, €1,400/month",
    "tuition": "€6,250 per semester",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "Check website (site shows Sep 2025)",
    "universities": "Italy (Tor Vergata Rome); France (Côte d'Azur); Germany (Bremen); Serbia (Belgrade)",
    "requirements": "English",
    "note": "Info may be outdated",
    "links": {
     "official": "https://www.master-mass.eu/",
     "admissions": "https://www.master-mass.eu/scholarship/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   },
   {
    "acronym": "MATHS-DISC",
    "number": 69,
    "name": "Mathematical Modelling, Simulation and Data Science for Industrial and Societal Challenges",
    "status": "scholarship",
    "deadlines": "26 Feb 2027 (main round); 2nd round May–Jun 2027",
    "scholarship": "Yes",
    "duration": "2 years, 120 ECTS",
    "universities": "Italy (Verona); Germany (Wuppertal); Ukraine (KPI Kyiv); Lithuania; France (Grenoble Alpes)",
    "requirements": "180+ ECTS degree in maths or related (GPA 75%+); IELTS 6.5 / TOEFL iBT 80 / Cambridge C1",
    "links": {
     "official": "https://mathsdisc.eu/",
     "admissions": "https://www.mathsdisc.eu/admission/how-to-apply/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "MICROSCOM",
    "number": 3,
    "name": "Erasmus Mundus Joint Master Degree in Advanced Microscopy with Artificial Intelligence",
    "status": "check",
    "deadlines": "Feb–May 2027",
    "scholarship": "Only if it becomes an EM Joint Master (up to 20/intake)",
    "tuition": "Non-EU €24,000/yr; EU €9,000/yr",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "Sep 2027",
    "universities": "Ireland (UCD); Spain (UCLM); UK (Glasgow)",
    "requirements": "STEM bachelor; English B2",
    "links": {
     "official": "https://microscom.eu/",
     "admissions": "https://microscom.eu/fees-scholarships",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   },
   {
    "acronym": "NucPhys",
    "number": 48,
    "name": "Joint European Master Degree in Nuclear Physics",
    "status": "check",
    "deadlines": "15 Jan 2027",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027–29",
    "universities": "Spain (Seville, Barcelona, Complutense); France (Caen); Italy (Padova, Catania)",
    "links": {
     "official": "https://www.emm-nucphys.eu/",
     "admissions": "https://www.emm-nucphys.eu/en/application-admission/fees-funding",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "QuanTEEM plus",
    "number": 1,
    "name": "Quantum Technologies and Engineering Erasmus Mundus Master Plus",
    "status": "scholarship",
    "deadlines": "25 Jan – 4 Apr 2027",
    "scholarship": "Yes: about 20, €1,400/month",
    "duration": "2 years",
    "universities": "France (UBE); Germany (RPTU); Denmark (Aarhus)",
    "requirements": "Science bachelor 180 ECTS (strong physics); English certificate",
    "links": {
     "official": "https://www.quanteem.eu/",
     "admissions": "https://www.quanteem.eu/registration/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   },
   {
    "acronym": "QUARMEN",
    "number": 169,
    "name": "QUAntum Research Master-level Education Network",
    "status": "none",
    "deadlines": "31 Mar 2027",
    "scholarship": "No (none for 2027–29)",
    "duration": "2 years",
    "nextIntake": "2027–29",
    "universities": "France (Paris-Saclay); Italy (Sapienza); Portugal (Porto); Canada (Toronto)",
    "links": {
     "official": "http://www.master-quarmen.eu/",
     "admissions": "https://master-quarmen.eu/apply/application-procedure",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   },
   {
    "acronym": "SERP",
    "number": 84,
    "name": "Erasmus Mundus Joint Master's programme in Surface, Electro, Radiation, and Photo-chemistry",
    "status": "check",
    "deadlines": "12 Feb 2027",
    "duration": "2 years",
    "nextIntake": "2027–29",
    "universities": "France (Paris-Saclay); Italy (Genoa); Poland (Adam Mickiewicz); Portugal (Porto); Canada (McGill)",
    "links": {
     "official": "https://master-serp.com/",
     "admissions": "https://master-serp.com/apply/application-procedure",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   },
   {
    "acronym": "SuCat",
    "number": 38,
    "name": "Sustainable Catalysis",
    "status": "check",
    "deadlines": "19 Feb 2027",
    "duration": "2 years",
    "nextIntake": "2027–29",
    "universities": "Portugal (Aveiro); France (Poitiers); Italy (Padova); Spain (Rovira i Virgili)",
    "requirements": "Bachelor 180+ ECTS in chemistry or related; English B2",
    "links": {
     "official": "https://www.master-sucat.eu/",
     "admissions": "https://www.master-sucat.eu/how-to-apply/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   },
   {
    "acronym": "TCCM",
    "number": 85,
    "name": "Theoretical Chemistry and Computational Modeling",
    "status": "scholarship",
    "scholarship": "Yes (scholarships page)",
    "nextIntake": "2027/28 (booklet published)",
    "note": "Homepage has little text; see the 2027/28 booklet",
    "links": {
     "official": "https://www.emtccm.org/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   }
  ]
 },
 {
  "id": "life-sciences-health",
  "name": "Life Sciences & Health",
  "programs": [
   {
    "acronym": "EMABG",
    "number": 59,
    "name": "European Master in Animal Biodiversity and Genomics",
    "status": "scholarship",
    "deadlines": "15 Jan 2027",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "3rd intake (2027)",
    "universities": "Germany (Göttingen); Netherlands (Wageningen); Austria (BOKU Vienna); Sweden (SLU Uppsala); Norway (NMBU); France (AgroParisTech)",
    "requirements": "Taught in English",
    "links": {
     "official": "https://www.emabg.eu/",
     "admissions": "https://www.emabg.eu/application/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "EMMaH",
    "number": 132,
    "name": "Euro-Asian Joint Master Programme in Medical Technology and Healthcare Business",
    "status": "check",
    "deadlines": "21 Feb",
    "duration": "2 years (24 months)",
    "nextIntake": "2027 (2nd round opens 20 Nov)",
    "universities": "France (Lille); Portugal (Porto); Germany (Hamburg); Taiwan (Taipei)",
    "requirements": "Degree in engineering, biology or health sciences (or work experience); English B2",
    "links": {
     "official": "https://master-emmah.eu/",
     "admissions": "https://master-emmah.eu/study-grants",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   },
   {
    "acronym": "EMMBIOME",
    "number": 131,
    "name": "Erasmus Mundus Master in Biomedical Engineering",
    "status": "check",
    "deadlines": "Check website (last: 6 Mar 2026)",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "Check website (site shows Aug 2026)",
    "universities": "Serbia (Kragujevac); Greece (Patras); Romania (Grigore T. Popa, Iași)",
    "note": "Info may be outdated",
    "links": {
     "official": "http://www.emmbiome.eu/",
     "admissions": "https://emmbiome.eu/important-dates/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   },
   {
    "acronym": "EMOTION",
    "number": 110,
    "name": "European Master of Science in Skin Health and Care",
    "status": "scholarship",
    "deadlines": "31 Jan",
    "scholarship": "Yes",
    "duration": "2 years",
    "universities": "Italy (Piemonte Orientale); Spain (Miguel Hernández); Belgium (Namur)",
    "links": {
     "official": "http://www.emotion-master.eu/",
     "admissions": "https://www.emotion-master.eu/application/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   },
   {
    "acronym": "EMPHID",
    "number": 118,
    "name": "Erasmus Mundus Joint Master Degree on Public Health in Disaster",
    "status": "check",
    "deadlines": "1 Oct – 31 Dec 2026",
    "nextIntake": "2027",
    "universities": "Spain (Oviedo); Sweden (Karolinska); Cyprus (Nicosia)",
    "links": {
     "official": "https://masterpublichealthdisasters.eu/",
     "admissions": "https://masterpublichealthdisasters.eu/tuition-fees-and-scholarships/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   },
   {
    "acronym": "EPH Plus",
    "number": 63,
    "name": "Europubhealth+ | European Master in Public Health",
    "status": "scholarship",
    "deadlines": "8 Jan 2027 (EM scholarship); 24 Mar 2027 (self-funded)",
    "scholarship": "Yes",
    "duration": "2 years",
    "universities": "Ireland (UCD); France (EHESP, Bordeaux); Spain (Granada); Belgium (Liège); Netherlands (Maastricht); Poland (Kraków); UK (Sheffield)",
    "requirements": "Language test required",
    "links": {
     "official": "https://www.europubhealth.org/",
     "admissions": "https://www.europubhealth.org/applications/application-procedure/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "HYGIEIA",
    "number": 75,
    "name": "Health and Wellbeing across the Lifespan",
    "status": "scholarship",
    "deadlines": "15 Feb 2027 (open 16 Nov 2026)",
    "scholarship": "Yes: 16 per intake, €1,400/month + tuition waiver",
    "tuition": "€4,500 per semester",
    "duration": "2 years",
    "nextIntake": "2027–29",
    "universities": "Portugal (Lusófona); Serbia (Belgrade); Spain (Balearic Islands)",
    "requirements": "Degree (EQF 6+) in health or life sciences; English test",
    "links": {
     "official": "https://www.hygieiamaster.eu/",
     "admissions": "https://www.hygieiamaster.eu/admission",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "IDOH+",
    "number": 181,
    "name": "Infectious Diseases and One Health",
    "status": "check",
    "deadlines": "Dec 2026 – Jan 2027",
    "duration": "2 years",
    "nextIntake": "Sep 2027",
    "universities": "France (Tours); Spain (Barcelona); Germany (Hannover)",
    "note": "Same website as IDOH Next (no. 14)",
    "links": {
     "official": "http://infectious-diseases-one-health.eu/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=9"
    }
   },
   {
    "acronym": "IDOH Next",
    "number": 14,
    "name": "Master in Infectious Diseases and One Health-IDOHNext",
    "status": "check",
    "deadlines": "Dec 2026 and Jan 2027",
    "duration": "2 years",
    "nextIntake": "Sep 2027",
    "universities": "France (Tours); Spain (Barcelona); Germany (Hannover)",
    "links": {
     "official": "https://www.infectious-diseases-one-health.eu/",
     "admissions": "https://www.infectious-diseases-one-health.eu/programme/finances/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   },
   {
    "acronym": "IMAgein",
    "number": 70,
    "name": "International Master degree on the biology of Ageing",
    "status": "scholarship",
    "deadlines": "6 Mar 2027",
    "scholarship": "Yes: €1,400/month",
    "tuition": "Non-EU €12,000; EU €6,000 (2 years)",
    "nextIntake": "Sep 2027",
    "universities": "France (Côte d'Azur) + 4 universities",
    "requirements": "STEM bachelor 180 ECTS; IELTS 6.5 / TOEFL iBT 93 / Cambridge CAE",
    "links": {
     "official": "https://life.univ-cotedazur.fr/international/imagein",
     "admissions": "https://life.univ-cotedazur.eu/international/imagein/application-and-registration-to-emjm-imagein",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "IMIM",
    "number": 92,
    "name": "International Master in Innovative Medicine",
    "status": "scholarship",
    "deadlines": "4 Jan 2027",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027",
    "universities": "Netherlands (Groningen); Germany (Heidelberg); Estonia (Tartu); Sweden (Uppsala)",
    "links": {
     "official": "https://www.innovativemedicine.eu/home",
     "admissions": "https://www.innovativemedicine.eu/participationfees",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   },
   {
    "acronym": "JMPMB Community",
    "number": 2,
    "name": "EU-CONEXUS Joint Master Programme in Marine Biotechnology: Learning Community",
    "status": "scholarship",
    "deadlines": "31 Jan 2027 (scholarship round); 30 Apr 2027 (self-funded)",
    "scholarship": "Yes (1st call); up to 15 full fee waivers",
    "tuition": "Non-EU €9,000/yr; EU €5,000/yr",
    "duration": "2 years",
    "nextIntake": "2027/28",
    "universities": "Spain (UCV); France (La Rochelle); Greece (AUA); Lithuania (Klaipėda); Croatia (Zadar); UTCB",
    "requirements": "Bachelor 180 ECTS, biology-related; English certificate",
    "links": {
     "official": "https://www.eu-conexus.eu/en/marine-biotechnology/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   },
   {
    "acronym": "LIVE_Innov",
    "number": 71,
    "name": "Leading International Vaccinology Education for Innovation",
    "status": "scholarship",
    "deadlines": "20 Jan 2027",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027–29",
    "universities": "Spain (UAB, Barcelona); Belgium (Antwerp); France (Saint-Étienne, Lyon 1)",
    "links": {
     "official": "https://masterlive-vaccinology.eu/",
     "admissions": "https://masterlive-vaccinology.eu/apply-now/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "MemBioMed",
    "number": 88,
    "name": "From Membrane Biology to Neuroscience and Experimental Medicine",
    "status": "scholarship",
    "deadlines": "28 Feb 2027 (non-EU); 31 Mar 2027 (EU)",
    "scholarship": "Yes",
    "nextIntake": "2027–29",
    "universities": "France (Côte d'Azur) + partners",
    "requirements": "Biology/life-sciences bachelor 180 ECTS (GPA 65%+); IELTS 6.5 / TOEFL iBT 90 / Cambridge 176",
    "links": {
     "official": "https://life.univ-cotedazur.fr/international/erasmus-mundus-joint-master-membiomed",
     "admissions": "https://life.univ-cotedazur.eu/international/membiomed/how-to-apply",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   },
   {
    "acronym": "MorphoPHEN",
    "number": 130,
    "name": "Human Diseases Models Morphological Phenotyping",
    "status": "check",
    "duration": "1 year, 60 ECTS",
    "nextIntake": "Check website (site shows 2026/27)",
    "universities": "Spain (UAB Barcelona); Italy (Naples Federico II); Greece (Aristotle Thessaloniki)",
    "requirements": "Degree in biology, biochemistry, biotech, pharmacy, veterinary or medicine; English C1",
    "links": {
     "official": "https://morphophen.eu/",
     "admissions": "https://morphophen.eu/how-to-apply/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   },
   {
    "acronym": "NANOMED",
    "number": 184,
    "name": "Nanomedicine for Drug Delivery",
    "status": "check",
    "note": "Site did not load",
    "links": {
     "official": "http://master-nanomed.eu/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=9"
    }
   },
   {
    "acronym": "Neurasmus",
    "number": 51,
    "name": "Erasmus Mundus Joint Master Programme in Neuroscience",
    "status": "scholarship",
    "deadlines": "15 Dec 2026 (EM scholarship); 20 Feb 2027 (self-funded)",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027–29",
    "universities": "6 universities in Europe and Canada",
    "links": {
     "official": "https://www.neurasmus.u-bordeaux.fr/",
     "admissions": "https://www.neurasmus.u-bordeaux.fr/admission/key-dates-admission/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "NeuroData",
    "number": 154,
    "name": "International Master in Brain and Data Science",
    "status": "none",
    "deadlines": "Check website (2027: self-funded only)",
    "scholarship": "Not for 2027 (self-funded only until refunded)",
    "tuition": "Per university: Bar-Ilan 4,400; Padova 2,739; IST 4,000",
    "duration": "2 years",
    "universities": "Israel (Bar-Ilan); Portugal (IST Lisbon); Italy (Padova); Croatia (Zagreb)",
    "links": {
     "official": "https://www.neurodata-master.org/",
     "admissions": "https://www.neurodata-master.org/programme-costs",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "S-DISCO",
    "number": 173,
    "name": "International Master in Sustainable Drug Discovery",
    "status": "noIntake",
    "scholarship": "No EM scholarships (partial fee waivers only)",
    "duration": "2 years",
    "nextIntake": "No 2027 intake (2028 if funded)",
    "universities": "Belgium (Ghent); France (Lille); Poland (Gdańsk Medical); Netherlands (Groningen)",
    "requirements": "First degree 180+ ECTS in pharma, chemistry, biology or related; English B2",
    "links": {
     "official": "http://sustainabledrugdiscovery.eu/",
     "admissions": "https://sustainabledrugdiscovery.eu/how-to-apply/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   },
   {
    "acronym": "SpaceMed",
    "number": 105,
    "name": "Erasmus Mundus Joint Master in Physiology and Medicine of Humans in Space and Extreme Environment",
    "status": "scholarship",
    "deadlines": "21 Jan 2027",
    "scholarship": "Yes",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027",
    "universities": "France (Caen); Germany (Charité Berlin); Slovenia (Jožef Stefan)",
    "requirements": "Bachelor in life sciences, psychology or kinesiology (180 ECTS), or related",
    "links": {
     "official": "https://space-med.eu/",
     "admissions": "https://space-med.eu/apply-to-spacemed/application-procedure",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   }
  ]
 },
 {
  "id": "environment-earth-agriculture-food",
  "name": "Environment, Earth, Agriculture & Food",
  "programs": [
   {
    "acronym": "BIOVERTE",
    "number": 12,
    "name": "Applied Biodiversity Management and Resilient Ecosystem Transitions",
    "status": "scholarship",
    "deadlines": "Check website (call expected Dec 2026 – Jan 2027)",
    "scholarship": "Yes (full: tuition, living allowance, travel)",
    "tuition": "Non-EU €9,000/yr; EU €6,000/yr",
    "duration": "2 years, 120 ECTS",
    "universities": "Poland (Silesia); Italy (Trieste); Lithuania (VMU)",
    "requirements": "Relevant bachelor; English B2",
    "links": {
     "official": "https://www.bioverte.us.edu.pl/",
     "admissions": "https://bioverte.us.edu.pl/admissions/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   },
   {
    "acronym": "CARTO",
    "number": 162,
    "name": "Cartography - Mapping for a sustainable world",
    "status": "check",
    "deadlines": "Check website (2026 window was 1 Jan – 31 May 2026)",
    "scholarship": "Yes",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "Oct (2026 closed)",
    "universities": "Germany (TU Munich, TU Dresden); Austria (TU Wien); Netherlands (Twente)",
    "requirements": "English-taught",
    "links": {
     "official": "https://cartographymaster.eu/",
     "admissions": "https://cartographymaster.eu/how-to-apply/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   },
   {
    "acronym": "CCD-STeDe",
    "number": 144,
    "name": "Erasmus Mundus Joint Master on \"Climate Change and Diversity: Sustainable Territorial Development\"",
    "status": "none",
    "deadlines": "15 Feb 2027",
    "scholarship": "No (per site)",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027/28",
    "universities": "Italy (Padova); Ecuador (UASB); Burkina Faso (Joseph Ki-Zerbo); Portugal (Madeira); South Africa (Johannesburg)",
    "requirements": "English B2 (+ Spanish or French by path)",
    "links": {
     "official": "https://ccd-stede.eu/",
     "admissions": "https://ccd-stede.eu/fees-and-fundings/tuition-fees/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "CDE",
    "number": 127,
    "name": "Copernicus Master in Digital Earth",
    "status": "scholarship",
    "deadlines": "22 Jan 2027",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027",
    "universities": "Austria (Salzburg); France (Bretagne Sud, Vannes); Czechia (Olomouc)",
    "links": {
     "official": "https://master-cde.eu/",
     "admissions": "https://master-cde.eu/admission/procedures-deadlines/calls/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   },
   {
    "acronym": "COASTHazar",
    "number": 160,
    "name": "Coastal Hazards – Risks, Climate Change Impacts and Adaptation",
    "status": "none",
    "scholarship": "No full EM scholarships (2026–28)",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027–29 (applications open)",
    "universities": "Spain (Cantabria); Netherlands (IHE Delft); Portugal (Algarve)",
    "links": {
     "official": "https://www.coasthazar.eu/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "DAFM",
    "number": 166,
    "name": "Sustainability in Agriculture, Food Production and Food Technology in the Danube Region - Danube AgriFood Master",
    "status": "check",
    "deadlines": "Check website (last: 15 Feb 2026)",
    "scholarship": "Yes",
    "duration": "120 ECTS",
    "universities": "Hungary (MATE); Czechia (CZU Prague); Austria (BOKU); Slovakia (SUA Nitra); Croatia (Zagreb); Serbia (Novi Sad); Romania (Timișoara)",
    "links": {
     "official": "http://www.agrifoodmaster.eu/",
     "admissions": "https://agrifoodmaster.eu/scheduled-timeline.html",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   },
   {
    "acronym": "ECTPLUS ONE HEALTH",
    "number": 61,
    "name": "EMJM ENVIRONMENTAL CONTAMINATION AND TOXICOLOGY + ONE HEALTH",
    "status": "scholarship",
    "deadlines": "Eligibility 15 Jan; EM scholarship 1 Mar; self-funded 15 May",
    "scholarship": "Yes",
    "nextIntake": "Sep 2027",
    "universities": "Belgium (Liège); France (Bordeaux, Pau); Norway (NTNU); Italy (Piemonte Orientale); Spain (UPV/EHU)",
    "requirements": "BSc; English proof",
    "links": {
     "official": "https://www.ectplus.eu/",
     "admissions": "https://www.ectplus.eu/application-enrolment/timeline-application-process/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "EMJM ACES-STAR",
    "number": 136,
    "name": "EMJM AQUACULTURE, ENVIRONMENT AND SOCIETY – STAR",
    "status": "check",
    "scholarship": "Yes: 30 fee waivers + full scholarships €1,400/month",
    "tuition": "Non-EU €5,000/yr; UK/EU €2,500/yr",
    "duration": "2 years",
    "nextIntake": "Check website (site shows Sep 2026)",
    "universities": "UK (SAMS-UHI, Scotland); Greece (Crete); France (Nantes)",
    "links": {
     "official": "https://www.emm-aces.org/",
     "admissions": "https://www.emm-aces.org/scholarship-and-fees/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   },
   {
    "acronym": "FIPDes",
    "number": 15,
    "name": "Erasmus Mundus Joint Master in Food Innovation and Product Design",
    "status": "scholarship",
    "deadlines": "25 Jan 2027",
    "scholarship": "Yes",
    "nextIntake": "2027",
    "universities": "France (AgroParisTech); Italy (Naples Federico II); Sweden (Lund); Ireland (TU Dublin)",
    "links": {
     "official": "https://www.fipdes.eu/",
     "admissions": "https://www.fipdes.eu/?FIPDes-application-Calendar-Deadlines",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   },
   {
    "acronym": "FLOODRisk",
    "number": 124,
    "name": "Flood Risk Management",
    "status": "scholarship",
    "deadlines": "3 Jan 2027 (non-European); 7 Feb 2027 (European)",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "Sep 2027",
    "universities": "Germany (TU Dresden); Netherlands (IHE Delft); Spain (UPC); Slovenia (Ljubljana)",
    "links": {
     "official": "https://www.floodriskmaster.org/",
     "admissions": "https://www.floodriskmaster.org/apply",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   },
   {
    "acronym": "GEM",
    "number": 52,
    "name": "Geo-Information Science and Earth Observation for Environmental Modelling and Management",
    "status": "scholarship",
    "deadlines": "15 Jan 2027",
    "scholarship": "Yes (automatic for complete applications)",
    "nextIntake": "2027",
    "universities": "Estonia (Tartu); Netherlands (Twente ITC); Belgium (UCLouvain); Sweden (Lund)",
    "requirements": "Good bachelor (upper second class or equivalent); English test",
    "links": {
     "official": "https://www.gem-msc.eu/",
     "admissions": "https://www.gem-msc.eu/apply-to-gem/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "GeoPlaNet",
    "number": 157,
    "name": "Erasmus Mundus Joint Master in Planetary Geosciences",
    "status": "none",
    "deadlines": "1 Dec 2026 – 28 Feb 2027",
    "scholarship": "No (self-funded only this call)",
    "duration": "2 years (4 semesters)",
    "nextIntake": "Sep 2027",
    "universities": "Portugal (Coimbra); Italy (Chieti-Pescara); France (Nantes)",
    "links": {
     "official": "https://geoplanet-impg.eu/",
     "admissions": "https://geoplanet-impg.eu/en/fees-scholarship",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "GeoTech",
    "number": 11,
    "name": "Master of Science in Geospatial Technologies",
    "status": "scholarship",
    "deadlines": "7 Jan 2027 (scholarship)",
    "scholarship": "Yes: about 21, €1,400/month for 18 months",
    "nextIntake": "Sep 2027",
    "universities": "Germany (Münster); Spain (Jaume I); Portugal (NOVA IMS)",
    "requirements": "First degree completed by the deadline",
    "links": {
     "official": "https://mastergeotech.info/",
     "admissions": "https://mastergeotech.info/fees-fundings/erasmus-mundus-scholarships/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   },
   {
    "acronym": "GLOBE",
    "number": 94,
    "name": "Erasmus Mundus Joint Master in Global Change Ecology and Biodiversity Management",
    "status": "scholarship",
    "deadlines": "4 Jan 2027 (stage 1)",
    "scholarship": "Yes: €1,400/month + full fees",
    "tuition": "Non-EU €9,000/yr; EU €4,500/yr",
    "duration": "2 years (4 semesters)",
    "nextIntake": "2027–29",
    "universities": "Spain (Rey Juan Carlos); UK (Bangor); Mexico (Tlaxcala, summer school); Portugal (Lisbon)",
    "requirements": "BSc 180 ECTS in biology, agriculture, env. sciences, forestry or geography; IELTS 5.5 / TOEFL iBT 72 / Cambridge B2",
    "links": {
     "official": "https://globe-master.eu/",
     "admissions": "https://globe-master.eu/apply#Participationcosts",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   },
   {
    "acronym": "GLOFOR",
    "number": 142,
    "name": "EMJM in Global Forestry",
    "status": "check",
    "duration": "2 years",
    "universities": "Denmark (Copenhagen); Germany (TU Dresden); Italy (Padova)",
    "requirements": "Relevant bachelor's degree",
    "links": {
     "official": "https://globalforestry.eu/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "GroundwatCh",
    "number": 113,
    "name": "Groundwater and Global Change - Impacts and Adaptation",
    "status": "scholarship",
    "deadlines": "3 Jan 2027 (non-European); 7 Feb 2027 (European)",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "Sep 2027",
    "universities": "Portugal (IST Lisbon); Netherlands (IHE Delft); Germany (TU Dresden)",
    "links": {
     "official": "https://www.groundwatermaster.eu/",
     "admissions": "https://www.groundwatermaster.eu/how-to-apply",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   },
   {
    "acronym": "IMRD",
    "number": 179,
    "name": "International Master of Science in Rural Development",
    "status": "scholarship",
    "scholarship": "Yes (worldwide track)",
    "duration": "2 years, 120 ECTS",
    "universities": "16 universities (coordinated by Ghent, Belgium)",
    "requirements": "Bachelor or master holders",
    "links": {
     "official": "http://www.imrd.ugent.be/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   },
   {
    "acronym": "IMSOGLO",
    "number": 123,
    "name": "International Master in Soils and Global Change",
    "status": "scholarship",
    "deadlines": "28 Feb 2027 (EM scholarship)",
    "scholarship": "Yes: €1,400/month, up to 24 months",
    "tuition": "Non-EEA €9,000/yr; EEA €1,700/yr",
    "duration": "2 years",
    "universities": "Belgium (Ghent); Austria (BOKU); Germany (Göttingen); Denmark (Aarhus)",
    "links": {
     "official": "https://imsoglo.eu/",
     "admissions": "https://imsoglo.eu/scholarships-fees/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   },
   {
    "acronym": "ISLANDS",
    "number": 164,
    "name": "Islands and Sustainability",
    "status": "none",
    "deadlines": "15 Nov – 15 Jan (rolling); 2nd round to 1 Apr",
    "scholarship": "No (for 2027/28)",
    "nextIntake": "Sep 2027",
    "universities": "Netherlands (Groningen); Greece (Aegean); Iceland; Spain (Las Palmas)",
    "links": {
     "official": "https://islandsmaster.eu/",
     "admissions": "https://islandsmaster.eu/application-form/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   },
   {
    "acronym": "ISSF",
    "number": 26,
    "name": "Erasmus Mundus Joint Master in Insects as Solutions for a Sustainable Future",
    "status": "check",
    "deadlines": "10 Feb 2027",
    "scholarship": "Consortium scholarship",
    "duration": "2 years",
    "nextIntake": "2027",
    "universities": "France; Belgium; Portugal (4 universities)",
    "requirements": "Bachelor; English proof",
    "links": {
     "official": "https://issf-master.eu/",
     "admissions": "https://issf-master.eu/how-to-apply",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   },
   {
    "acronym": "MEDfOR",
    "number": 182,
    "name": "Mediterranean Forestry and Natural Resources Management",
    "status": "check",
    "deadlines": "Check website (closed; next call not announced)",
    "duration": "2 years",
    "universities": "Portugal (Lisbon, Católica); Italy (Padova, Tuscia); Spain (Lleida, Valladolid); Türkiye (Karadeniz Tech)",
    "requirements": "Bachelor; English B1",
    "links": {
     "official": "https://www.medfor.eu/",
     "admissions": "https://www.medfor.eu/content/how-apply",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=9"
    }
   },
   {
    "acronym": "MERGED",
    "number": 134,
    "name": "Master of Science (MSc) in Global Environment and Development",
    "status": "none",
    "deadlines": "15 Jan (non-EU); 1 Mar (EU)",
    "scholarship": "No (none for 2027)",
    "duration": "2 years",
    "nextIntake": "2027",
    "universities": "Denmark (Copenhagen); Italy (Milan); Poland (Warsaw)",
    "requirements": "Bachelor; English proof",
    "links": {
     "official": "https://merged.info/",
     "admissions": "https://merged.info/application/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   },
   {
    "acronym": "MESPOM",
    "number": 140,
    "name": "Masters degree in Environmental Sciences, Policy and Management",
    "status": "check",
    "deadlines": "7 Jan 2027 (financial aid); 15 Apr 2027 (self-funded, visa); 15 Jul 2027 (EU)",
    "duration": "2 years",
    "nextIntake": "2027",
    "universities": "Austria (CEU); Greece (Aegean); Sweden (Lund); UK (Manchester)",
    "requirements": "English test (TOEFL, IELTS)",
    "links": {
     "official": "https://mespom.eu/",
     "admissions": "https://mespom.eu/application-deadlines-and-admissions-calendar",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   },
   {
    "acronym": "MSc EF",
    "number": 57,
    "name": "Master of Science in European Forestry",
    "status": "scholarship",
    "deadlines": "2 Dec 2026 – 13 Jan 2027",
    "scholarship": "Yes (competitive)",
    "duration": "2 years",
    "nextIntake": "Aug 2027",
    "universities": "Finland (Eastern Finland); Germany (Freiburg); Spain (Lleida); Austria (BOKU); Romania (Transilvania Brașov); Netherlands (Wageningen)",
    "links": {
     "official": "http://www.europeanforestry.eu/",
     "admissions": "https://sites.uef.fi/europeanforestry/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "PLANTHEALTH3",
    "number": 104,
    "name": "PlantHealth - European Master Degree in PLANT HEALTH IN SUSTAINABLE CROPPING SYSTEMS",
    "status": "scholarship",
    "deadlines": "31 Dec 2026",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027–29 (intake 12)",
    "universities": "Spain; Italy; France; Germany (5 universities)",
    "links": {
     "official": "https://www.planthealth.upv.es/web/",
     "admissions": "https://www.planthealth.upv.es/web/apply/calendar-deadlines/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   },
   {
    "acronym": "sosMER",
    "number": 19,
    "name": "sustainable ocean services and Marine EnviRonment",
    "status": "check",
    "deadlines": "Check website (2027 dates not posted)",
    "scholarship": "No (not in the last call)",
    "nextIntake": "2026–28",
    "universities": "Spain; UK; France; Belgium; Portugal (5 universities)",
    "note": "Info may be outdated",
    "links": {
     "official": "https://merconsortium.eu/",
     "admissions": "https://merconsortium.eu/application-enrolment/application-process/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   },
   {
    "acronym": "SUFONAMA",
    "number": 122,
    "name": "Sustainable Forest and Nature Management",
    "status": "scholarship",
    "deadlines": "15 Jan 2027 (non-EU); 1 Mar 2027 (EU)",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027 (applications open)",
    "universities": "Denmark (Copenhagen); Germany (Göttingen); Sweden (SLU); Italy (Padova)",
    "links": {
     "official": "https://em-sufonama.eu/",
     "admissions": "https://sufonama-em.eu/application/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   },
   {
    "acronym": "SUSTAGRI",
    "number": 83,
    "name": "Erasmus Mundus Joint Master in Cutting-Edge Technologies for Sustainable Agriculture",
    "status": "check",
    "duration": "2 years",
    "universities": "Spain (UPNA); Greece (AUA Athens); Portugal (UTAD)",
    "requirements": "Bachelor in agricultural, computing/telecom, environmental or civil eng.",
    "links": {
     "official": "https://sustagri-em.eu/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   },
   {
    "acronym": "TROPIMUNDO",
    "number": 187,
    "name": "Erasmus Mundus Joint Master Degree in Tropical Biodiversity and Ecosystems",
    "status": "scholarship",
    "deadlines": "30 Apr 2027 (self-funded, all); 20 Jun 2027 (self-funded EU)",
    "scholarship": "Yes",
    "tuition": "Non-EU €9,000/yr; EU €4,500/yr",
    "duration": "2 years",
    "nextIntake": "2027/28",
    "universities": "Belgium; France; Italy + 12 more countries (17 universities)",
    "requirements": "BSc 180 ECTS in biology, natural or environmental sciences; English",
    "links": {
     "official": "https://www.tropimundo.eu/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=9"
    }
   },
   {
    "acronym": "WAVES",
    "number": 5,
    "name": "Joint MSc Water Vulnerability Engineering in Spatial Sciences",
    "status": "check",
    "deadlines": "15 Jan 2027",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027",
    "universities": "Netherlands (Twente); Italy (Padova); Slovenia (Ljubljana)",
    "links": {
     "official": "https://www.msc-waves.eu/",
     "admissions": "https://www.msc-waves.eu/fees-and-funding",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   }
  ]
 },
 {
  "id": "social-sciences-law-business",
  "name": "Social Sciences, Law & Business",
  "programs": [
   {
    "acronym": "CLIDE",
    "number": 23,
    "name": "InterCultural Leadership in Digital Era International Master",
    "status": "check",
    "deadlines": "22 Feb – 7 Mar 2027",
    "scholarship": "12 scholarship places",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027/28",
    "universities": "Spain; Austria; Ukraine; Poland; Morocco (5 universities)",
    "links": {
     "official": "https://clide.umk.pl/",
     "admissions": "https://clide.umk.pl/pages/participation",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   },
   {
    "acronym": "EGEI",
    "number": 13,
    "name": "Erasmus Mundus Joint Master in Economics of Globalisation and European Integration",
    "status": "scholarship",
    "deadlines": "28 Feb 2027 (scholarship); 30 Mar 2027 (self-funded, visa); 30 May 2027 (no visa)",
    "scholarship": "Yes: 10, €1,400/month (max €33,600)",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027/28",
    "universities": "Italy (Bari); Belgium (Ghent); Spain (Cantabria); China (Xiamen); France (Lille); Estonia (Tartu); Chile (Valparaíso); CEPS",
    "requirements": "Bachelor 180 ECTS in economics or related; TOEFL iBT 90 or IELTS 6.5",
    "links": {
     "official": "https://www.master-egei.eu/",
     "admissions": "https://www.master-egei.eu/how-to-apply/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   },
   {
    "acronym": "EMGS",
    "number": 109,
    "name": "Erasmus Mundus Master in 'Global Studies'",
    "status": "scholarship",
    "deadlines": "28 Feb 2027 (EM scholarship); 31 May 2027 (others)",
    "scholarship": "Yes",
    "universities": "Belgium (Ghent); Germany (Leipzig); Denmark (Roskilde); Austria (Vienna); Poland (Wrocław)",
    "requirements": "Completed degree; IELTS 6.5 / TOEFL iBT / Cambridge CPE-CAE",
    "links": {
     "official": "https://globalstudies-masters.eu/",
     "admissions": "https://globalstudies-masters.eu/admission/application/application-documents/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   },
   {
    "acronym": "EMILDAI",
    "number": 6,
    "name": "European Master in Law, Data and Artificial Intelligence",
    "status": "scholarship",
    "deadlines": "17 Jan 2027 (funded round); 2nd round from 21 Mar 2027 (self-funded)",
    "scholarship": "Yes, full and partial",
    "nextIntake": "2027",
    "universities": "Ireland (DCU); France (Avignon); Netherlands (Erasmus Rotterdam); Spain (León); Italy (Pisa); Brazil (FGV)",
    "links": {
     "official": "https://emildai.eu/",
     "admissions": "https://emildai.eu/admissions/scholarships-and-fee-waivers/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   },
   {
    "acronym": "EMLE",
    "number": 147,
    "name": "European Master in Law and Economics",
    "status": "scholarship",
    "deadlines": "31 Dec 2026 (non-European); 15 Jan 2027 (European)",
    "scholarship": "Yes: about 15 per year, up to €1,400/month",
    "tuition": "Non-EU €12,000; EU €7,500",
    "duration": "1 year, 60 ECTS",
    "nextIntake": "2027/28",
    "universities": "Netherlands (Rotterdam); Belgium (Ghent); France (Aix); Spain (Barcelona); Italy (Rome); Germany (Hamburg); Poland (Warsaw); India (Mumbai); Israel (Haifa)",
    "requirements": "240 ECTS degree (law/economics preferred); IELTS 7.0 after admission",
    "links": {
     "official": "http://www.emle.org/",
     "admissions": "https://emle.org/application/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "EMMIE",
    "number": 176,
    "name": "Erasmus Mundus Master Impact Entrepreneurship",
    "status": "check",
    "deadlines": "Applications currently closed",
    "universities": "Lithuania (ISM Vilnius); Belgium (HEC Liège) + partners",
    "links": {
     "official": "https://www.emmie.uliege.be/cms/c_7950389/en/emmie",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   },
   {
    "acronym": "EMMIR",
    "number": 9,
    "name": "European Master in Migration and Intercultural Relations",
    "status": "scholarship",
    "deadlines": "20 Dec 2026 (scholarship places); fee-paying until full, latest 15 Jul 2027",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "Edition 14 (2027–29)",
    "universities": "Germany (Oldenburg); Norway; Czechia; Slovenia; Ghana; Uganda; South Africa; India",
    "links": {
     "official": "https://www.emmir.org/",
     "admissions": "https://www.emmir.org/applications",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   },
   {
    "acronym": "EPOG-JM",
    "number": 77,
    "name": "Economic POlicies for the Global bifurcation - Joint Master",
    "status": "check",
    "deadlines": "27 Jan 2027",
    "duration": "2 years",
    "nextIntake": "2027",
    "universities": "France; Italy; Germany; Switzerland; South Africa; Austria; Brazil (11 universities)",
    "links": {
     "official": "https://www.epog.eu/",
     "admissions": "https://www.epog.eu/admission-and-scholarships/admission/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "EPS",
    "number": 25,
    "name": "European Politics and Society: Václav Havel Joint Master Degree",
    "status": "scholarship",
    "deadlines": "28 Feb 2027 (scholarship); 1 Mar – 30 Apr 2027 (self-funded)",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027–29",
    "universities": "Czechia (Charles, Prague); Netherlands (Leiden); Poland (Jagiellonian, Kraków); Spain (Barcelona)",
    "requirements": "Relevant bachelor; English C1 (IELTS 7.0 / TOEFL 95)",
    "links": {
     "official": "https://epsmaster.eu/",
     "admissions": "https://epsmaster.eu/admissions/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   },
   {
    "acronym": "Global-MINDS",
    "number": 149,
    "name": "Global MINDS European Master in the Psychology of Global Mobility, Inclusion and Diversity in Society",
    "status": "none",
    "scholarship": "No (self-funded from 2027)",
    "tuition": "Non-EU €18,600; EU €9,400",
    "duration": "2 years, 120 ECTS",
    "universities": "Ireland (Limerick); Portugal (ISCTE Lisbon); Poland (SWPS Warsaw); Norway (Oslo)",
    "requirements": "Bachelor in psychology; English",
    "links": {
     "official": "https://global-minds.eu/",
     "admissions": "https://global-minds.eu/costs-and-funding/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "GLOCAL",
    "number": 73,
    "name": "Global Markets, Local Creativities",
    "status": "scholarship",
    "deadlines": "14 Jan 2027 (scholarship); 8 Jul 2027 (self-funded intl)",
    "scholarship": "Yes",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "Sep 2027",
    "universities": "UK (Glasgow); Colombia (Los Andes); Japan (Kyoto); Netherlands (Erasmus Rotterdam); Germany (Göttingen); Spain (Barcelona); Sweden (Uppsala)",
    "links": {
     "official": "https://globallocal-erasmusmundus.eu/",
     "admissions": "https://globallocal-erasmusmundus.eu/about-glocal/scholarships-fees-and-funding/tuition-fees/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "GOALS",
    "number": 159,
    "name": "Governance & Administration of Leisure and Sports International Master",
    "status": "check",
    "deadlines": "Check website (last: 15 May 2026, self-funded)",
    "scholarship": "Yes: €1,400/month (€25,200 over 18 months)",
    "tuition": "Non-EU €8,000/yr; EU €4,000/yr",
    "universities": "France (Lille); Portugal (Lisbon); Lithuania (Mykolas Romeris); Poland (Toruń); Luxembourg (LUNEX)",
    "links": {
     "official": "http://www.master-goals.eu/",
     "admissions": "https://www.master-goals.eu/participation-cost-scholarship/participation-cost-scholarship.html",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "GrEnFIn",
    "number": 72,
    "name": "Greening Energy Market and Finance",
    "status": "check",
    "deadlines": "7 Jan 2027",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027–29 (opened 14 Oct 2026)",
    "universities": "Italy (Bologna); Germany (LMU Munich); France (Paris Dauphine)",
    "links": {
     "official": "https://site.unibo.it/grenfin-emjm",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "HumanResponse",
    "number": 79,
    "name": "Coordinated Humanitarian Response, Health and Displacement",
    "status": "scholarship",
    "deadlines": "7 Jan 2027 (scholarship round)",
    "scholarship": "Yes: 15 per edition, €1,400/month",
    "tuition": "€16,000 for 2 years",
    "nextIntake": "2027–29",
    "universities": "7 universities (3 in Europe, 4 in Africa)",
    "requirements": "Bachelor 180 ECTS; IELTS 6.5",
    "links": {
     "official": "https://humanresponse.eu/",
     "admissions": "https://humanresponse.eu/applications1/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "ILSPSD",
    "number": 39,
    "name": "International Law of Security, Peace and Sustainable Development",
    "status": "scholarship",
    "deadlines": "4 Jan 2027 (scholarship); 31 Mar 2027 (self-funded)",
    "scholarship": "Yes",
    "duration": "2 years (24 months)",
    "nextIntake": "Oct 2027",
    "universities": "Germany (Leuphana); Spain (IBEI); UK (Glasgow); Belgium (ULB); Portugal (NOVA); Estonia (Tartu)",
    "links": {
     "official": "https://master-international-law-erasmusmundus.eu/",
     "admissions": "https://master-international-law-erasmusmundus.eu/application-selection-timetable/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   },
   {
    "acronym": "IMARC",
    "number": 90,
    "name": "International Master's in Advanced Research in Criminology",
    "status": "scholarship",
    "deadlines": "1 Feb – 15 Mar 2027 (EM scholarship); 30 Apr 2027 (self-funded non-EEA); 30 Jun 2027 (EEA)",
    "scholarship": "Yes: about 10/yr + 5/yr for target regions",
    "tuition": "Non-EU €12,000/yr; EU €6,000/yr",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027",
    "universities": "Netherlands (Erasmus Rotterdam); Belgium (Ghent); Spain (Málaga); UK (Middlesex)",
    "requirements": "180 ECTS (criminology preferred, or social sciences/law); IELTS 7.0 / TOEFL iBT 90",
    "links": {
     "official": "https://www.internationalmastercriminology.eu/",
     "admissions": "https://internationalmastercriminology.eu/admission/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   },
   {
    "acronym": "IMSISS",
    "number": 54,
    "name": "International Master in Security, Intelligence and Strategic Studies",
    "status": "scholarship",
    "deadlines": "7 Jan 2027 (scholarship); 8 Jul 2027 (self-funded)",
    "scholarship": "Yes, 70 fully funded (2026–29)",
    "duration": "2 years",
    "nextIntake": "Sep 2027",
    "universities": "UK (Glasgow); Ireland (DCU); Czechia (Charles); Italy (Trento); Serbia (Belgrade)",
    "links": {
     "official": "https://www.securityintelligence-erasmusmundus.eu/",
     "admissions": "https://www.securityintelligence-erasmusmundus.eu/scholarships-fees-and-funding/tuition-fees/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "JANUS",
    "number": 42,
    "name": "Joint master in Applied security and defense - Networks for Unified Strategies",
    "status": "scholarship",
    "deadlines": "6 Jan 2027",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027–29",
    "universities": "France (Lyon 3); Lebanon; Romania; Spain (Granada); UK (Essex)",
    "requirements": "Bachelor 180 ECTS in IR, law, political science, security or related; TOEFL 90 / IELTS 6.5 / Cambridge B2",
    "links": {
     "official": "https://master-janus-security-defense.eu/",
     "admissions": "https://master-janus-security-defense.eu/how-to-apply-janus/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "LAWGID",
    "number": 21,
    "name": "Law and Gender, Intersectionality and Diversity",
    "status": "scholarship",
    "deadlines": "15 Feb 2027 (opens 1 Dec 2026)",
    "scholarship": "Yes: €1,400/month for 24 months",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027/28",
    "universities": "Serbia (Belgrade); Italy (LUMSA); Sweden (Örebro)",
    "requirements": "Bachelor (180/240 ECTS) or Master; English B2",
    "links": {
     "official": "https://lawgid.ius.bg.ac.rs/",
     "admissions": "https://lawgid.ius.bg.ac.rs/application/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   },
   {
    "acronym": "M3EP",
    "number": 74,
    "name": "Erasmus Mundus Master in European Environmental Economics and Policy",
    "status": "scholarship",
    "deadlines": "15 Jan (non-EU); 1 Mar (EU)",
    "scholarship": "Yes: €1,400/month up to 24 months",
    "tuition": "Non-EU €33,600 total; EU none",
    "duration": "2 years",
    "universities": "Denmark (Copenhagen); Germany (Heidelberg); Czechia (Charles); Italy (Milan); Poland (Warsaw)",
    "requirements": "Relevant bachelor; IELTS 6.5 / TOEFL iBT 83 / CAE 180",
    "links": {
     "official": "https://4euplus.eu/4EU-981.html",
     "admissions": "https://m3ep.eu/admission-scholarships/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "MAiSI",
    "number": 28,
    "name": "Erasmus Mundus Joint Master Degree in Sports Ethics and Integrity",
    "status": "scholarship",
    "deadlines": "1 Feb (scholarship); 1 Apr (non-EEA); 1 Jul (EEA)",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027",
    "universities": "Belgium (KU Leuven); Czechia (Charles); Spain (UPF); Germany (Mainz); Greece (Peloponnese)",
    "links": {
     "official": "https://www.maisi-project.eu/",
     "admissions": "https://www.maisi-project.eu/masters-degree/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   },
   {
    "acronym": "MIPDaL",
    "number": 80,
    "name": "MASTER IN INTELLECTUAL PROPERTY AND DATA LAW",
    "status": "scholarship",
    "deadlines": "15 Jan 2027 (scholarship/early); 15 Mar 2027 (others); late until 15 Jun 2027",
    "scholarship": "Yes: up to 12 per year",
    "tuition": "Non-EU €11,990; EU/UK €9,990",
    "nextIntake": "2027/28 (applications opened 1 Oct 2026)",
    "universities": "Germany; France; Estonia; Spain; UK (6 universities)",
    "requirements": "Law degree 240+ ECTS (top level); English C1",
    "links": {
     "official": "https://mipdal.eu/",
     "admissions": "https://mipdal.eu/admission/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "MITRA",
    "number": 40,
    "name": "International Master in Transnational Migrations",
    "status": "check",
    "deadlines": "17 Jan 2027",
    "duration": "2 years (24 months)",
    "nextIntake": "2027–29",
    "universities": "France (Lille); Ireland (Cork); Brazil (Rio); Belgium; Hungary; Greece (Lesbos); Romania (Cluj); Spain (Granada); Türkiye (Istanbul); Poland (Wrocław); Senegal (Dakar)",
    "requirements": "Degree in social sciences, law, languages or humanities (180 ECTS); B2 French and English",
    "links": {
     "official": "https://www.master-mitra.eu/en/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   },
   {
    "acronym": "MUNDUS MAPP",
    "number": 103,
    "name": "Erasmus Mundus Masters Program in Public Policy",
    "status": "scholarship",
    "deadlines": "1 Dec 2026 (financial aid + early); 15 Apr 2027 (self-funded non-EU); 1 Jul 2027 (EU)",
    "scholarship": "Yes (EMJM)",
    "duration": "2 years",
    "nextIntake": "2027–29",
    "universities": "Austria (CEU); Spain (IBEI); Netherlands (ISS); UK (York)",
    "links": {
     "official": "https://www.mundusmapp.org/",
     "admissions": "https://www.mundusmapp.org/admissions-calendar/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   },
   {
    "acronym": "NavigAIte EU",
    "number": 18,
    "name": "Navigating AI Business Transformation in the EU",
    "status": "scholarship",
    "deadlines": "8 Feb 2027 (an earlier round closed 11 Sep 2026)",
    "scholarship": "Yes: €1,400/month for 2 years (50 scholarships)",
    "tuition": "Non-EU €12,000/yr; EU no tuition at Haaga-Helia",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "Jan 2027",
    "universities": "Finland (Haaga-Helia); Slovakia (TU Košice); Spain (Seville)",
    "requirements": "English-taught",
    "links": {
     "official": "https://www.haaga-helia.fi/en/master-k/joint-degree-programme-ai-business-transformation-master-business-administration",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   },
   {
    "acronym": "NOHA",
    "number": 44,
    "name": "NOHA Erasmus Mundus Joint Master in International Humanitarian Action (NOHA)",
    "status": "scholarship",
    "deadlines": "15 Dec 2026 (EM scholarship); 1 Apr 2027 (ordinary applicants); 1 Jul 2027 (no EU citizenship or residence permit)",
    "scholarship": "Yes: €1,400/month x 24 months",
    "tuition": "€4,000 per semester",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027–29",
    "universities": "France; Malta; Netherlands; Germany; Spain; Ireland; Poland; Sweden (+11 partner countries)",
    "requirements": "Bachelor 180 ECTS in a relevant field; English C1 (e.g. IELTS 6.5)",
    "links": {
     "official": "https://www.nohanet.org/masters",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "PIONEER",
    "number": 150,
    "name": "Public Sector Innovation and eGovernance",
    "status": "none",
    "deadlines": "Before 1 Mar (non-EEA, rolling to 30 Jun); before 1 Jun (EEA, rolling to 31 Aug)",
    "scholarship": "No (no longer offered)",
    "duration": "2 years, 120 ECTS",
    "universities": "Belgium (KU Leuven); Germany (Münster); Estonia (TalTech)",
    "requirements": "Bachelor in social sciences, public admin, politics, business, law, IT or engineering; TOEFL iBT 100 / IELTS 7.0",
    "links": {
     "official": "https://pioneer-master.eu/",
     "admissions": "https://pioneer-master.eu/admission/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "QEM2018",
    "number": 185,
    "name": "Models and Methods of Quantitative Economics",
    "status": "check",
    "deadlines": "Check website (last: 30 Jun 2026, self-funded)",
    "scholarship": "Yes (partner and consortium scholarships)",
    "tuition": "Non-EU €4,500/semester; EU €3,000/semester",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "Check website (site shows 2026–28)",
    "universities": "Belgium (UCLouvain); France (Paris 1); Italy (Ca' Foscari); Spain (UAB); Poland (SGH Warsaw); USA (Kansas)",
    "note": "Info may be outdated",
    "links": {
     "official": "http://master-economics-qem.univ-paris1.fr/",
     "admissions": "https://master-economics-qem.eu/application-and-practical-information/programme-fees",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=9"
    }
   },
   {
    "acronym": "RePIC",
    "number": 115,
    "name": "Erasmus Mundus Joint Master Redesigning the Post-Industrial City",
    "status": "scholarship",
    "deadlines": "28 Feb 2027",
    "scholarship": "Yes",
    "tuition": "Non-EU €18,000; EU €9,000",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027–29",
    "universities": "Germany (Bochum); Ireland (Cork); Spain (Bilbao); Netherlands (Rotterdam); Türkiye (Istanbul); Belgium (Liège); Finland (Oulu); Croatia (Zagreb)",
    "requirements": "English",
    "links": {
     "official": "https://www.unic.eu/en/repic#all",
     "admissions": "https://repic-master.eu/en/10/overview",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   },
   {
    "acronym": "SPOT",
    "number": 86,
    "name": "Social Psychology of Transformation: Understanding and Mastering Social Change",
    "status": "scholarship",
    "scholarship": "Yes",
    "tuition": "Non-EU €28,800; EU €19,200 (total)",
    "duration": "2 years",
    "universities": "Germany; Portugal; Italy; Bosnia-Herzegovina; Serbia; Estonia",
    "links": {
     "official": "https://spot-psychology.eu/",
     "admissions": "https://spot-psychology.eu/spot/finance/program-fees",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   },
   {
    "acronym": "WINTOUR",
    "number": 128,
    "name": "International Master on Wine Tourism Transitions and Innovations",
    "status": "scholarship",
    "deadlines": "10 Nov – 17 Dec 2026 (EM scholarships); 2nd call TBC",
    "scholarship": "Yes",
    "nextIntake": "2027–29",
    "universities": "Spain (Rovira i Virgili); France (Bordeaux); Portugal (Porto)",
    "requirements": "Bachelor 180 ECTS (social, natural or human sciences); English B2",
    "links": {
     "official": "http://www.wintour-master.eu/en/",
     "admissions": "https://www.wintour-master.eu/en/apply/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   },
   {
    "acronym": "WOCC",
    "number": 22,
    "name": "International Master in Contemporary Challenges in the World of Work",
    "status": "check",
    "deadlines": "21 Mar (applications open 16 Nov)",
    "duration": "2 years (4 semesters)",
    "nextIntake": "2027/28",
    "universities": "France (Lille); Argentina (UBA); Spain (Complutense); Canada (Laval); Italy (Sapienza); Belgium (ULB)",
    "requirements": "Degree in social sciences, law, economics or humanities; B2 in teaching languages (English/Spanish)",
    "links": {
     "official": "https://www.master-wocc.eu/",
     "admissions": "https://www.master-wocc.eu/candidature-et-admission/admission-et-selection",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   }
  ]
 },
 {
  "id": "humanities-arts-media-education",
  "name": "Humanities, Arts, Media & Education",
  "programs": [
   {
    "acronym": "ARCHMAT",
    "number": 145,
    "name": "Erasmus Mundus Joint Master in Archaeological Materials Science",
    "status": "check",
    "deadlines": "15 Mar 2027",
    "scholarship": "Only if EU funding is renewed",
    "tuition": "€10,000 total (€2,500/semester)",
    "duration": "2 years",
    "nextIntake": "2027–29",
    "universities": "Portugal (Évora); Italy (Sapienza); Greece (Aristotle Thessaloniki)",
    "links": {
     "official": "http://www.erasmusmundus-archmat.eu/",
     "admissions": "https://www.erasmusmundus-archmat.eu/index.html",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "ARURCOHE",
    "number": 139,
    "name": "Architectural and Urban Contemporary Heritage",
    "status": "scholarship",
    "deadlines": "1 Jan – 28 Feb 2027",
    "scholarship": "Yes (18 in the last edition)",
    "duration": "18 months, 90 ECTS",
    "nextIntake": "Oct 2027",
    "universities": "Spain (UPV/EHU San Sebastián); Italy (PoliTo); Lithuania (Kaunas Tech)",
    "links": {
     "official": "https://www.arurcohe.com/",
     "admissions": "https://www.arurcohe.com/applicants-section/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=6"
    }
   },
   {
    "acronym": "CHOREOMUNDUS",
    "number": 55,
    "name": "Choreomundus – Erasmus Mundus Master in Dance and Movement as Practical Knowledge and Heritage",
    "status": "check",
    "nextIntake": "2027/28 (applications open 15 Oct 2026)",
    "universities": "Lithuania (VMU); Greece (NKUA Athens); France (Clermont Auvergne); UK (Roehampton)",
    "links": {
     "official": "https://choreomundus.org/",
     "admissions": "https://choreomundus.org/for-applicants/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "CLE",
    "number": 188,
    "name": "Cultures Littéraires Européennes - CLE",
    "status": "scholarship",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027/28 (applications open Nov 2026)",
    "universities": "Italy (Bologna); France (Haute-Alsace, Strasbourg); Greece (Thessaloniki); Senegal (Dakar); India (Mumbai); Portugal (Lisbon); Georgia (Tbilisi)",
    "links": {
     "official": "https://www.cle.unibo.it/",
     "admissions": "https://cle.unibo.it/pages/20/application-scholarship",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=9"
    }
   },
   {
    "acronym": "CLMCE",
    "number": 114,
    "name": "Children's Literature, Media and Cultural Entrepreneurship",
    "status": "scholarship",
    "deadlines": "22 Jan 2027 (scholarship); 8 Jul 2027 (self-funded EU/intl)",
    "scholarship": "Yes",
    "nextIntake": "Sep 2027",
    "universities": "UK (Glasgow) + partners",
    "links": {
     "official": "https://www.clmce-erasmusmundus.eu/",
     "admissions": "https://www.gla.ac.uk/postgraduate/erasmusmundus/clmce/tuitionfees/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   },
   {
    "acronym": "DIGICREA",
    "number": 68,
    "name": "Digital Creativity Art&Science European Master",
    "status": "scholarship",
    "deadlines": "17 Feb 2027",
    "scholarship": "Yes (EM Joint Master)",
    "nextIntake": "2027–29",
    "universities": "France (Saint-Étienne); Poland (Katowice); Portugal (Porto)",
    "requirements": "Bachelor 180 ECTS; English B2 (C1 recommended)",
    "links": {
     "official": "https://master-digicrea.univ-st-etienne.fr/",
     "admissions": "https://master-digicrea.univ-st-etienne.fr/en/join-digicrea.html",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "DocNomadsPlus",
    "number": 50,
    "name": "DocNomadsPlus, Joint Master in Documentary Filmmaking",
    "status": "check",
    "note": "Site uses a bot check; open it yourself",
    "links": {
     "official": "https://docnomadsplus.eu/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "EDUMaH",
    "number": 153,
    "name": "Education in Museums and Heritage",
    "status": "none",
    "deadlines": "8 Jul 2027 (EU/international); 24 Aug 2027 (UK)",
    "scholarship": "No (self-funded only)",
    "nextIntake": "2027–29",
    "universities": "UK (Glasgow); Estonia (Tartu); Netherlands (Radboud); Malta; Ireland (Galway, Trinity)",
    "links": {
     "official": "https://www.gla.ac.uk/postgraduate/erasmusmundus/edumah/",
     "admissions": "https://www.gla.ac.uk/postgraduate/erasmusmundus/edumah/howtoapply/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "EDU_MIG",
    "number": 65,
    "name": "Education, Migration, and Diversity",
    "status": "scholarship",
    "deadlines": "15 Dec 2026 – 15 Feb 2027 (scholarship); 1 Apr – 31 May 2027 (self-funded)",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "Oct 2027",
    "universities": "Germany (Schwäbisch Gmünd); Sweden (Gävle); Italy (Calabria); Türkiye; Benin",
    "requirements": "Bachelor in a related field; English C1",
    "links": {
     "official": "https://www.edumig.org/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "EMCL-25",
    "number": 56,
    "name": "European Master's in Clinical Linguistics 25",
    "status": "scholarship",
    "deadlines": "1 Dec 2026",
    "scholarship": "Yes",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027–29",
    "universities": "Finland (Eastern Finland); Belgium (Ghent); Netherlands (Groningen)",
    "links": {
     "official": "https://www.emcl.eu/",
     "admissions": "https://www.emcl.eu/admission",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "EMJM-EMLex",
    "number": 112,
    "name": "Master Erasmus Mundus in Lexicography",
    "status": "scholarship",
    "scholarship": "Yes",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027",
    "universities": "Spain (Santiago de Compostela, coordinator) + partners",
    "links": {
     "official": "https://www.emlex.eu.usc.gal/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   },
   {
    "acronym": "EMMA",
    "number": 29,
    "name": "Erasmus Mundus Masters in Journalism, Media and Globalisation (Mundus Journalism)",
    "status": "scholarship",
    "deadlines": "10 Jan 2027",
    "scholarship": "Yes, about 10–15 per intake",
    "duration": "2 years",
    "nextIntake": "2027–29",
    "universities": "Denmark (Aarhus); Netherlands (Amsterdam); UK (London); Germany (Munich); Czechia (Prague)",
    "links": {
     "official": "https://mundusjournalism.com/",
     "admissions": "https://mundusjournalism.com/admissions/tuition-stipends-and-scholarships",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=1"
    }
   },
   {
    "acronym": "FilmMemory",
    "number": 96,
    "name": "FilmMemory - Joint Master of Arts in European Film Heritage, History and Cultures",
    "status": "scholarship",
    "deadlines": "20 Jan 2027",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027–29",
    "universities": "Belgium (LUCA); Portugal (Lusófona); Ireland (IADT); Estonia (Tallinn)",
    "requirements": "BA in film, audiovisual arts, communication, history or related; IELTS 6.5 / TOEFL iBT 79 / Duolingo 110",
    "links": {
     "official": "https://www.filmmemory.eu/",
     "admissions": "https://filmmemory.eu/application/call-for-applicants",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   },
   {
    "acronym": "FLOURISH",
    "number": 143,
    "name": "Joint Master Programme in Resilience in Educational Contexts",
    "status": "check",
    "deadlines": "Check website (2027 details later; last: 15 Dec 2025 scholarship, 1 Jul 2026 self-funded)",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "Check website (info later)",
    "universities": "Malta; Greece (Crete); Portugal (Lisbon); Romania (Suceava)",
    "requirements": "English",
    "links": {
     "official": "http://flourishproject.mt/",
     "admissions": "https://flourishproject.mt/applications/apply-online/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "GEMMA",
    "number": 183,
    "name": "Erasmus Mundus Master's Degree in Women's and Gender Studies",
    "status": "check",
    "duration": "2 years",
    "nextIntake": "20th edition (call open)",
    "universities": "Check website (consortium coordinated in Spain)",
    "links": {
     "official": "https://gemmaerasmusmundus.eu/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=9"
    }
   },
   {
    "acronym": "GLOBED",
    "number": 101,
    "name": "Education Policies for Global Development",
    "status": "check",
    "deadlines": "Check website (last: 12 Feb 2026 scholarship)",
    "scholarship": "Yes",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "Check website (site shows 2026)",
    "universities": "Spain (UAB); Germany (Bremen); Cyprus; UK (Glasgow)",
    "requirements": "Bachelor; English C1 (TOEFL / Cambridge / IELTS)",
    "links": {
     "official": "http://www.globed.eu/",
     "admissions": "https://globed.eu/how-to-apply/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   },
   {
    "acronym": "IMQP",
    "number": 62,
    "name": "International Master in Quaternary and Prehistory",
    "status": "check",
    "deadlines": "Check website (last: 27 Feb 2026)",
    "scholarship": "Yes: €33,600 over 2 years",
    "tuition": "Tuition covered by the consortium",
    "nextIntake": "Check website (site shows 2026/27)",
    "universities": "Italy (Ferrara); France (MNHN Paris); Spain (Rovira i Virgili); Portugal (IP Tomar); Philippines (UP Diliman)",
    "requirements": "BA or MA; English",
    "links": {
     "official": "https://quaternaryprehistory.eu/",
     "admissions": "https://quaternaryprehistory.eu/admissions",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "MAGMa",
    "number": 158,
    "name": "Managing Art and Cultural Heritage in Global Markets",
    "status": "check",
    "note": "Site did not load",
    "links": {
     "official": "https://www.magma-erasmusmundus.eu/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "MARIHE",
    "number": 87,
    "name": "Research and Innovation in Higher Education",
    "status": "scholarship",
    "deadlines": "Round 1: 21 Sep 2026; round 2: 11 Dec 2026",
    "scholarship": "Yes: €1,400/month",
    "tuition": "Tuition waived for all students",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027",
    "universities": "Austria (Krems); China (Beijing Normal); Finland (Tampere); Germany (Osnabrück); Hungary (ELTE); India (Thapar); Portugal (Aveiro)",
    "requirements": "3-year first degree in any field; good English",
    "links": {
     "official": "http://www.marihe.eu/",
     "admissions": "https://www.marihe.eu/costs-and-funding/erasmus-mundus-scholarships/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   },
   {
    "acronym": "MISEI",
    "number": 66,
    "name": "Master International en Sciences de l'Education Inclusive",
    "status": "scholarship",
    "deadlines": "Oct 2026 – Feb 2027",
    "scholarship": "Yes: 20 full scholarships, €1,400/month",
    "tuition": "€0 (fees exempt for all)",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027 (applications open Oct 2026)",
    "universities": "France (Lorraine, Metz); Italy (Cattolica, Milan); Switzerland (Neuchâtel)",
    "requirements": "Bachelor in a relevant field; B2 English and French",
    "links": {
     "official": "https://master-misei.com/",
     "admissions": "https://master-misei.com/?page_id=1036#fees",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=3"
    }
   },
   {
    "acronym": "MultiDiverse",
    "number": 20,
    "name": "Erasmus Mundus Joint Master in Multilingualism and Cultural Diversity",
    "status": "check",
    "deadlines": "15 Jan 2027 (opened 23 Nov 2026)",
    "nextIntake": "2027–29",
    "universities": "Germany (Konstanz); Greece (Aristotle Thessaloniki); Poland (Jagiellonian Kraków)",
    "requirements": "Bachelor in linguistics, education, psychology, sociology or related; English C1",
    "links": {
     "official": "https://www.multidiverse.eu/",
     "admissions": "https://www.multidiverse.eu/applications",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   },
   {
    "acronym": "ReD Global",
    "number": 155,
    "name": "Religious Diversity in a Globalised World",
    "status": "none",
    "deadlines": "28 Feb 2027 (early); 1 May 2027 (final)",
    "scholarship": "No (none this round)",
    "tuition": "Fee waivers possible",
    "nextIntake": "1 Sep 2027",
    "universities": "Netherlands; Spain; Portugal; Switzerland; Latin America",
    "links": {
     "official": "https://www.red-global.eu/",
     "admissions": "https://www.red-global.eu/admission/deadlines/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "RELIC",
    "number": 10,
    "name": "Responsible Leadership in Cultural and Religious Heritage",
    "status": "check",
    "duration": "2 years",
    "universities": "Netherlands (Groningen); others: check website",
    "links": {
     "official": "https://www.relic-ma.eu/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en"
    }
   },
   {
    "acronym": "RE_PLAY",
    "number": 116,
    "name": "RE_PLAY: EUROPEAN JOINT MASTERS IN GAMES",
    "status": "scholarship",
    "deadlines": "8 Jan 2027",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "Sep 2027 (4th intake)",
    "universities": "Portugal (Lusófona); Belgium (LUCA); Finland (Aalto)",
    "links": {
     "official": "https://www.replaymasters.eu/",
     "admissions": "https://www.replaymasters.eu/admissions-and-requirements.html",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=5"
    }
   },
   {
    "acronym": "RESOUND",
    "number": 60,
    "name": "RESOUND - Joint Master of Arts in Sound Design for Media Arts",
    "status": "scholarship",
    "deadlines": "12 Jan 2027",
    "scholarship": "Yes",
    "duration": "2 years",
    "nextIntake": "2027",
    "universities": "Ireland (IADT); Portugal (Lusófona); Lithuania (LMTA)",
    "links": {
     "official": "https://resound-ma.eu/",
     "admissions": "https://resound-ma.eu/application/#tuition",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "ResponseAbleFutures",
    "number": 81,
    "name": "Response_Able Futures; A European Joint Masters in Design and Care",
    "status": "scholarship",
    "deadlines": "20 Oct 2026 – 20 Jan 2027",
    "scholarship": "Yes: 12 places, €1,400/month for 24 months",
    "tuition": "€5,000/yr (€10,000 total)",
    "duration": "2 years",
    "nextIntake": "2027",
    "universities": "3 countries",
    "requirements": "Design bachelor 180 ECTS; IELTS 6.5 / TOEFL iBT 79 / Duolingo 110",
    "links": {
     "official": "https://www.response-able-futures.eu/",
     "admissions": "https://www.response-able-futures.eu/application",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=4"
    }
   },
   {
    "acronym": "SDSI",
    "number": 152,
    "name": "Joint Master's Degree Programme in Service Design Strategies and Innovations",
    "status": "none",
    "deadlines": "14 Dec 2026 – 21 Feb 2027",
    "scholarship": "No (not for 2027–29)",
    "tuition": "Non-EU €10,000/yr; EU €5,000/yr",
    "duration": "2 years",
    "nextIntake": "2027/28",
    "universities": "Finland (Lapland); Latvia (Art Academy); Estonia (Academy of Arts)",
    "requirements": "Bachelor 180+ ECTS in arts, social sciences, business or ICT; English",
    "links": {
     "official": "https://www.sdsi.ma/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=7"
    }
   },
   {
    "acronym": "TELME",
    "number": 45,
    "name": "Teaching, designing, managing, foreign Language learning for a Multicultural and inclusive Environment",
    "status": "scholarship",
    "deadlines": "10 Jan 2027 (opened 3 Oct 2026)",
    "scholarship": "Yes: about 12 per cohort, €1,400/month up to 24 months",
    "duration": "2 years",
    "nextIntake": "2027",
    "universities": "France (Rennes 2); Finland (Åbo Akademi); Ireland (Limerick); Spain (Burgos); Poland (Adam Mickiewicz)",
    "requirements": "Two of: English, French, Spanish, German (language tracks)",
    "links": {
     "official": "https://telme.hypotheses.org/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "Theatre SPACEs",
    "number": 47,
    "name": "Theatre in Social, Participatory Art, Community and Educational contexts",
    "status": "scholarship",
    "deadlines": "1 Dec 2026",
    "scholarship": "Yes: €1,400/month for 24 months",
    "duration": "2 years, 120 ECTS",
    "nextIntake": "2027",
    "universities": "Norway; Ireland; Romania; Germany; Czechia (5 universities)",
    "links": {
     "official": "https://www.theatre-spaces.eu/",
     "admissions": "https://www.theatre-spaces.eu/admission",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=2"
    }
   },
   {
    "acronym": "TNGS EMJM",
    "number": 168,
    "name": "Transnational German Studies Erasmus Mundus Joint Master",
    "status": "check",
    "deadlines": "Check website (2026 window closed)",
    "scholarship": "Yes (info returns summer 2027)",
    "duration": "2 years (4 semesters)",
    "universities": "Portugal (Porto); Luxembourg; Germany (Mainz); Italy (Palermo)",
    "requirements": "Humanities bachelor with 50+ ECTS in German studies; English B1",
    "links": {
     "official": "https://transnationalgermanstudies.eu/en/programme/",
     "admissions": "https://transnationalgermanstudies.eu/en/application/",
     "catalogue": "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en?page=8"
    }
   }
  ]
 }
];
