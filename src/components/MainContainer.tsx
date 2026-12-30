import type { TocItem, TocSection } from '../toc';
import { lessons } from '../content';
import { LessonContent } from './LessonContent';

type Props = { selected: TocItem | null; section: TocSection | undefined; checked: boolean; onToggle: () => void; completed: number; total: number };
export function MainContainer({ selected, section, checked, onToggle, completed, total }: Props) {
  const percent = total ? Math.round(completed / total * 100) : 0;
  return <main className="main-container"><div className="content-wrap">
    <div className="breadcrumb">P0 FOUNDATION <span>/</span> {section?.en ?? 'TỔNG QUAN'}</div>
    <div className="content-top"><div><div className="eyebrow">LEARNING WORKSPACE</div><h1>{selected ? (selected.id === '-' ? selected.en : `${selected.id}. ${selected.en}`) : 'Hành trình học tập của bạn'}</h1><p className="subtitle">{selected?.vi ?? 'Chọn một chủ đề trong mục lục để bắt đầu theo dõi tiến độ.'}</p></div><div className="content-icon" aria-hidden="true">✦</div></div>
    <div className="progress-card"><div className="progress-label"><div><strong>Tiến độ tổng thể</strong><small>Tiếp tục từng bước một</small></div><strong>{percent}%</strong></div><progress max={total} value={completed} aria-label="Tiến độ tổng thể" /><span>{completed} / {total} mục đã hoàn thành</span></div>
    {selected ? <><section className="detail-card"><div className="detail-kicker">CHỦ ĐỀ ĐANG CHỌN</div><h2>{selected.en}</h2><p>{selected.vi}</p>{selected.tag && <span className="tag">{selected.tag}</span>}{selected.id !== '-' && <label className="completion"><input type="checkbox" checked={checked} onChange={onToggle} /> Đánh dấu đã hoàn thành</label>}</section>{lessons[selected.id] ? <LessonContent lesson={lessons[selected.id]} /> : <p className="content-placeholder">Nội dung chi tiết của mục này sẽ được bổ sung sau.</p>}</> : <section className="detail-card"><div className="detail-kicker">BẮT ĐẦU TỪ ĐÂU?</div><h2>Khám phá mục lục bên trái</h2><p>Mở một chương và chọn chủ đề để xem thông tin, sau đó đánh dấu khi hoàn thành.</p></section>}
  </div></main>;
}
