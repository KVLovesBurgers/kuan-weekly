import { SAMPLE, SAMPLES, SOCIAL, GRADE_SAMPLES, GRADE_SAMPLES_NOTE } from "@/lib/config";
import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SocialDm } from "@/components/SocialDm";
import { SampleImg } from "@/components/SampleImg";
import { cookies } from "next/headers";
import { getParent } from "@/lib/auth";
import { submitCustomWeekRequest, submitSampleLead } from "@/app/actions/lead";
import {
  cleanSrc,
  cleanTrack,
  cleanUtm,
  LEAD_COOKIE,
  LEAD_GRADES,
  LEAD_GRADE_COOKIE,
  GRADE_SAMPLE_KEY,
  LEAD_ROLES,
  LEAD_TRACK_COOKIE,
  CUSTOM_WEEK_EDITIONS,
  type SampleTrack,
} from "@/lib/leads";

export const metadata: Metadata = {
  title: "免費題本試閱｜寬數週練・國中數學每週練習",
  description: "留下信箱，依孩子年級免費下載寬數週練試閱：國中段考、高中學測必錯題、SAT Math、AMC 8／10／12。吳寬老師出題，家長解答含步驟拆解。",
  alternates: { canonical: "/sample" },
  openGraph: {
    title: "免費題本試閱｜寬數週練",
    description: "留下信箱，免費下載一週學生題本＋家長解答，看看寬數週練長什麼樣子。",
    url: "/sample",
    siteName: "寬數週練",
    locale: "zh_TW",
    type: "website",
    images: [{ url: "/og.png", width: 1280, height: 720, alt: "寬數週練｜免費題本試閱" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "免費題本試閱｜寬數週練",
    description: "留下信箱，免費下載一週學生題本＋家長解答，看看寬數週練長什麼樣子。",
    images: ["/og.png"],
  },
};

export const dynamic = "force-dynamic";

export default async function SamplePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  const src = cleanSrc(one(sp.src));
  const utm = {
    utm_source: cleanUtm(one(sp.utm_source)),
    utm_medium: cleanUtm(one(sp.utm_medium)),
    utm_campaign: cleanUtm(one(sp.utm_campaign)),
  };
  const ft = cleanSrc(one(sp.ft));
  const error = one(sp.error).slice(0, 80);
  const parent = await getParent();
  const jar = await cookies();
  const unlocked = jar.get(LEAD_COOKIE)?.value === "1" || Boolean(parent);
  const justUnlocked = unlocked && one(sp.ok) === "1";
  const track: SampleTrack = cleanTrack(one(sp.track)) || cleanTrack(jar.get(LEAD_TRACK_COOKIE)?.value) || "jh";
  const pack = SAMPLES[track];
  const leadGrade = jar.get(LEAD_GRADE_COOKIE)?.value ?? "";
  const mine = GRADE_SAMPLES.find((g) => g.key === GRADE_SAMPLE_KEY[leadGrade]);
  const customOk = one(sp.custom) === "1";
  const customError = one(sp.custom_error).slice(0, 80);
  const customGradeDefault = track === "sat" ? "SAT" : track === "gsat" ? "高三" : "國一";
  return (
    <>
      <Header parentEmail={parent?.email} />
      <main id="main" className="section">
        <div className="wrap" style={{ maxWidth: 880 }}>
          <p className="kicker">題本試閱 · 免費下載</p>
          <h1 className="display" style={{ fontSize: "clamp(32px, 5vw, 44px)", margin: "8px 0 12px" }}>
            領題本試閱
          </h1>
          <p className="muted" style={{ maxWidth: 620 }}>
            依孩子年級給你對應的一份：<strong>國中</strong>是真實的一週（{SAMPLE.unit}，學生題本 3 頁＋家長解答 4 頁）；<strong>高中</strong>是學測必錯 5 題（對數、向量、條件機率、數列、餘弦定理），附步驟與常見錯誤；<strong>SAT</strong> 是 Digital SAT Math 講義第 1 章與解答本；<strong>AMC 8／10／12</strong> 各有一份範例題本＋解答。A4 可以直接列印給孩子寫。
          </p>

          <p style={{ fontSize: 14, margin: "0 0 12px" }}>
            想先找弱點？<Link href="/diag?src=sample" className="u">做段考檢測</Link>
          </p>
          <nav className="cta-row sample-jumps" aria-label="依階段看範例題本" style={{ marginTop: 16 }}>
            {[
              ["#grade-g7", "國中（國一～國三）", true],
              ["#grade-elem", "小學", false],
              ["#grade-g10", "高中（高一～高三）", false],
              ["#grade-sat", "SAT", false],
              ["#grade-amc8", "AMC 8／10／12", false],
            ].map(([href, label, primary]) => (
              <a key={href as string} href={href as string} className={primary ? "btn btn-steel" : "btn btn-ink"}>
                {label as string}
              </a>
            ))}
          </nav>
          <p className="muted" style={{ fontSize: 14, margin: "8px 0 0" }}>
            點階段直接跳到下方的<Link href="#grades" className="u">各年級範例題本</Link>（10 題，留信箱後下載；實際題本依孩子需求客製）。
          </p>
          <p className="muted" style={{ fontSize: 14, margin: "8px 0 0" }}>
            7 天試用試閱：
            {(["jh", "gsat", "sat"] as SampleTrack[]).map((k) => (
              <Link
                key={k}
                href={`/sample?track=${k}${src ? `&src=${encodeURIComponent(src)}` : ""}#get`}
                className="u"
                aria-current={k === track ? "page" : undefined}
                style={{ marginLeft: 8, fontWeight: k === track ? 700 : 400 }}
              >
                {k === "jh" ? "國中" : k === "gsat" ? "學測" : "SAT"}
              </Link>
            ))}
            <span style={{ marginLeft: 8 }}>（目前：<strong>{pack.label}・{pack.unit}</strong>）</span>
          </p>

          <div id="get" style={{ scrollMarginTop: 80 }}>
            {unlocked ? (
              <>
                {justUnlocked ? (
                  <p className="banner ok" role="status" style={{ marginTop: 20 }}>
                    已收到，題本試閱可以下載了。
                  </p>
                ) : null}
                {mine ? (
                  <div className="card" style={{ marginTop: 16 }}>
                    <p className="kicker" style={{ marginTop: 0 }}>你選的年級：{leadGrade}</p>
                    <h3 style={{ margin: "4px 0" }}>{mine.label}範例題本（10 題）・{mine.unit}</h3>
                    <div className="cta-row" style={{ marginTop: 12 }}>
                      <a className="btn btn-ink" href={mine.student} download={`寬數週練範例題本-${mine.label}-學生題本.pdf`}>
                        下載學生題本
                      </a>
                      <a className="btn btn-paper" href={mine.parent} download={`寬數週練範例題本-${mine.label}-家長解答.pdf`}>
                        下載家長解答
                      </a>
                    </div>
                    <p className="muted" style={{ margin: "8px 0 0", fontSize: 14 }}>其他年級在下方<Link href="#grades" className="u">各年級範例題本</Link>；以下另附 7 天試用試閱。</p>
                  </div>
                ) : null}
                <p className="muted" style={{ marginTop: 16 }}>
                  目前顯示：<strong>{pack.label}試閱・{pack.unit}</strong>。也可以看
                  {(Object.keys(SAMPLES) as SampleTrack[])
                    .filter((k) => k !== track)
                    .map((k, i) => (
                      <span key={k}>
                        {i ? "、" : ""}
                        <Link href={`/sample?track=${k}#get`} className="u">
                          {SAMPLES[k].label}
                        </Link>
                      </span>
                    ))}
                  。
                </p>
                <div className="sample-downloads">
                  <a className="dl-card" href={pack.studentPdf} download={pack.studentName}>
                    <span className="kicker">PDF · {pack.studentPages} 頁</span>
                    <strong className="display">下載學生題本</strong>
                    <span className="muted">給孩子作答，不含答案</span>
                  </a>
                  <a className="dl-card" href={pack.parentPdf} download={pack.parentName}>
                    <span className="kicker">PDF · {pack.parentPages} 頁</span>
                    <strong className="display">下載{pack.parentTitle}</strong>
                    <span className="muted">孩子寫完再打開對答</span>
                  </a>
                </div>
              </>
            ) : (
              <form action={submitSampleLead} className="form card lead-form" style={{ marginTop: 24 }}>
                <h2 className="display" style={{ fontSize: 22, margin: 0 }}>
                  留下信箱，馬上解鎖下載（學生題本＋家長解答 PDF）
                </h2>
                {error ? (
                  <p className="banner warn" role="alert" style={{ margin: 0 }}>
                    {error}
                  </p>
                ) : null}
                <input type="hidden" name="src" value={src} />
                {ft ? <input type="hidden" name="ft" value={ft} /> : null}
                <input type="hidden" name="track" value={track} />
                {Object.entries(utm).map(([k, v]) => (v ? <input key={k} type="hidden" name={k} value={v} /> : null))}
                <label htmlFor="lead_email">電子信箱（必填）</label>
                <input
                  id="lead_email"
                  name="email"
                  type="email"
                  required
                  maxLength={200}
                  autoComplete="email"
                  inputMode="email"
                  placeholder="you@example.com"
                />
                <fieldset className="lead-role">
                  <legend>我是</legend>
                  {LEAD_ROLES.map((r, i) => (
                    <label key={r} className="lead-radio">
                      <input type="radio" name="role" value={r} defaultChecked={i === 0} /> {r}
                    </label>
                  ))}
                </fieldset>
                <label htmlFor="lead_grade">孩子年級（選填，會給對應的試閱）</label>
                <select id="lead_grade" name="grade" defaultValue={track === "gsat" ? "高三" : track === "sat" ? "SAT" : ""}>
                  <option value="">不填</option>
                  {LEAD_GRADES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
                <button className="btn btn-ink" type="submit">
                  取得題本試閱
                </button>
                <p className="muted" style={{ margin: 0, fontSize: 13 }}>
                  信箱只用來寄送寬數週練的試閱與更新，不會提供給第三方；想刪除隨時來信告知。詳見
                  <Link href="/privacy" className="u">
                    隱私權政策
                  </Link>
                  。
                </p>
              </form>
            )}
          </div>

          <section id="grades" aria-labelledby="grades-title" style={{ marginTop: 36, scrollMarginTop: 80 }}>
            <p className="kicker">範例題本</p>
            <h2 id="grades-title" className="display">
              各年級範例題本（10 題）
            </h2>
            <p className="muted">{GRADE_SAMPLES_NOTE}</p>
            <div className="grid-2" style={{ marginTop: 16 }}>
              {GRADE_SAMPLES.map((g) => (
                <article key={g.key} id={`grade-${g.key === "sat5" ? "sat" : g.key}`} className="card" style={{ scrollMarginTop: 80 }}>
                  <h3 style={{ marginTop: 0 }}>{g.label}</h3>
                  <p className="muted" style={{ margin: "0 0 4px" }}>
                    {g.unit}
                  </p>
                  <p className="muted" style={{ margin: 0, fontSize: 14 }}>
                    範例題本，實際題本依孩子需求客製。
                  </p>
                  {unlocked ? (
                    <div className="cta-row" style={{ marginTop: 12 }}>
                      <a className="btn btn-ink" href={g.student} download={`寬數週練範例題本-${g.label}-學生題本.pdf`}>
                        下載學生題本
                      </a>
                      <a className="btn btn-paper" href={g.parent} download={`寬數週練範例題本-${g.label}-家長解答.pdf`}>
                        下載家長解答
                      </a>
                    </div>
                  ) : (
                    <div className="cta-row" style={{ marginTop: 12 }}>
                      <a className="btn btn-ink" href="#get">
                        先留信箱再下載
                      </a>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          <div className="sample-grid" style={{ marginTop: 36 }}>
            <figure className="sample-card">
              <div className="sample-frame">
                <SampleImg pack={track === "gsat" ? "gsat" : "jh"} kind="student" alt={track === "gsat" ? "學測試閱學生題本第一頁" : "學生題本第一頁：本週觀念、數線圖與基礎題"} sizes="(max-width: 860px) calc(100vw - 64px), 400px" eager />
              </div>
              <figcaption>
                <strong>學生題本・第 1 頁</strong>
                <span className="muted">本週觀念＋數線圖 → 基礎・常考・進階 15 題</span>
              </figcaption>
            </figure>
            <figure className="sample-card">
              <div className="sample-frame sample-frame--tilt">
                <SampleImg pack={track === "gsat" ? "gsat" : "jh"} kind="parent" alt={track === "gsat" ? "學測試閱家長解答第一頁" : "家長解答第一頁：答案速查與每題步驟說明"} sizes="(max-width: 860px) calc(100vw - 64px), 400px" />
              </div>
              <figcaption>
                <strong>家長解答・第 1 頁</strong>
                <span className="muted">答案速查＋每題步驟與常見錯誤</span>
              </figcaption>
            </figure>
          </div>

          <section id="custom-week" className="card next-step" style={{ marginTop: 36, scrollMarginTop: 80 }} aria-labelledby="custom-week-title">
            <div style={{ width: "100%" }}>
              <p className="kicker">看完試閱之後</p>
              <h2 id="custom-week-title" className="display" style={{ fontSize: 24, margin: "4px 0 8px" }}>
                免費拿一份客製一週題本
              </h2>
              <p className="muted" style={{ margin: "0 0 12px", fontSize: 14 }}>
                留下孩子年級、學校版本、段考範圍和家長 Email。老師會依這些資料做一份免費客製一週題本，用 Email 回覆。不收款。
              </p>
              {customOk ? (
                <p className="banner ok" role="status" style={{ margin: "0 0 16px" }}>
                  已收到，老師會用 Email 回覆。
                </p>
              ) : null}
              {customError ? (
                <p className="banner warn" role="alert" style={{ margin: "0 0 16px" }}>
                  {customError}
                </p>
              ) : null}
              <form action={submitCustomWeekRequest} className="form">
                <input type="hidden" name="src" value={src} />
                {ft ? <input type="hidden" name="ft" value={ft} /> : null}
                {Object.entries(utm).map(([k, v]) => (v ? <input key={k} type="hidden" name={k} value={v} /> : null))}
                <label htmlFor="cw_email">家長 Email（必填）</label>
                <input
                  id="cw_email"
                  name="email"
                  type="email"
                  required
                  maxLength={200}
                  autoComplete="email"
                  inputMode="email"
                  placeholder="parent@example.com"
                />
                <label htmlFor="cw_grade">孩子年級（必填）</label>
                <select id="cw_grade" name="grade" required defaultValue={customGradeDefault}>
                  {LEAD_GRADES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
                <label htmlFor="cw_edition">學校版本（必填）</label>
                <select id="cw_edition" name="edition" required defaultValue="">
                  <option value="" disabled>
                    請選擇
                  </option>
                  {CUSTOM_WEEK_EDITIONS.map((e) => (
                    <option key={e} value={e}>
                      {e}
                    </option>
                  ))}
                </select>
                <label htmlFor="cw_range">段考範圍（必填）</label>
                <input
                  id="cw_range"
                  name="exam_range"
                  required
                  maxLength={200}
                  placeholder="例如：翰林版 2-2 到 3-2，或學校公告的範圍"
                />
                <label htmlFor="cw_name">孩子稱呼（選填）</label>
                <input id="cw_name" name="child_name" maxLength={40} autoComplete="off" placeholder="例如：安安" />
                <button className="btn btn-ink" type="submit">
                  申請免費客製一週題本
                </button>
                <p className="muted" style={{ margin: 0, fontSize: 13 }}>
                  信箱只用來寄送客製一週題本與回覆，不會提供給第三方；想刪除隨時來信告知。詳見
                  <Link href="/privacy" className="u">
                    隱私權政策
                  </Link>
                  。想先看月費與匯款方式，請到
                  <Link href="/#pricing" className="u">
                    方案
                  </Link>
                  。
                </p>
              </form>
            </div>
          </section>

          <div className="card" style={{ marginTop: 20 }}>
            <h2 className="display" style={{ fontSize: 22, margin: "0 0 8px" }}>
              想先問問題，或領更多試閱？
            </h2>
            <p className="muted" style={{ margin: "0 0 16px" }}>
              到 IG {SOCIAL.handle} 或臉書粉專「{SOCIAL.facebookName}」私訊「{SOCIAL.weeklyKeyword}」，領題本試閱；可以順便附上孩子年級與目前學校進度。
            </p>
            <SocialDm />
          </div>

          <p style={{ marginTop: 20 }}>
            <Link href="/#videos" className="u muted">
              先看吳寬老師怎麼教（YouTube 短影片）
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
