import type { ActionLeafData, Country, EmSection, DegreeTracks, DocumentGuide, GlobalScholarship, PortalCatalogEntry, UniversityItem, VisaTrackData } from '../types/study';

export type LeafView =
  | { kind: 'how' | 'req' | 'apply'; entity: string; details: ActionLeafData }
  | { kind: 'doc'; guide: DocumentGuide }
  | { kind: 'direct'; entity: string; universities: UniversityItem[] }
  | { kind: 'catalog'; entity: string; catalog: PortalCatalogEntry[] }
  | { kind: 'emPrograms'; entity: string; sections: EmSection[] }
  | { kind: 'visaHow' | 'visaDocs' | 'visaPrep'; visa: VisaTrackData; country: string };

export interface TreeNode {
  id: string;
  label: string;
  icon?: string;
  children?: TreeNode[];
  view?: LeafView;
}

const actionLeaves = (parent: string, entity: string, details: ActionLeafData): TreeNode[] => [
  { id: `${parent}/how`, label: 'How to Apply', view: { kind: 'how', entity, details } },
  { id: `${parent}/req`, label: 'Requirements', view: { kind: 'req', entity, details } },
  { id: `${parent}/apply`, label: 'Apply', view: { kind: 'apply', entity, details } },
];

const trackNodes = (parent: string, t: DegreeTracks, entity: string): TreeNode[] =>
  ([
  t.directApply.length
    ? { id: `${parent}/direct`, label: 'Direct University Apply', view: { kind: 'direct', entity, universities: t.directApply } }
    : { id: `${parent}/direct`, label: 'Direct University Apply', children: [] },
  {
    id: `${parent}/portal`,
    label: 'Apply through Portal',
    children: t.portalApply.map((p) => {
      const pid = `${parent}/portal/${p.id}`;
      return {
        id: pid,
        label: p.name,
        children: [
          { id: `${pid}/how`, label: 'How to Apply', view: { kind: 'how', entity: p.name, details: p.details } },
          { id: `${pid}/req`, label: 'Requirements', view: { kind: 'req', entity: p.name, details: p.details } },
          { id: `${pid}/programs`, label: 'Programs', view: { kind: 'catalog', entity: p.name, catalog: p.catalog } },
          { id: `${pid}/apply`, label: 'Apply', view: { kind: 'apply', entity: p.name, details: p.details } },
        ],
      };
    }),
  },
  {
    id: `${parent}/scholarship`,
    label: 'Scholarship Apply',
    children: t.scholarshipApply.map((s) => {
      const id = `${parent}/scholarship/${s.id}`;
      return { id, label: s.name, children: actionLeaves(id, s.name, s.details) };
    }),
  },
] as TreeNode[]).filter((n) => n.view || (n.children?.length ?? 0) > 0);

export const buildTree = (countries: Country[]): TreeNode[] =>
  countries.map((c) => {
    const adm = `${c.id}/admission`;
    return {
      id: c.id,
      label: c.name,
      icon: c.flag,
      children: [
        {
          id: adm,
          label: 'University Admission',
          children: (['bachelor', 'masters', 'phd'] as const).map((d) => {
            const id = `${adm}/${d}`;
            const label = d === 'bachelor' ? 'Bachelor' : d === 'masters' ? 'Masters' : 'PhD';
            return { id, label, children: trackNodes(id, c.admission[d], `${c.name}, ${label}`) };
          }),
        },
        {
          id: `${c.id}/visa`,
          label: 'Visa Processing',
          children: [
            { id: `${c.id}/visa/how`, label: 'How to Process', view: { kind: 'visaHow', visa: c.visaProcessing, country: c.name } },
            { id: `${c.id}/visa/docs`, label: 'Required Documents', view: { kind: 'visaDocs', visa: c.visaProcessing, country: c.name } },
            { id: `${c.id}/visa/prep`, label: 'Document Preparation Process', view: { kind: 'visaPrep', visa: c.visaProcessing, country: c.name } },
          ],
        },
      ],
    };
  });

export const buildScholarshipTree = (items: GlobalScholarship[]): TreeNode[] =>
  items.map((s) => {
    const id = `global/${s.id}`;
    const leaves = actionLeaves(id, s.name, s.details);
    if (s.programSections) {
      const programs: TreeNode = { id: `${id}/programs`, label: 'Programs', view: { kind: 'emPrograms', entity: s.name, sections: s.programSections } };
      leaves.splice(2, 0, programs); // after Requirements
    }
    return { id, label: s.name, icon: s.flag, children: leaves };
  });

export const buildDocumentsTree = (guides: DocumentGuide[]): TreeNode[] =>
  guides.map((g) => ({ id: `doc/${g.id}`, label: g.name, icon: g.icon, view: { kind: 'doc', guide: g } }));

/** Returns the chain of nodes from root to the node with the given id. */
export const findPath = (nodes: TreeNode[], id: string, trail: TreeNode[] = []): TreeNode[] | null => {
  for (const n of nodes) {
    const next = [...trail, n];
    if (n.id === id) return next;
    if (n.children) {
      const found = findPath(n.children, id, next);
      if (found) return found;
    }
  }
  return null;
};
