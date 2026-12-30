import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LeftMenu } from './components/LeftMenu';
import { MainContainer } from './components/MainContainer';
import { sections, type TocItem } from './toc';
import './style.scss';

function readProgress(): Record<string, boolean> {
  try { const value: unknown = JSON.parse(localStorage.getItem('p0toc') || '{}'); return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, boolean> : {}; } catch { return {}; }
}

function App() {
  const [saved, setSaved] = useState(readProgress);
  const [selected, setSelected] = useState<TocItem | null>(null);
  const section = sections.find(group => selected !== null && group.items.includes(selected));
  const items = sections.flatMap(group => group.items).filter(item => item.id !== '-');
  const completed = items.filter(item => Boolean(saved[item.id])).length;
  function toggle() {
    if (!selected || selected.id === '-') return;
    const next = { ...saved, [selected.id]: !saved[selected.id] };
    setSaved(next);
    try { localStorage.setItem('p0toc', JSON.stringify(next)); } catch { /* Storage may be unavailable. */ }
  }
  return <div className="app"><Header /><div className="workspace"><LeftMenu selected={selected} onSelect={setSelected} saved={saved} /><MainContainer selected={selected} section={section} checked={!!selected && !!saved[selected.id]} onToggle={toggle} completed={completed} total={items.length} /></div><Footer /></div>;
}
const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element was not found');
createRoot(rootElement).render(<App />);
