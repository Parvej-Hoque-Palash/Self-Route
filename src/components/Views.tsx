import { useMemo, useState, type ReactNode } from 'react';
import LiteYouTubeEmbed from 'react-lite-youtube-embed';
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';
import { AlertTriangle, ArrowLeft, CheckSquare, Mail, ExternalLink, FileText, GraduationCap, Lightbulb, ListChecks, PlayCircle, Search, ShieldCheck } from 'lucide-react';
import type { EmProgram, EmSection, LetterGuide, PortalCatalogEntry, ProfessorItem, ProgramItem, StepItem, UniversityItem, VideoItem } from '../types/study';
import type { LeafView } from '../lib/tree';

const Card = ({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) => (
  <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm dark:border-[#1F2937] dark:bg-[#161E2E] sm:p-6">
    <div className="mb-4 flex items-center gap-3">
      <span className="h-6 w-1.5 rounded-full bg-[#A800E5] dark:bg-[#B833F5]" />
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3E8FF] text-[#A800E5] dark:bg-[#2E1049] dark:text-[#B833F5]">{icon}</span>
      <h2 className="text-lg font-semibold text-[#111827] dark:text-[#F9FAFB]">{title}</h2>
    </div>
    {children}
  </section>
);

const Steps = ({ steps }: { steps: StepItem[] }) => (
  <ol className="space-y-4">
    {steps.map((s, i) => (
      <li key={i} className="flex gap-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#A800E5] text-sm font-semibold text-white dark:bg-[#9333EA]">{i + 1}</span>
        <div className="min-w-0">
          <h3 className="font-semibold text-[#111827] dark:text-[#F9FAFB]">{s.title}</h3>
          <p className="mt-1 text-sm text-[#374151] dark:text-[#D1D5DB]">{s.description}</p>
          {s.tip && (
            <p className="mt-2 flex items-start gap-2 rounded-lg bg-[#F5E8FF] px-3 py-2 text-sm text-[#6B21A8] dark:bg-[#2E1049] dark:text-[#E9D5FF]">
              <Lightbulb size={16} className="mt-0.5 shrink-0" />
              <span>{s.tip}</span>
            </p>
          )}
        </div>
      </li>
    ))}
  </ol>
);

const Checklist = ({ items }: { items: string[] }) => (
  <ul className="space-y-2.5">
    {items.map((d, i) => (
      <li key={i} className="flex items-start gap-3 text-sm text-[#374151] dark:text-[#D1D5DB]">
        <CheckSquare size={18} className="mt-0.5 shrink-0 text-[#A800E5] dark:text-[#B833F5]" />
        <span>{d}</span>
      </li>
    ))}
  </ul>
);

const Videos = ({ videos }: { videos: VideoItem[] }) => (
  <Card title={videos.length > 1 ? 'Video Guides (watch in order)' : 'Video Guide'} icon={<PlayCircle size={20} />}>
    <div className="space-y-6">
      {videos.map((v, i) => (
        <div key={`${v.id}-${i}`}>
          <div className="mb-2">
            <h3 className="font-semibold text-[#111827] dark:text-[#F9FAFB]">
              Part {i + 1}: {v.title}
              {v.duration && <span className="ml-2 text-xs font-normal text-[#6B7280] dark:text-[#9CA3AF]">{v.duration}</span>}
            </h3>
            {v.description && <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF]">{v.description}</p>}
          </div>
          <div className="overflow-hidden rounded-xl">
            <LiteYouTubeEmbed id={v.id} title={v.title} params={v.start ? `start=${v.start}` : ''} poster="hqdefault" />
          </div>
        </div>
      ))}
    </div>
  </Card>
);

const Heading = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <header className="mb-6">
    <p className="text-sm font-semibold text-[#A800E5] dark:text-[#B833F5]">{subtitle}</p>
    <h1 className="mt-1 text-2xl font-bold text-[#111827] dark:text-[#F9FAFB] sm:text-3xl">{title}</h1>
  </header>
);

const Catalog = ({ entity, catalog }: { entity: string; catalog: PortalCatalogEntry[] }) => {
  const [query, setQuery] = useState('');
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog;
    return catalog
      .map((u) => {
        const uniMatch = u.name.toLowerCase().includes(q);
        const programs = uniMatch ? u.programs : u.programs.filter((p) => p.toLowerCase().includes(q));
        return { ...u, programs };
      })
      .filter((u) => u.programs.length > 0);
  }, [catalog, query]);
  const total = results.reduce((n, u) => n + u.programs.length, 0);

  return (
    <div className="space-y-6">
      <Heading title={`Programs on ${entity}`} subtitle="Universities and programs you can apply to through this portal" />
      <Card title="Search universities or programs" icon={<Search size={20} />}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a university or program, e.g. Data Science"
          aria-label="Search universities and programs"
          className="w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#111827] outline-none focus:border-[#A800E5] focus:ring-2 focus:ring-[#A800E5]/30 dark:border-[#1F2937] dark:bg-[#0B0F19] dark:text-[#F9FAFB]"
        />
        <p className="mt-2 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
          {total} program{total === 1 ? '' : 's'} in {results.length} universit{results.length === 1 ? 'y' : 'ies'}
        </p>
        <div className="mt-4 space-y-5">
          {results.length === 0 && <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF]">No match found. Try another word.</p>}
          {results.map((u) => (
            <div key={u.id}>
              <h3 className="font-semibold text-[#111827] dark:text-[#F9FAFB]">{u.name}</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {u.programs.map((p) => (
                  <li key={p} className="rounded-full bg-[#F3E8FF] px-3 py-1 text-sm text-[#6B21A8] dark:bg-[#2E1049] dark:text-[#E9D5FF]">{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

const EM_STATUS: Record<EmProgram['status'], { label: string; cls: string }> = {
  scholarship: { label: 'EM scholarships', cls: 'bg-[#DCFCE7] text-[#166534] dark:bg-[#052E16] dark:text-[#86EFAC]' },
  none: { label: 'No EM scholarships', cls: 'bg-[#FFEDD5] text-[#9A3412] dark:bg-[#431407] dark:text-[#FDBA74]' },
  noIntake: { label: 'No 2027 intake', cls: 'bg-[#FEE2E2] text-[#991B1B] dark:bg-[#450A0A] dark:text-[#FCA5A5]' },
  check: { label: 'Check website', cls: 'bg-[#F3F4F6] text-[#374151] dark:bg-[#1F2937] dark:text-[#D1D5DB]' },
};

const EmField = ({ label, value }: { label: string; value?: string }) => (
  <div>
    <dt className="text-xs font-semibold text-[#6B7280] dark:text-[#9CA3AF]">{label}</dt>
    <dd className={`text-sm ${value ? 'text-[#111827] dark:text-[#F9FAFB]' : 'italic text-[#6B7280] dark:text-[#9CA3AF]'}`}>{value ?? 'Check website'}</dd>
  </div>
);

const EmLink = ({ href, children }: { href?: string; children: ReactNode }) =>
  href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-[#A800E5] hover:underline dark:text-[#B833F5]">
      <ExternalLink size={14} />
      {children}
    </a>
  ) : null;

const EmCard = ({ p }: { p: EmProgram }) => {
  const st = EM_STATUS[p.status];
  return (
    <li className="rounded-xl border border-[#E5E7EB] p-4 dark:border-[#1F2937]">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h4 className="font-semibold text-[#111827] dark:text-[#F9FAFB]">
            {p.acronym} <span className="text-xs font-normal text-[#6B7280] dark:text-[#9CA3AF]">No. {p.number} in the EU catalogue</span>
          </h4>
          <p className="text-sm text-[#374151] dark:text-[#D1D5DB]">{p.name}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${st.cls}`}>{st.label}</span>
      </div>
      <dl className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
        <EmField label="Deadline(s)" value={p.deadlines} />
        <EmField label="Next intake" value={p.nextIntake} />
        <EmField label="EM scholarship" value={p.scholarship} />
        <EmField label="Tuition (self-funded)" value={p.tuition} />
        <EmField label="Duration" value={p.duration} />
        <EmField label="Entry requirements" value={p.requirements} />
        <div className="sm:col-span-2"><EmField label="Universities" value={p.universities} /></div>
        {p.note && <div className="sm:col-span-2"><EmField label="Note" value={p.note} /></div>}
      </dl>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
        <EmLink href={p.links.official}>Official website</EmLink>
        <EmLink href={p.links.admissions}>Admissions info</EmLink>
        <EmLink href={p.links.catalogue}>EU catalogue</EmLink>
      </div>
    </li>
  );
};

const EmPrograms = ({ entity, sections }: { entity: string; sections: EmSection[] }) => {
  const [query, setQuery] = useState('');
  const [field, setField] = useState('all');
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sections
      .filter((s) => field === 'all' || s.id === field)
      .map((s) => ({
        ...s,
        programs: q
          ? s.programs.filter((p) => [p.acronym, p.name, p.universities ?? ''].some((t) => t.toLowerCase().includes(q)))
          : s.programs,
      }))
      .filter((s) => s.programs.length > 0);
  }, [sections, query, field]);
  const total = results.reduce((n, s) => n + s.programs.length, 0);
  const chip = (id: string, label: string) => (
    <button
      key={id}
      type="button"
      onClick={() => setField(id)}
      className={`rounded-full px-3 py-1 text-sm ${field === id ? 'bg-[#A800E5] text-white dark:bg-[#9333EA]' : 'bg-[#F3E8FF] text-[#6B21A8] dark:bg-[#2E1049] dark:text-[#E9D5FF]'}`}
    >
      {label}
    </button>
  );

  return (
    <div className="space-y-6">
      <Heading title={`Programs: ${entity}`} subtitle="Joint master programs grouped by field of study" />
      <Card title="Search programs" icon={<Search size={20} />}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by acronym, program name or university, e.g. data, Aalto"
          aria-label="Search Erasmus Mundus programs"
          className="w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#111827] outline-none focus:border-[#A800E5] focus:ring-2 focus:ring-[#A800E5]/30 dark:border-[#1F2937] dark:bg-[#0B0F19] dark:text-[#F9FAFB]"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {chip('all', 'All fields')}
          {sections.map((s) => chip(s.id, `${s.name} (${s.programs.length})`))}
        </div>
        <p className="mt-2 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
          {total} program{total === 1 ? '' : 's'}. Source: Erasmus Mundus 2027 guide by Muhammad Asad (checked 25-26 Nov 2026). Not an official EU document, so always confirm on each program website.
        </p>
      </Card>
      {results.length === 0 && <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF]">No match found. Try another word.</p>}
      {results.map((s) => (
        <Card key={s.id} title={`${s.name} (${s.programs.length})`} icon={<GraduationCap size={20} />}>
          <ul className="space-y-3">
            {s.programs.map((p) => (
              <EmCard key={p.number} p={p} />
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
};

const LetterTypes = ({ letters }: { letters: LetterGuide }) => {
  const [sel, setSel] = useState(letters.types[0].id);
  const t = letters.types.find((x) => x.id === sel) ?? letters.types[0];
  const cell = (id: string) => (id === t.id ? 'bg-[#F3E8FF] dark:bg-[#2E1049]' : '');
  return (
    <>
      <Card title="SOP, MOL or CL?" icon={<FileText size={20} />}>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Letter types">
          {letters.types.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={x.id === t.id}
              onClick={() => setSel(x.id)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold ${x.id === t.id ? 'bg-[#A800E5] text-white dark:bg-[#9333EA]' : 'bg-[#F3E8FF] text-[#6B21A8] dark:bg-[#2E1049] dark:text-[#E9D5FF]'}`}
            >
              {x.name} ({x.abbr})
            </button>
          ))}
        </div>
        <div className="mt-5">
          <h3 className="text-lg font-semibold text-[#111827] dark:text-[#F9FAFB]">{t.name} ({t.abbr})</h3>
          <dl className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            <EmField label="Length" value={t.length} />
            <EmField label="Where it is used" value={t.usedIn} />
            <EmField label="Time focus" value={t.timeFocus} />
            <EmField label="Main content" value={t.mainContent} />
          </dl>
          {t.answers && (
            <div className="mt-5">
              <h4 className="font-semibold text-[#111827] dark:text-[#F9FAFB]">What a {t.name.toLowerCase()} should answer</h4>
              <ol className="mt-2 space-y-2">
                {t.answers.map((a, i) => (
                  <li key={a} className="flex items-center gap-3 text-sm text-[#374151] dark:text-[#D1D5DB]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#A800E5] text-xs font-semibold text-white dark:bg-[#9333EA]">{i + 1}</span>
                    {a}
                  </li>
                ))}
              </ol>
            </div>
          )}
          {t.example && (
            <div className="mt-5 rounded-xl bg-[#F9FAFB] p-4 dark:bg-[#0B0F19]">
              <h4 className="font-semibold text-[#111827] dark:text-[#F9FAFB]">{t.example.title}</h4>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#374151] dark:text-[#D1D5DB]">
                {t.example.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-[#6B7280] dark:text-[#9CA3AF]">{t.example.note}</p>
            </div>
          )}
        </div>
      </Card>
      <Card title="SOP vs Motivation Letter vs Cover Letter" icon={<ListChecks size={20} />}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-left text-sm text-[#374151] dark:text-[#D1D5DB]">
            <thead>
              <tr className="border-b border-[#E5E7EB] dark:border-[#1F2937]">
                <th className="p-2" />
                {letters.types.map((x) => (
                  <th key={x.id} className={`p-2 font-semibold text-[#111827] dark:text-[#F9FAFB] ${cell(x.id)}`}>{x.name} ({x.abbr})</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {([['Time focus', 'timeFocus'], ['Main content', 'mainContent'], ['Length', 'length'], ['Used in', 'usedIn']] as const).map(([label, key]) => (
                <tr key={key} className="border-b border-[#E5E7EB] align-top last:border-0 dark:border-[#1F2937]">
                  <th scope="row" className="p-2 font-semibold text-[#111827] dark:text-[#F9FAFB]">{label}</th>
                  {letters.types.map((x) => (
                    <td key={x.id} className={`p-2 ${cell(x.id)}`}>{x[key]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <Card title="Golden rules for your letter" icon={<CheckSquare size={20} />}>
        <Checklist items={letters.goldenRules} />
      </Card>
    </>
  );
};

const ProfessorList = ({ professors }: { professors: ProfessorItem[] }) => (
  <ul className="divide-y divide-[#E5E7EB] dark:divide-[#1F2937]">
            {professors.map((f) => (
              <li key={f.id} className="py-3 first:pt-0 last:pb-0">
                <h3 className="font-semibold text-[#111827] dark:text-[#F9FAFB]">{f.name}</h3>
                {f.email && (
                  <a href={`mailto:${f.email}`} className="mt-1 inline-flex items-center gap-2 break-all text-sm text-[#A800E5] hover:underline dark:text-[#B833F5]">
                    <Mail size={14} /> {f.email}
                  </a>
                )}
                {f.researchInterests.length > 0 && (
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {f.researchInterests.map((t) => (
                      <li key={t} className="rounded-full bg-[#F3E8FF] px-3 py-1 text-xs text-[#6B21A8] dark:bg-[#2E1049] dark:text-[#E9D5FF]">{t}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
);

type DirectTab = 'how' | 'req' | 'apply' | 'prof';
const DIRECT_TABS: { id: DirectTab; label: string }[] = [
  { id: 'how', label: 'How to Apply' },
  { id: 'req', label: 'Requirements' },
  { id: 'apply', label: 'Apply' },
];

const DirectBrowser = ({ entity, universities }: { entity: string; universities: UniversityItem[] }) => {
  const [query, setQuery] = useState('');
  const [sel, setSel] = useState<{ uni: UniversityItem; program: ProgramItem } | null>(null);
  const [tab, setTab] = useState<DirectTab>('how');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return universities
      .map((u) => {
        const programs = u.programs?.length ? u.programs : [{ id: `${u.id}-general`, name: 'All programs (general guide)' }];
        const uniMatch = u.name.toLowerCase().includes(q);
        return { uni: u, programs: !q || uniMatch ? programs : programs.filter((p) => p.name.toLowerCase().includes(q)) };
      })
      .filter((r) => r.programs.length > 0);
  }, [universities, query]);
  const total = results.reduce((n, r) => n + r.programs.length, 0);

  const open = (uni: UniversityItem, program: ProgramItem) => {
    setSel({ uni, program });
    setTab(program.professors?.length || program.note ? 'prof' : 'how');
    window.scrollTo({ top: 0 });
  };

  if (sel) {
    const { uni, program } = sel;
    const hasProfs = !!program.professors?.length;
    const tabs = hasProfs || program.note ? [{ id: 'prof' as const, label: hasProfs ? 'Professors' : 'Position details' }, ...DIRECT_TABS] : DIRECT_TABS;
    const details = program.details ?? uni.details;
    return (
      <div className="space-y-6">
        <button type="button" onClick={() => setSel(null)} className="flex items-center gap-2 text-sm font-medium text-[#A800E5] hover:underline dark:text-[#B833F5]">
          <ArrowLeft size={16} /> Back to universities and programs
        </button>
        <p className="-mb-2 text-sm text-[#6B7280] dark:text-[#9CA3AF]">
          {uni.name} · {program.name}
        </p>
        <div role="tablist" aria-label="Program sections" className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                tab === t.id
                  ? 'bg-[#A800E5] text-white shadow-sm dark:bg-[#9333EA]'
                  : 'border border-[#E5E7EB] bg-white text-[#374151] hover:bg-[#F5E8FF] dark:border-[#1F2937] dark:bg-[#161E2E] dark:text-[#D1D5DB] dark:hover:bg-[#2E1049]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        {tab === 'prof' ? (
          <div className="space-y-6">
            <Heading title={`${hasProfs ? 'Professors' : 'Position'}: ${program.name}`} subtitle={uni.name} />
            <Card title={hasProfs ? 'Potential supervisors' : 'About this position'} icon={<GraduationCap size={20} />}>
              {hasProfs && <ProfessorList professors={program.professors ?? []} />}
              <p className="mt-4 text-xs text-[#6B7280] dark:text-[#9CA3AF]">{program.note ?? 'Sample professor data. Replace with real names and emails from the official department page before contacting anyone.'}</p>
              {program.link && (
                <a href={program.link} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm text-[#A800E5] hover:underline dark:text-[#B833F5]">
                  <ExternalLink size={14} /> Open the position page
                </a>
              )}
            </Card>
          </div>
        ) : (
          <LeafContent view={{ kind: tab, entity: `${program.name} at ${uni.name}`, details }} />
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Heading title={`Direct University Apply: ${entity}`} subtitle="Choose a university and program" />
      <Card title="Search universities or programs" icon={<Search size={20} />}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a university or program, e.g. Data Science"
          aria-label="Search universities and programs"
          className="w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm text-[#111827] outline-none focus:border-[#A800E5] focus:ring-2 focus:ring-[#A800E5]/30 dark:border-[#1F2937] dark:bg-[#0B0F19] dark:text-[#F9FAFB]"
        />
        <p className="mt-2 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
          {total} program{total === 1 ? '' : 's'} in {results.length} universit{results.length === 1 ? 'y' : 'ies'}. Click a program to see How to Apply, Requirements and Apply.
        </p>
      </Card>
      {results.length === 0 && <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF]">No match found. Try another word.</p>}
      {results.map(({ uni, programs }) => (
        <Card key={uni.id} title={uni.name} icon={<GraduationCap size={20} />}>
          <ul className="flex flex-wrap gap-2">
            {programs.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => open(uni, p)}
                  className="rounded-full bg-[#F3E8FF] px-3 py-1.5 text-sm text-[#6B21A8] transition-colors hover:bg-[#A800E5] hover:text-white dark:bg-[#2E1049] dark:text-[#E9D5FF] dark:hover:bg-[#9333EA]"
                >
                  {p.name}
                </button>
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
};

export const Welcome = ({ section = 'countries' }: { section?: 'countries' | 'scholarships' | 'documents' }) => (
  <div>
    <Heading title={section === 'scholarships' ? 'Top Scholarships' : section === 'documents' ? 'Document Preparation' : 'Welcome to Self Route'} subtitle={section === 'scholarships' ? 'Funding for study abroad' : section === 'documents' ? 'Prepare strong application documents' : 'Your self-processing guide'} />
    <Card title="How to use" icon={<GraduationCap size={20} />}>
      <p className="text-sm text-[#374151] dark:text-[#D1D5DB]">
        {section === 'scholarships'
          ? 'Pick a scholarship from the menu. Each one has How to Apply, Requirements and a direct link to Apply.'
          : section === 'documents'
          ? 'Pick a document from the menu (CV, SOP / MOL, LOR, Work / Research Experience) to see how to prepare it step by step.'
          : 'Use the menu on the left (on a phone, tap Countries), pick a country, then follow University Admission → degree → application track. Every university and scholarship has a step-by-step guide, requirements and a direct link to apply. Visa Processing has its own guide for each degree.'}
      </p>
    </Card>
  </div>
);

export const LeafContent = ({ view }: { view: LeafView }) => {
  switch (view.kind) {
    case 'how':
      return (
        <div className="space-y-6">
          <Heading title={`How to Apply: ${view.entity}`} subtitle="Step-by-step guide" />
          <Card title="Application Steps" icon={<ListChecks size={20} />}>
            <Steps steps={view.details.howToApply.steps} />
          </Card>
          <Videos videos={view.details.howToApply.videos} />
        </div>
      );
    case 'req':
      return (
        <div className="space-y-6">
          <Heading title={`Requirements: ${view.entity}`} subtitle="What you need before applying" />
          <Card title="Eligibility & Qualifications" icon={<GraduationCap size={20} />}>
            <Checklist items={view.details.requirements.eligibility} />
          </Card>
          <Card title="Required Documents" icon={<FileText size={20} />}>
            <Checklist items={view.details.requirements.documents} />
          </Card>
        </div>
      );
    case 'apply': {
      const p = view.details.applyPortal;
      return (
        <div className="space-y-6">
          <Heading title={`Apply: ${view.entity}`} subtitle="Official application" />
          <Card title="Continue to the official website" icon={<ExternalLink size={20} />}>
            <dl className="space-y-2 text-sm">
              <div><dt className="font-semibold text-[#111827] dark:text-[#F9FAFB]">Name</dt><dd className="text-[#374151] dark:text-[#D1D5DB]">{view.entity}</dd></div>
              <div><dt className="font-semibold text-[#111827] dark:text-[#F9FAFB]">Portal</dt><dd className="text-[#374151] dark:text-[#D1D5DB]">{p.portalName}</dd></div>
              <div><dt className="font-semibold text-[#111827] dark:text-[#F9FAFB]">URL</dt><dd className="break-all text-[#6B7280] dark:text-[#9CA3AF]">{p.url}</dd></div>
            </dl>
            <ul className="mt-4 space-y-2">
              {p.notes.map((n, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#374151] dark:text-[#D1D5DB]">
                  <ShieldCheck size={16} className="mt-0.5 shrink-0 text-[#A800E5] dark:text-[#B833F5]" />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#A800E5] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#8B00C2] dark:bg-[#9333EA] dark:hover:bg-[#A855F7]"
            >
              Open official portal <ExternalLink size={16} />
            </a>
          </Card>
        </div>
      );
    }
    case 'doc':
      return (
        <div className="space-y-6">
          <Heading title={view.guide.name} subtitle="Document preparation" />
          {view.guide.letters && <LetterTypes key={view.guide.id} letters={view.guide.letters} />}
          <Card title="Overview" icon={<FileText size={20} />}>
            <p className="text-sm text-[#374151] dark:text-[#D1D5DB]">{view.guide.summary}</p>
          </Card>
          <Card title="How to Prepare" icon={<ListChecks size={20} />}>
            <Steps steps={view.guide.steps} />
          </Card>
          <Card title="What to Include" icon={<CheckSquare size={20} />}>
            <Checklist items={view.guide.include} />
          </Card>
          <Card title="Common Mistakes to Avoid" icon={<AlertTriangle size={20} />}>
            <ul className="space-y-2.5">
              {view.guide.mistakes.map((m, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[#374151] dark:text-[#D1D5DB]">
                  <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[#A800E5] dark:text-[#B833F5]" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Videos videos={view.guide.videos} />
        </div>
      );
    case 'direct':
      return <DirectBrowser key={view.entity} entity={view.entity} universities={view.universities} />;
    case 'catalog':
      return <Catalog key={view.entity} entity={view.entity} catalog={view.catalog} />;
    case 'emPrograms':
      return <EmPrograms key={view.entity} entity={view.entity} sections={view.sections} />;
    case 'visaHow':
      return (
        <div className="space-y-6">
          <Heading title={`Visa: How to Process (${view.country})`} subtitle="Visa Processing" />
          <Card title="Visa Application Workflow" icon={<ListChecks size={20} />}>
            <Steps steps={view.visa.howToProcess} />
          </Card>
        </div>
      );
    case 'visaDocs':
      return (
        <div className="space-y-6">
          <Heading title={`Visa: Required Documents (${view.country})`} subtitle="Visa Processing" />
          {view.visa.documentGroups ? (
            view.visa.documentGroups.map((g) => (
              <Card key={g.title} title={g.title} icon={<FileText size={20} />}>
                <Checklist items={g.items} />
              </Card>
            ))
          ) : (
            <Card title="Document Checklist" icon={<FileText size={20} />}>
              <Checklist items={view.visa.requiredDocuments} />
            </Card>
          )}
        </div>
      );
    case 'visaPrep':
      return (
        <div className="space-y-6">
          <Heading title={`Visa: Document Preparation (${view.country})`} subtitle="Visa Processing" />
          <Card title="How to Prepare Each Document" icon={<ListChecks size={20} />}>
            <Steps steps={view.visa.documentPreparation} />
          </Card>
        </div>
      );
  }
};
