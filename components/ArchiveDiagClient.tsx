"use client";

import { useEffect, useState, useTransition } from "react";
import { scoreArchiveExam2Diag } from "@/app/archive/n4k7xw-e226/diag/actions";
import { ARCHIVE_EXAM2_PATH, EXAM2_2026_DIAG_COPY } from "@/lib/archive/exam2-2026/copy";
import type { DiagScore, DiagSet } from "@/lib/diag";
import type { DiagSetView } from "@/components/DiagClient";

const Html = ({ html, as: Tag = "span", className }: { html: string; as?: "span" | "p" | "div"; className?: string }) => (
  <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />
);

type Detail = { id: string; chosen: number; answer: number; correct: boolean; explanation: string; stem: string; options: string[] };

export function ArchiveDiagClient({ sets }: { sets: DiagSetView[] }) {
  const [setId, setSetId] = useState<DiagSet | "">("");
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [score, setScore] = useState<DiagScore | null>(null);
  const [details, setDetails] = useState<Detail[] | null>(null);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [setId, idx, score]);

  const set = sets.find((s) => s.id === setId);
  const pick = (id: DiagSet) => {
    setSetId(id);
    setIdx(0);
    setAnswers({});
    setScore(null);
    setDetails(null);
    setError("");
  };

  if (!set) {
    return (
      <section className="quiz-intro">
        <p className="eyebrow">封存頁・2026 第二次段考弱點檢測</p>
        <h1 className="quiz-title">{EXAM2_2026_DIAG_COPY.title}</h1>
        <p className="quiz-lead">{EXAM2_2026_DIAG_COPY.lead}</p>
        <h2 className="diag-h">國中</h2>
        <div className="quiz-pick">
          {sets.filter((s) => s.level === "國中").map((s) => (
            <button key={s.id} type="button" className="btn btn-ink quiz-pick-btn" onClick={() => pick(s.id)}>
              {s.label}・{s.questions.length} 題<span>{s.scope}</span>
            </button>
          ))}
        </div>
        <h2 className="diag-h">高中</h2>
        <p className="quiz-note">高一、高二依 108 課綱章節出題，各校段考範圍不同，請以學校公告為準。</p>
        <div className="quiz-pick">
          {sets.filter((s) => s.level === "高中").map((s) => (
            <button key={s.id} type="button" className="btn btn-ink quiz-pick-btn" onClick={() => pick(s.id)}>
              {s.label}・{s.questions.length} 題<span>{s.scope}</span>
            </button>
          ))}
        </div>
        <p className="quiz-note"><a className="u" href={ARCHIVE_EXAM2_PATH}>回封存首頁</a></p>
      </section>
    );
  }

  const qs = set.questions;
  const answered = qs.filter((q) => answers[q.id]).length;
  const submit = () => {
    setError("");
    if (answered < qs.length && !window.confirm(`還有 ${qs.length - answered} 題沒作答，確定要交卷嗎？`)) return;
    start(async () => {
      const r = await scoreArchiveExam2Diag({ set: set.id, answers });
      if (!r.ok) { setError(r.error); return; }
      setScore(r.score);
      setDetails(r.details);
    });
  };

  if (score && details) {
    return (
      <section className="quiz-result">
        <p className="eyebrow">{set.label}段考弱點檢測・封存結果</p>
        <h1 className="quiz-title">{score.score} / {score.total} 題答對</h1>
        <div className="card quiz-units">
          <h2>各單元對錯</h2>
          <ul>
            {score.units.map((u) => (
              <li key={u.unit} className={u.correct < u.total ? "weak" : ""}>
                <span>{u.unit}</span>
                <span>{u.correct} / {u.total}</span>
              </li>
            ))}
          </ul>
        </div>
        <h2 className="quiz-h2">每題詳解</h2>
        <ol className="quiz-list">
          {qs.map((q, i) => {
            const d = details.find((x) => x.id === q.id)!;
            return (
              <li key={q.id} className={`quiz-q card ${d.correct ? "ok" : "ng"}`}>
                <p className="quiz-meta">第 {i + 1} 題・{q.unit}・{d.correct ? "答對" : "答錯"}</p>
                <Html as="p" className="quiz-stem" html={q.stem} />
                <p className="quiz-ans">
                  你的答案：{d.chosen ? <>({d.chosen}) <Html html={q.options[d.chosen - 1]} /></> : "未作答"}
                  <br />正確答案：({d.answer}) <Html html={q.options[d.answer - 1]} />
                </p>
                <Html as="p" className="quiz-exp" html={d.explanation} />
              </li>
            );
          })}
        </ol>
        <div className="quiz-cta-end">
          <button type="button" className="btn btn-paper" onClick={() => setSetId("")}>做其他年級</button>
          <a className="btn btn-ghost" href={ARCHIVE_EXAM2_PATH}>回封存首頁</a>
        </div>
      </section>
    );
  }

  const q = qs[idx];
  const last = idx === qs.length - 1;
  return (
    <section className="diag-run">
      <div className="quiz-bar">
        <button type="button" className="quiz-back" onClick={() => setSetId("")}>換年級</button>
        <strong>{set.label}段考檢測</strong>
        <span>已答 {answered}/{qs.length}</span>
      </div>
      <div className="diag-progress" aria-hidden><span style={{ width: `${((idx + 1) / qs.length) * 100}%` }} /></div>
      <div className="quiz-q card" key={q.id}>
        <p className="quiz-meta">第 {idx + 1} 題 / 共 {qs.length} 題・{q.unit}</p>
        <Html as="p" className="quiz-stem" html={q.stem} />
        <div className="quiz-opts" role="radiogroup">
          {q.options.map((o, j) => (
            <label key={j} className={`quiz-opt${answers[q.id] === j + 1 ? " on" : ""}`}>
              <input type="radio" name={q.id} checked={answers[q.id] === j + 1} onChange={() => setAnswers((a) => ({ ...a, [q.id]: j + 1 }))} />
              <span className="quiz-num">({j + 1})</span>
              <Html html={o} />
            </label>
          ))}
        </div>
      </div>
      {error && <p className="quiz-error" role="alert">{error}</p>}
      <div className="diag-nav">
        <button type="button" className="btn btn-paper" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>上一題</button>
        {last ? (
          <button type="button" className="btn btn-ink" disabled={pending} onClick={submit}>{pending ? "批改中…" : "交卷看結果"}</button>
        ) : (
          <button type="button" className="btn btn-ink" onClick={() => setIdx(idx + 1)}>{answers[q.id] ? "下一題" : "先跳過"}</button>
        )}
      </div>
    </section>
  );
}
