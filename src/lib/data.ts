import { load } from 'js-yaml';

// Reads src/data/<name>.yaml. For another language, add src/data/<lang>/<name>.yaml:
// files missing from that folder fall back to the English ones.
const files = import.meta.glob<string>('../data/**/*.yaml', { query: '?raw', import: 'default', eager: true });

function read<T>(name: string, lang = 'en'): T {
  const raw = files[`../data/${lang}/${name}.yaml`] ?? files[`../data/${name}.yaml`];
  if (raw === undefined) throw new Error(`Missing data file: src/data/${name}.yaml`);
  return load(raw) as T;
}

// Placeholders are visible while developing (or with SHOW_TODOS=1) and left out of the live site.
export const showTodos = import.meta.env.DEV || import.meta.env.SHOW_TODOS === '1';
export const isTodo = (value: unknown) => typeof value === 'string' && value.startsWith('TODO(youssef)');
export const isVisible = (value: unknown) => Boolean(value) && (showTodos || !isTodo(value));

export interface Link { label: string; url: string; icon?: string; hidden?: string }
export interface Step { dates: string; fallbackDates?: string; title: string; place: string; mark: string; logo?: string; colors?: string[]; text: string }
export interface Publication {
  title: string; authors: { name: string; me?: boolean }[]; venue: string; year: number;
  status?: string; image?: string; imageAlt?: string; links: Link[]; bibtex?: string;
}
export interface NewsItem { date: string; text: string; url?: string }
export interface Cv { label: string; file: string }
export interface DrawingInfo { file: string; title?: string; alt?: string; date?: string; medium?: string; order?: number }
type Titled = { title: string };
export interface Site {
  name: string; description: string; location: string;
  nav: { id: string; label: string }[];
  ui: Record<string, string>;
  hero: { greeting: string; tagline: string; photo: string; photoAlt: string; hoverPhoto?: string; hoverPhotoAlt?: string; doodleNote: string };
  about: Titled & {
    bio: string[]; phd: { show: boolean; text: string };
    likesTitle: string; likes: { icon: string; title: string; text: string }[];
  };
  path: Titled;
  portfolio: Titled & {
    filterLabel: string; filters: Record<'all' | 'projects' | 'drawings', string>;
    projectsTitle: string; drawingsTitle: string; drawingsPlaceholder: string;
  };
  publications: Titled;
  cv: Titled & { text: string };
  contact: Titled & { text: string; textNoEmail: string };
}

export const site = read<Site>('site');
export const links = read<Link[]>('links').filter((l) => isVisible(l.url) || l.hidden);
export const email = links.find((l) => l.icon === 'email')?.hidden;
export const steps = read<Step[]>('path').filter((s) => isVisible(s.title));
export const publications = read<Publication[]>('publications').filter((p) => isVisible(p.title));
export const news = read<NewsItem[] | null>('news') ?? [];
export const cvs = read<Cv[] | null>('cv') ?? [];
export const drawingInfo = read<DrawingInfo[] | null>('drawings') ?? [];

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
/** Turns **word** into bold. */
export const bold = (s: string) => escape(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
