import { EXAM_CAMPAIGN } from "@/lib/exam-campaign";
export const SITE = {
  name: "寬數週練",
  brand: "寬數",
  teacher: "吳寬老師",
  tagline: "觀念拆細，路才走得穩",
  /** 國中月費（基準價）；依年級的月費請用 monthlyPriceFor(grade)，見 TIER_PRICES。 */
  monthlyPrice: 799,
  /** 國中年繳（基準＝月費×10）；依年級請用 yearlyPriceFor(grade)。 */
  yearlyPrice: 7990,
  currency: "NT$",
  oneOnOneUrl: "https://kuanmath.vercel.app",
  contactEmail: "jjredick365@gmail.com",
  url: "https://math.wukuanlearn.com",
  /** 對外品牌。匯款信件與既有交易仍用 name（寬數週練）。 */
  offering: "寬數週練＋週課",
};

/** 預設分享圖：public/og.png（1280×720 黑板風格）。頁面若覆寫 openGraph／twitter，必須一併帶上這張圖。 */
export const OG_IMAGE = {
  url: "/og.png",
  width: 1280,
  height: 720,
  alt: "週練＋週課｜觀念拆細，路才走得穩",
} as const;

/** 公開導流：IG／臉書粉專私訊關鍵字。 */
export const SOCIAL = {
  handle: "@saber_math",
  instagramUrl: "https://www.instagram.com/saber_math/",
  facebookUrl: "https://www.facebook.com/profile.php?id=61594502669915",
  facebookName: "吳寬數學",
  youtubeChannelUrl: "https://www.youtube.com/channel/UCD_4earF60XJTSRYGCkU4Ug",
  youtubeName: "Saber數學",
  weeklyKeyword: "週練",
  satKeyword: "SAT講義",
} as const;

/** Digital SAT 完整數學講義 v1.0（取代舊五週版，2026-10-18 起只賣完整版）。交貨走私訊＋Drive 個別分享。 */
export const SAT_BOOK = {
  name: "Digital SAT 完整數學講義 v1.0",
  price: 990,
  contents: "21 章觀念練習本＋解答本＋2 套模考與附錄",
} as const;

/** 首頁「看吳寬老師怎麼教」：畫圖一眼懂 Shorts。 */
export const SHORTS = [
  { id: "8PU6JzNelwo", title: "99×101 平方差", note: "畫個圖，心算一秒出來" },
  { id: "iuCR9YthgjA", title: "兩顆骰子和是 7", note: "排成表格，機率一眼看出" },
  { id: "hgR6FqtXrQM", title: "圓周角是圓心角一半", note: "國三段考必考，畫圖就懂" },
  { id: "NTzCS0CHC-U", title: "sin30° = 1/2", note: "正三角形切一半，不用背" },
] as const;

/** 公開試閱檔（示範週：國一 1-1 正負數與數線・學生題本 3 頁＋家長解答 4 頁）。 */
export const SAMPLE = {
  unit: "國一 1-1 正負數與數線",
  studentPdf: "/samples/kuan-weekly-sample-student.pdf",
  parentPdf: "/samples/kuan-weekly-sample-parent.pdf",
  studentPreview: "/samples/student-preview.webp",
  parentPreview: "/samples/parent-preview.webp",
} as const;

/** 試閱依年級分三份：國中（原本的國一 1-1）、高中學測、SAT。 */
export const SAMPLES = {
  jh: {
    label: "國中",
    unit: "國一 1-1 正負數與數線",
    studentPdf: "/samples/kuan-weekly-sample-student.pdf",
    parentPdf: "/samples/kuan-weekly-sample-parent.pdf",
    studentName: "寬數週練試閱-國一1-1-學生題本.pdf",
    parentName: "寬數週練試閱-國一1-1-家長解答.pdf",
    studentPages: 3,
    parentPages: 4,
    parentTitle: "家長解答",
  },
  gsat: {
    label: "高中學測",
    unit: "高三・學測必錯 5 題",
    studentPdf: "/samples/kuan-weekly-sample-gsat-student.pdf",
    parentPdf: "/samples/kuan-weekly-sample-gsat-parent.pdf",
    studentName: "寬數週練試閱-學測必錯5題-學生題本.pdf",
    parentName: "寬數週練試閱-學測必錯5題-家長解答.pdf",
    studentPages: 2,
    parentPages: 2,
    parentTitle: "家長解答",
  },
  sat: {
    label: "SAT Math",
    unit: "Digital SAT Math Ch.1 一元一次方程式",
    studentPdf: "/samples/kuan-weekly-sample-sat-student.pdf",
    parentPdf: "/samples/kuan-weekly-sample-sat-parent.pdf",
    studentName: "寬數試閱-SAT-Ch1-講義.pdf",
    parentName: "寬數試閱-SAT-Ch1-解答本.pdf",
    studentPages: 12,
    parentPages: 4,
    parentTitle: "解答本",
  },
} as const;

