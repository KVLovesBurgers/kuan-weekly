import { OPEN_LESSONS } from "@/lib/config";

/** 週課目前開放單元。首頁與試看頁共用，避免兩處範圍不一致。 */
export function OpenLessons() {
  return (
    <ul className="lesson-open">
      {OPEN_LESSONS.map((row) => (
        <li key={`${row.grade}-${row.title}`}>
          <span className="lesson-grade">{row.grade}</span>
          <span>{row.title}</span>
        </li>
      ))}
    </ul>
  );
}
