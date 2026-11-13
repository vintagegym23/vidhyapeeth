export type DisclosureCategory = 'Governance & Safety' | 'Academics & Affiliation'

export interface DisclosureDocument {
  docNumber: string
  title: string
  description: string
  tags: string[]
  category: DisclosureCategory
  /** PDF in public/mandatory-disclosure/, or a full URL for a video. */
  file: string
  isVideo?: boolean
}

/** Public URL of a disclosure document. */
export function disclosureHref(doc: DisclosureDocument) {
  return doc.isVideo ? doc.file : `/mandatory-disclosure/${doc.file}`
}

// Certified documents supplied by the school. Several were issued before the school was renamed
// from Academic Heights Public School to Vidhyapeeth High School (see DOC 05).
export const disclosureDocuments: DisclosureDocument[] = [
  {
    docNumber: 'DOC 01',
    title: 'Society Registration Certificate',
    description:
      'Certificate of Registration of Shrija Educational Society, Karimnagar, issued by the Registrar of Societies, Karimnagar under the Andhra Pradesh Societies Registration Act, 2001 (Act No. 35 of 2001).',
    tags: ['Reg. No. 1018/2013', 'Dated 05-07-2013'],
    category: 'Governance & Safety',
    file: 'shrija-educational-society-registration-certificate.pdf',
  },
  {
    docNumber: 'DOC 02',
    title: 'Memorandum and Bye-laws of the Society',
    description:
      'Memorandum of the Society, Rules and Regulations, and list of office bearers of Shrija Educational Society, Karimnagar, certified by the Registrar of Societies.',
    tags: ['Reg. No. 1018/2013', 'Certified Copy'],
    category: 'Governance & Safety',
    file: 'shrija-educational-society-memorandum-and-bye-laws.pdf',
  },
  {
    docNumber: 'DOC 03',
    title: 'No Objection Certificate (NOC) Issued by State Govt.',
    description:
      'No Objection Certificate from the School Education Department, Government of Telangana, for affiliation of Classes I to VIII from the academic year 2021–22, issued to Academic Heights Public School.',
    tags: ['Letter No. 2281/Genl.II/2020', 'Dated 24-12-2021'],
    category: 'Governance & Safety',
    file: 'noc-affiliation-government-of-telangana.pdf',
  },
  {
    docNumber: 'DOC 04',
    title: 'School Recognition Orders',
    description:
      'Renewal of recognition by the District Educational Officer, Karimnagar for 2024–25 to 2028–29 and for 2019–20 to 2023–24 (Rc.No. 921/A3/2018), and provisional recognition for Class VIII by the Regional Joint Director of School Education, Warangal (L.Dis.No. 2119/A1/2017).',
    tags: ['DEO Karimnagar', 'RJDSE Warangal', '2024–25 to 2028–29'],
    category: 'Academics & Affiliation',
    file: 'school-recognition-orders.pdf',
  },
  {
    docNumber: 'DOC 05',
    title: 'DEO Proceedings for Change of School Name',
    description:
      'Proceedings of the District Educational Officer, Karimnagar communicating the change of name from Academic Heights Public School to Vidhyapeeth High School for the academic year 2026–2027, under the same management, Shrija Educational Society.',
    tags: ['Rc.No. 2565/B3/2026', 'Dated 24-10-2026'],
    category: 'Governance & Safety',
    file: 'deo-proceedings-school-name-change.pdf',
  },
  {
    docNumber: 'DOC 06',
    title: 'Fire Safety Certificate Issued by Competent Authority',
    description:
      'Renewal of No Objection Certificate for Occupancy of the school building (Ground + 2 floors) issued by the District Fire Officer, Karimnagar Division, Telangana State Disaster Response & Fire Services Department. Valid for five years from the date of issue.',
    tags: ['Ack. No. 433240002024', 'Dated 07-04-2024'],
    category: 'Governance & Safety',
    file: 'fire-safety-noc-renewal-certificate.pdf',
  },
  {
    docNumber: 'DOC 07',
    title: 'Land Certificate (Appendix X)',
    description:
      'Certificate of Land issued by the Tahsildar, Kothapally Mandal for land at Sy. No. 238, 240 & 241, Kothapalli, Karimnagar, leased to Shrija Educational Society for 30 years (12-06-2017 to 11-06-2047).',
    tags: ['File No. B/497/2026', 'Dated 07-10-2026'],
    category: 'Governance & Safety',
    file: 'land-certificate-appendix-x.pdf',
  },
  {
    docNumber: 'DOC 08',
    title: 'Sanitary and Drinking Water Certificate',
    description:
      'Sanitary Certificate for the purpose of recognition issued by the District Medical & Health Officer, Karimnagar, certifying sanitation, ventilation and safe drinking water facilities at Vidhyapeeth High School.',
    tags: ['Rc.No. 3010/DEMO/MEM/HE/2026', 'Dated 30-10-2026'],
    category: 'Governance & Safety',
    file: 'sanitary-and-drinking-water-certificate.pdf',
  },
  {
    docNumber: 'DOC 09',
    title: 'Self Certification – Extension of Affiliation',
    description:
      'Self-Certification Proforma for Extension of Affiliation, signed by the Principal and Shrija Educational Society, listing the school’s registration, recognition, fire safety, building safety, land, and water and sanitation certificates.',
    tags: ['Extension of Affiliation', 'Self Certification'],
    category: 'Academics & Affiliation',
    file: 'self-certification-extension-of-affiliation.pdf',
  },
  {
    docNumber: 'DOC 10',
    title: 'DEO Certificate and Self Certification – Fresh Affiliation',
    description:
      'Self-Certification Proforma for Fresh Affiliation up to Secondary Level, with the Appendix-II certificate (Parts A–C) signed by the District Educational Officer, Karimnagar.',
    tags: ['Appendix-II', 'Dated 30-10-2021'],
    category: 'Academics & Affiliation',
    file: 'self-certification-and-deo-certificate-fresh-affiliation.pdf',
  },
]

export const boardResults = [
  { year: '2022–2023', grade: 'Class X', registered: 78, passed: 78, passPercent: '100%', exemplary: '38.4%' },
  { year: '2021–2022', grade: 'Class X', registered: 65, passed: 65, passPercent: '100%', exemplary: '35.2%' },
  { year: '2020–2021', grade: 'Class X', registered: 54, passed: 54, passPercent: '100%', exemplary: '32.8%' },
]