/** 年級範例題本（10 題）。實際題本依孩子需求客製。 */
export const GRADE_SAMPLES_NOTE =
  "以下是範例題本（10 題），實際題本依孩子需求客製：填好孩子的年級、進度與弱點，吳寬老師再出專屬題本。";
export const GRADE_SAMPLES = [
  { key: "elem", label: "國小", unit: "分數、四則與單位換算", student: "/samples/sample-elem-student.pdf", parent: "/samples/sample-elem-parent.pdf" },
  { key: "g7", label: "國一", unit: "代數式化簡、一元一次方程式、應用問題", student: "/samples/sample-g7-student.pdf", parent: "/samples/sample-g7-parent.pdf" },
  { key: "g8", label: "國二", unit: "因式分解法、配方法與公式解、統計圖表", student: "/samples/sample-g8-student.pdf", parent: "/samples/sample-g8-parent.pdf" },
  { key: "g9", label: "國三", unit: "證明與推理、外心內心與重心", student: "/samples/sample-g9-student.pdf", parent: "/samples/sample-g9-parent.pdf" },
  { key: "g10", label: "高一", unit: "多項式函數、多項式不等式", student: "/samples/sample-g10-student.pdf", parent: "/samples/sample-g10-parent.pdf" },
  { key: "g11", label: "高二", unit: "平面向量", student: "/samples/sample-g11-student.pdf", parent: "/samples/sample-g11-parent.pdf" },
  { key: "g12", label: "高三", unit: "學測綜合範例", student: "/samples/sample-g12-student.pdf", parent: "/samples/sample-g12-parent.pdf" },
  { key: "sat5", label: "SAT Math", unit: "綜合範例（含 Module 2 hard）", student: "/samples/sample-sat5-student.pdf", parent: "/samples/sample-sat5-parent.pdf" },
  { key: "amc8", label: "AMC 8", unit: "計數、數感與基礎幾何", student: "/samples/sample-amc8-student.pdf", parent: "/samples/sample-amc8-parent.pdf" },
  { key: "amc10", label: "AMC 10", unit: "數論、計數、機率與幾何", student: "/samples/sample-amc10-student.pdf", parent: "/samples/sample-amc10-parent.pdf" },
  { key: "amc12", label: "AMC 12", unit: "代數、三角、複數與計數", student: "/samples/sample-amc12-student.pdf", parent: "/samples/sample-amc12-parent.pdf" },
] as const;

/** 目前主收款：私人匯款。綠界信用卡／ATM 審過後再開線上刷卡。 */
export const BANK_TRANSFER = {
  bankName: "兆豐國際商業銀行",
  bankCode: "017",
  accountName: "吳昱寬",
  accountNumber: "02613264584",
  proofEmail: SITE.contactEmail,
} as const;

export function ecpayPaymentsEnabled() {
  return process.env.ECPAY_PAYMENTS_ENABLED === "1";
}

/** 剩餘名額少於此數才公開顯示「尚餘 N 名」，否則只寫「限 N 名」。 */
export const SHOW_REMAINING_BELOW = 15;

/** 全站統一的即時名額文字：剩 X 名，或已滿，加入候補。 */
export function seatLabel(remaining: number) {
  const cap = seatCap();
  if (remaining <= 0) return { text: `限 ${cap} 名 · 已滿，加入候補`, short: "已滿，加入候補", full: true, remaining: null as number | null };
  if (remaining < SHOW_REMAINING_BELOW) return { text: `限 ${cap} 名 · 剩 ${remaining} 名`, short: `剩 ${remaining} 名`, full: false, remaining: null as number | null };
  return { text: `限 ${cap} 名`, short: `限 ${cap} 名`, full: false, remaining: null as number | null };
}

/** 116 學年度學測：116 年 1 月 22 日至 24 日（大考中心 116 學年度簡章）。 */
export const GSAT_DATE = "2027-01-22T00:00:00+08:00";

