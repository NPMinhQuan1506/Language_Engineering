import { useState } from 'react';
import { sections, type TocItem } from '../toc';

type Props = { selected: TocItem | null; onSelect: (item: TocItem) => void; saved: Record<string, boolean> };
export function LeftMenu({ selected, onSelect, saved }: Props) {
  const [expanded, setExpanded] = useState<Record<number, boolean>>({ 1: true });
  return <aside className="left-menu"><div className="sidebar-heading"><span>LEARNING PATH</span><h2>Mục lục học tập</h2><p>Chọn một chủ đề để xem chi tiết</p></div>
    <nav aria-label="Mục lục học tập" className="chapter-list">
      {sections.map((section, index) => <div className="chapter" key={section.en}>
        <button type="button" className="chapter-toggle" aria-expanded={!!expanded[index]} aria-controls={`chapter-${index}`} onClick={() => setExpanded(current => ({ ...current, [index]: !current[index] }))}><span>{section.en}<small>{section.vi}</small></span><span className="chapter-chevron" aria-hidden="true">{expanded[index] ? '−' : '+'}</span></button>
        <div id={`chapter-${index}`} className={`chapter-collapse ${expanded[index] ? 'is-open' : ''}`} aria-hidden={!expanded[index]}><div className="chapter-items">{section.items.map((item, i) => <button type="button" tabIndex={expanded[index] ? 0 : -1} key={`${item.id}-${i}`} className={`topic ${item.child ? 'topic-child' : ''}`} aria-current={selected === item ? 'page' : undefined} onClick={() => onSelect(item)}>
          <span className={`topic-dot ${saved[item.id] && item.id !== '-' ? 'done' : ''}`} aria-hidden="true" />
          <span><span className="topic-title">{item.id === '-' ? '' : `${item.id}. `}{item.en}</span><small>{item.vi}</small></span>
        </button>)}</div></div>
      </div>)}
    </nav>
  </aside>;
}
