import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronRight, Compass, FileText, Globe2, Award, Menu } from 'lucide-react';
import { countries } from './data/allCountries';
import { globalScholarships } from './data/scholarshipsData';
import { documentGuides } from './data/documentsData';
import { buildDocumentsTree, buildScholarshipTree, buildTree, findPath, type TreeNode } from './lib/tree';
import { Sidebar } from './components/Sidebar';
import { LeafContent, Welcome } from './components/Views';

type Section = 'countries' | 'scholarships' | 'documents';

const THEME_KEY = 'selfroute-theme';

const readTheme = (): boolean => {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark';
  } catch {
    return false;
  }
};

const TABS: { id: Section; label: string; icon: typeof Globe2 }[] = [
  { id: 'countries', label: 'Countries', icon: Globe2 },
  { id: 'scholarships', label: 'Scholarships', icon: Award },
  { id: 'documents', label: 'Documents', icon: FileText },
];

const LABEL: Record<Section, string> = { countries: 'Countries', scholarships: 'Scholarships', documents: 'Documents' };

export default function App() {
  const trees = useMemo<Record<Section, TreeNode[]>>(
    () => ({
      countries: buildTree(countries),
      scholarships: buildScholarshipTree(globalScholarships),
      documents: buildDocumentsTree(documentGuides),
    }),
    [],
  );
  const [section, setSection] = useState<Section>('countries');
  const [dark, setDark] = useState<boolean>(readTheme);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [selectedBy, setSelectedBy] = useState<Record<Section, TreeNode | null>>({ countries: null, scholarships: null, documents: null });
  const [drawerOpen, setDrawerOpen] = useState(false);

  const tree = trees[section];
  const selected = selectedBy[section];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    } catch {
      /* storage unavailable */
    }
  }, [dark]);

  const toggle = useCallback((id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const select = useCallback(
    (node: TreeNode) => {
      setSelectedBy((prev) => ({ ...prev, [section]: node }));
      setDrawerOpen(false);
      window.scrollTo({ top: 0 });
    },
    [section],
  );

  const crumbs = selected ? findPath(tree, selected.id) ?? [] : [];
  const crumbLabels = [...(section !== 'countries' && crumbs.length ? [LABEL[section]] : []), ...crumbs.map((c) => c.label)];

  const sidebarProps = {
    tree,
    expanded,
    selectedId: selected?.id ?? null,
    dark,
    heading: LABEL[section],
    onToggle: toggle,
    onSelect: select,
    onToggleTheme: () => setDark((d) => !d),
  };

  const tabs = (
    <div role="tablist" aria-label="Sections" className="flex gap-1 rounded-xl bg-[#F3F4F6] p-1 dark:bg-[#0B0F19]">
      {TABS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={section === id}
          onClick={() => setSection(id)}
          className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium transition-colors sm:px-4 ${
            section === id
              ? 'bg-[#A800E5] text-white shadow-sm dark:bg-[#9333EA]'
              : 'text-[#374151] hover:bg-[#F5E8FF] dark:text-[#D1D5DB] dark:hover:bg-[#2E1049]'
          }`}
        >
          <Icon size={16} className="hidden sm:block" /> {label}
        </button>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#374151] dark:bg-[#0B0F19] dark:text-[#D1D5DB]">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white px-4 py-2.5 dark:border-[#1F2937] dark:bg-[#111827]">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3E8FF] text-[#A800E5] dark:bg-[#2E1049] dark:text-[#B833F5]">
              <Compass size={20} />
            </span>
            <div className="leading-tight">
              <p className="text-lg font-bold text-[#111827] dark:text-[#F9FAFB]">Self Route</p>
              <p className="hidden text-xs font-medium text-[#A800E5] dark:text-[#B833F5] sm:block">Study abroad, no agency needed</p>
            </div>
          </div>
          <div className="hidden md:block md:w-[26rem]">{tabs}</div>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-[#A800E5] px-4 py-2 text-sm font-semibold text-white hover:bg-[#8B00C2] dark:bg-[#9333EA] md:hidden"
          >
            <Menu size={18} /> {LABEL[section]} / Menu
          </button>
        </div>
        <div className="mt-2 md:hidden">{tabs}</div>
      </header>

      <div className="md:flex">
        {/* Desktop sidebar */}
        <aside className="sticky top-[65px] hidden h-[calc(100vh-65px)] w-80 shrink-0 border-r border-[#E5E7EB] dark:border-[#1F2937] md:block">
          <Sidebar {...sidebarProps} />
        </aside>

        {/* Mobile drawer */}
        {drawerOpen && (
          <div className="fixed inset-0 z-40 md:hidden" role="dialog" aria-modal="true">
            <div className="absolute inset-0 bg-black/50" onClick={() => setDrawerOpen(false)} />
            <div className="absolute inset-y-0 left-0 w-[85%] max-w-sm shadow-xl">
              <Sidebar {...sidebarProps} onClose={() => setDrawerOpen(false)} />
            </div>
          </div>
        )}

        <div className="flex min-h-[calc(100vh-65px)] min-w-0 flex-1 flex-col">
          <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-6 sm:px-8 sm:py-10">
            {crumbLabels.length > 0 && (
              <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                {crumbLabels.map((label, i) => (
                  <span key={`${label}-${i}`} className="flex items-center gap-1">
                    {i > 0 && <ChevronRight size={12} />}
                    <span className={i === crumbLabels.length - 1 ? 'font-semibold text-[#A800E5] dark:text-[#B833F5]' : ''}>{label}</span>
                  </span>
                ))}
              </nav>
            )}
            {selected?.view ? <LeafContent view={selected.view} /> : <Welcome section={section} />}
          </main>
          <footer className="bg-[#EFEAFF] px-4 py-4 text-center text-xs text-[#6B7280] dark:bg-[#17132B] dark:text-[#9CA3AF]">
            Self Route is a free guide. Always verify deadlines and requirements on official websites.
          </footer>
        </div>
      </div>
    </div>
  );
}