export function gsatDaysLeft(now = new Date()) {
  const ms = new Date(GSAT_DATE).getTime() - now.getTime();
  return Math.max(0, Math.ceil(ms / 86400000));
}

/** 116 年國中教育會考首日：2027 年 5 月 15 日（考期 5 月 15 日至 16 日）。 */
export const CAP_DATE = "2027-05-15T00:00:00+08:00";

/** 會考兩日結束後的台北時間零時。僅供首頁狀態文案，不影響天數計算。 */
const CAP_ENDED_AT = "2027-05-17T00:00:00+08:00";

export function capDaysLeft(now = new Date()) {
  const ms = new Date(CAP_DATE).getTime() - now.getTime();
  return Math.max(0, Math.ceil(ms / 86400000));
}

/** 天數為 0 時的首頁文案。考期內為已開始，5 月 17 日零時起為已結束。 */
export function capCountdownNote(now = new Date()) {
  if (capDaysLeft(now) > 0) return null;
  if (now.getTime() >= new Date(CAP_ENDED_AT).getTime()) return "116 會考已結束";
  return "116 會考已開始";
}

export const money = (n: number) => n.toLocaleString("en-US");

/**
 * 週練訂閱收費（2026-10-26 月費；2026-10-28 年繳＝月費×10；2026-11-22 起不再有第一週 NT$199，一個月起）：依年級每月：國小 699／國中 799／高中 999／SAT 1,099／AMC 1,099。
 * 年繳＝該年級月費 × 10（約等於 10 個月價、省 2 個月）：小學 6,990／國中 7,990／高中 9,990／SAT・AMC 10,990。各年級皆可年繳。
 */
export type PriceTier = "elementary" | "junior" | "senior" | "sat" | "amc";
// NOTE 2026-10-26：分級月費（結帳金額以此為準）。年繳＝monthly×10（2026-10-28）。
export const TIER_PRICES: Record<PriceTier, { label: string; grades: string; monthly: number }> = {
  elementary: { label: "國小", grades: "小一到小六", monthly: 699 },
  junior: { label: "國中", grades: "國一、國二、國三", monthly: 799 },
  senior: { label: "高中", grades: "高一、高二、高三", monthly: 999 },
  sat: { label: "SAT", grades: "SAT Math", monthly: 1099 },
  amc: { label: "AMC", grades: "AMC 8／10／12", monthly: 1099 },
};
export const YEARLY_MONTHS = 10;
export function yearlyFromMonthly(monthly: number) {
  return monthly * YEARLY_MONTHS;
}

/** 週練＋週課合購（國一～國三）。年繳＝月費×10，省 2 個月。 */
export const COMBO = {
  name: "週練＋週課合購",
  gradesLabel: "國一～國三",
  monthly: 1399,
} as const;

/** 單堂週課。不是訂閱；合購與單訂週練見 COMBO、TIER_PRICES。 */
export const LESSON_PRICE = {
  single: 299,
  chapter: 899,
  chapterLabel: "國一第三章整章（含總複習）",
} as const;

export const OPEN_LESSONS = [
  { grade: "國一", title: "第三章：3-1、3-2、3-3、總複習" },
  { grade: "國二", title: "4-1 因式分解法解一元二次方程式" },
  { grade: "國二", title: "4-2 配方法與公式解" },
  { grade: "國三", title: "3-1 推理證明" },
  { grade: "國三", title: "3-2 外心與內心" },
] as const;

export const CHECKOUT_PLANS = ["monthly", "yearly", "combo_monthly", "combo_yearly"] as const;
export type CheckoutPlan = (typeof CHECKOUT_PLANS)[number];

export function parseCheckoutPlan(raw: string): CheckoutPlan {
  return (CHECKOUT_PLANS as readonly string[]).includes(raw) ? (raw as CheckoutPlan) : "monthly";
}
export function isComboPlan(plan: string) {
  return plan === "combo_monthly" || plan === "combo_yearly";
}
export function isYearlyPlan(plan: string) {
  return plan === "yearly" || plan === "combo_yearly";
}
export function isJuniorGrade(grade: string) {
  return grade === "國一" || grade === "國二" || grade === "國三";
}
/**
 * 訂閱開放設定（2026-10-24）：只要改這裡就能切換某一級開不開放。
 * 2026-10-24 使用者決定：全部年級開放訂閱；小學、高中、SAT 依家長填的需求由老師製作客製題本。
 */
