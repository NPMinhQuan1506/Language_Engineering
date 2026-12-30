import type { Lesson } from '../content';

export function LessonContent({ lesson }: { lesson: Lesson }) {
  return <div className="lesson-content">
    <section className="lesson-block"><span>01 / KHÁI NIỆM</span><h2>Điều cần nắm</h2><p>{lesson.overview}</p></section>
    <section className="lesson-block lesson-example"><span>02 / VÍ DỤ</span><h2>Trong thực tế</h2><p>{lesson.example}</p></section>
    <section className="lesson-block lesson-practice"><span>03 / THỰC HÀNH</span><h2>Thử áp dụng</h2><p>{lesson.practice}</p></section>
  </div>;
}
