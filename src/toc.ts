import source from '../public/P0_Foundation_W01_TOC.html?raw';

export type TocItem = { id: string; en: string; vi: string; tag?: string; child: boolean };
export type TocSection = { en: string; vi: string; items: TocItem[] };

// The original document remains the source of truth for the bilingual text.
const data = source.match(/const data=`([\s\S]*?)`;/)?.[1];
if (!data) throw new Error('Không tìm thấy dữ liệu mục lục');
export const sections: TocSection[] = [];
for (const row of data.trim().split('\n')) {
  if (row.startsWith('#')) {
    const [en, vi] = row.slice(1).split('|');
    sections.push({ en, vi, items: [] });
  } else {
    const child = row.startsWith('>');
    const [id, en, vi, tag] = (child ? row.slice(1) : row).split('|');
    sections[sections.length - 1].items.push({ id, en, vi, tag, child });
  }
}
