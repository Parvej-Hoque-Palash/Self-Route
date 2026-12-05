# Self Route

Self-processing guide for studying abroad without agencies. React 18 + TypeScript + Vite + Tailwind (`darkMode: 'class'`), no backend.

## Run
    npm install
    npm run dev      # development
    npm run build    # type-check + production build (dist/)

## Deploy (free)
Push to GitHub and import into Netlify (`public/_redirects`) or Vercel (`vercel.json`). Build command `npm run build`, output `dist`.

## Structure
    src/types/study.ts          TypeScript interfaces
    src/data/countryConfigs.ts  Short configs for 15 countries (USA, Canada, France, Spain, Italy, Portugal,
                                Switzerland, Finland, Norway, UK, Austria, Denmark, Australia, Japan, Hungary)
    src/data/buildCountry.ts    Turns a config into Bachelor / Masters / PhD data
    src/data/countriesData.ts   Hand-written Germany and Sweden + shared helpers (uni, scholarship)
    src/data/allCountries.ts    Display order of all countries
    src/data/scholarshipsData.ts  Global scholarships (top-bar Scholarships tab)
    src/data/documentsData.ts   CV / SOP / LOR / experience guides (top-bar Documents tab)
    src/lib/tree.ts             builds the sidebar tree from the data
    src/components/Sidebar.tsx  nested accordion + Moon/Sun theme toggle
    src/components/Views.tsx    How to Apply / Requirements / Apply / Visa views
    src/App.tsx                 layout, mobile drawer, breadcrumb, theme

## Adding a new country (easy way)
Copy a config in `src/data/countryConfigs.ts` (for example `japan`), change universities, portals, scholarships and visa text,
add it to `countryConfigs` at the bottom and to `ORDER` in `src/data/allCountries.ts`.
Programs under Direct University Apply: give a university `programs: { bachelor: [...], masters: [...] }` (or `profile: 'tech'`/`'general'` for the sample list) in `countryConfigs.ts`. PhD programs and professors come from `phdPrograms()` in `countriesData.ts`.
Use `degrees: [...]` on a university to limit which degrees apply directly, and `portals` for central application portals.

## Adding content in detail (src/data/countriesData.ts, used by Germany and Sweden)
- Country: add an object to `countries` (`id`, `name`, `flag`, `admission: { bachelor, masters }`).
- University: add `uni({ name, degree, portalName, url, deadline, language, gpa, ... })` to `directApply`, or to a portal's `universities`.
- Portal: add `{ id, name, universities: [...] }` to `portalApply`.
- Scholarship: add `scholarship({ name, url, portalName, deadline, coverage, eligibility, documents, steps })` to `scholarshipApply`.
- YouTube video: pass `videos: [{ id: 'VIDEO_ID', title, duration?, description?, start? }]` to `uni()` / `scholarship()`. Videos render one after another. `start` is seconds.
- Visa: edit `germanyVisa` / `swedenVisa` or give a new country its own `VisaTrackData`.

Most entries use the `M7lc1UVf-VE` placeholder video; the Sweden universities use `EDvWwwsYuXA`. The sample data should be verified against official websites.