export const SUBSCRIBE_OPEN: Record<PriceTier, boolean> = {
  elementary: true,
  junior: true,
  senior: true,
  sat: true,
  amc: true,
};
const TIERS = Object.keys(TIER_PRICES) as PriceTier[];
export const OPEN_TIERS = TIERS.filter((k) => SUBSCRIBE_OPEN[k]);
export const CLOSED_TIERS = TIERS.filter((k) => !SUBSCRIBE_OPEN[k]);

/** 年級 → 價格級距；不認得的年級回傳 null（一律視為未開放，後端會擋）。 */
export function priceTier(grade: string): PriceTier | null {
  if (grade === "SAT" || grade === "SAT Math") return "sat";
  if (grade === "AMC 8" || grade === "AMC 10" || grade === "AMC 12") return "amc";
  if (/^小[一二三四五六]$/.test(grade)) return "elementary";
  if (grade === "國一" || grade === "國二" || grade === "國三") return "junior";
  if (grade === "高一" || grade === "高二" || grade === "高三") return "senior";
  return null;
}
/** 只在 isSubscribeOpen(grade) 為真之後呼叫；不認得的年級回傳 null。 */
export function monthlyPriceFor(grade: string): number | null {
  const t = priceTier(grade);
  return t ? TIER_PRICES[t].monthly : null;
}
/** 年繳：所有已開放且認得年級的級距皆可（金額＝月費×10）。 */
export function yearlyAllowed(grade: string) {
  return isSubscribeOpen(grade) && monthlyPriceFor(grade) != null;
}
export function yearlyPriceFor(grade: string): number | null {
  const m = monthlyPriceFor(grade);
  return m == null ? null : yearlyFromMonthly(m);
}
export const COMBO_GRADE_MSG = "週練＋週課合購只適用國一、國二、國三。其他年級請單訂週練。";
/** 結帳金額。合購只接受國一～國三；單訂週練沿用各級月費。 */
export function checkoutAmount(grade: string, plan: CheckoutPlan): number | null {
  if (isComboPlan(plan)) {
    if (!isJuniorGrade(grade)) return null;
    return plan === "combo_yearly" ? yearlyFromMonthly(COMBO.monthly) : COMBO.monthly;
  }
  if (plan === "yearly") return yearlyAllowed(grade) ? yearlyPriceFor(grade) : null;
  return monthlyPriceFor(grade);
}
export function checkoutPlanLabel(plan: string) {
  if (plan === "combo_yearly") return "週練＋週課合購・年繳";
  if (plan === "combo_monthly") return "週練＋週課合購・月繳";
  if (plan === "yearly") return "單訂週練・年繳";
  return "單訂週練・月繳";
}
export function isSubscribeOpen(grade: string) {
  const t = priceTier(grade);
  return t !== null && SUBSCRIBE_OPEN[t];
}
export const NO_YEARLY_MSG = "請選擇開放訂閱的年級後再選年繳。";
const fmt = (n: number) => `${SITE.currency}${money(n)}`;
/** 最低月費（只算開放的級距，首頁「起」價） */
export const MIN_MONTHLY = Math.min(...OPEN_TIERS.map((k) => TIER_PRICES[k].monthly));
/** 開放級距：「小學 NT$699／國中 NT$799／…」 */
export const PRICE_TIERS_LINE = OPEN_TIERS.map((k) => `${TIER_PRICES[k].label} ${fmt(TIER_PRICES[k].monthly)}`).join("／");
/** 「高中、SAT」 */
export const CLOSED_TIERS_LABEL = CLOSED_TIERS.map((k) => TIER_PRICES[k].label).join("、");
/** 不認得的年級（後端用） */
export const UNKNOWN_GRADE_MSG = "請從選單選擇孩子的年級。";
const yearlySaveFor = (monthly: number) => monthly * 12 - yearlyFromMonthly(monthly);
/** 下拉選單用：只列開放的年級。 */
export const PLAN_MONTHLY_LABEL = `單訂週練・月繳 ${OPEN_TIERS.map((k) => `${TIER_PRICES[k].label} ${money(TIER_PRICES[k].monthly)}`).join("／")} /月`;
export const PLAN_YEARLY_LABEL = `單訂週練・年繳 ${OPEN_TIERS.map((k) => `${TIER_PRICES[k].label} ${money(yearlyFromMonthly(TIER_PRICES[k].monthly))}`).join("／")} /年（＝月費×10）`;
export const PLAN_COMBO_MONTHLY_LABEL = `週練＋週課合購 ${money(COMBO.monthly)} /月（${COMBO.gradesLabel}）`;
export const PLAN_COMBO_YEARLY_LABEL = `週練＋週課合購 ${money(yearlyFromMonthly(COMBO.monthly))} /年（${COMBO.gradesLabel}，＝月費×10）`;
/** 起算日說明（頁面、FAQ、匯款頁共用） */
const p = (k: PriceTier) => money(TIER_PRICES[k].monthly);
const py = (k: PriceTier) => money(yearlyFromMonthly(TIER_PRICES[k].monthly));
/** 對外一句：依年級每月：國小 699／國中 799／高中 999／SAT 1,099／AMC 1,099，一個月起 */
export const TIERED_MONTHLY_TEXT = `國小 ${p("elementary")}／國中 ${p("junior")}／高中 ${p("senior")}／SAT ${p("sat")}／AMC ${p("amc")}`;
export const TIERED_YEARLY_TEXT = `國小 ${py("elementary")}／國中 ${py("junior")}／高中 ${py("senior")}／SAT ${py("sat")}／AMC ${py("amc")}`;
export const START_NOTE = `依年級每月：${TIERED_MONTHLY_TEXT}，一個月起。`;
export const FREE_WEEK_RULE = `依年級每月：${TIERED_MONTHLY_TEXT}，一個月起`;
/** 2026-10-26：分級；2026-11-22 起一個月起、不再有第一週 199。 */
export const PRICE_RULE = `${FREE_WEEK_RULE}（每位孩子；四週題本＋家長解答）`;
export const YEARLY_NOTE = `年繳依年級：${TIERED_YEARLY_TEXT}（＝該年級月費×10）`;
/** 匯款處用句（使用者 2026-10-24 核准原文） */
export const PAY_NOTE = `依年級每月：${TIERED_MONTHLY_TEXT}，一個月起。請在開始前匯款。`;
/** 小學、高中、SAT、AMC 必填「孩子的需求」；國中選填。 */
export function needsRequired(grade: string) {
  const t = priceTier(grade);
  return t !== null && t !== "junior";
}
export const NEEDS_LABEL = "孩子的需求";
export const NEEDS_HINT = "例如：學校進度、弱點單元、目標考試";
export const NEEDS_MAX = 1000;
export const NEEDS_REQUIRED_MSG = "小學、高中、SAT、AMC 請填「孩子的需求」（例如學校進度、弱點、目標考試），老師會依此製作客製題本。";

export function seatCap() {
  const n = Number(process.env.SEAT_CAP ?? "20");
  return Number.isFinite(n) && n > 0 ? n : 20;
}

export function appUrl() {
  return (process.env.APP_URL ?? "http://localhost:3000").replace(/\/$/, "");
}

export function adminEmail() {
  return (process.env.ADMIN_EMAIL ?? "admin@kuan.tw").trim().toLowerCase();
}

export function adminPassword() {
  return process.env.ADMIN_PASSWORD ?? "";
}

export const DEMO_PARENT_EMAIL = "parent@demo.kuan.tw";

/** 年級清單集中於此，改完重整頁面即可。 */
export const GRADE_OPTIONS = [
  "小一",
  "小二",
  "小三",
  "小四",
  "小五",
  "小六",
  "國一",
  "國二",
  "國三",
  "高一",
  "高二",
  "高三",
  "SAT Math",
  "AMC 8",
  "AMC 10",
  "AMC 12",
] as const;

/** 週練難度回饋：僅三選一，不含資優／競賽。 */
export const DIFFICULTY_OPTIONS = [
  ["too_easy", "偏易"],
  ["ok", "剛好"],
  ["too_hard", "偏難"],
] as const;

export const COMPLETION_OPTIONS = [
  ["none", "還沒寫"],
  ["some", "寫了一部分"],
  ["all", "全部寫完"],
] as const;

/** 開通時間提示：只在 2026-11-02（台北）以前顯示，過了自動消失，不延期。 */
export const START_BY_DEADLINE = "2026-11-02T00:00:00+08:00";
export const START_BY_NOTE = EXAM_CAMPAIGN.startByNote;
export function startByNote(now = new Date()) {
  return now.getTime() < new Date(START_BY_DEADLINE).getTime() ? START_BY_NOTE : "";
}
