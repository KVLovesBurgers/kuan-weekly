/** 2026 第二次段考封存（對應 git tag exam2-2026 / 4ccade8）。內容不再隨公開站改寫。 */
export const ARCHIVE_EXAM2_SLUG = "n4k7xw-e226";
export const ARCHIVE_EXAM2_PATH = `/archive/${ARCHIVE_EXAM2_SLUG}`;

export const EXAM2_2026_PACK = {
  ariaLabel: "第二次段考加強卷",
  kicker: "段考前首推｜第二次段考約 11/25–11/26",
  title: "第二次段考加強卷",
  sub: "國一～高二偏難加強卷，對準第二次段考常見單元。每級兩份 PDF：學生卷可列印作答，詳解家長卷附答案與步驟。電子檔，付款確認後傳送。",
  price: "單級 NT$99",
  priceSet: "全套（國一～高二）NT$399",
  mailtoSubject: "第二次段考加強卷",
};

export const EXAM2_2026_TRIAL_UNITS = [
  { id: "g7_frac", label: "國一", unit: "第 2 章 因數倍數與分數運算（第二次段考範圍）", studentPages: 4, parentPages: 4 },
  { id: "g8_sqrt", label: "國二", unit: "第 2 章 平方根與畢氏定理（第二次段考範圍）", studentPages: 3, parentPages: 4 },
  { id: "g9_circle", label: "國三", unit: "圓（第二次段考範圍）", studentPages: 3, parentPages: 4 },
];

export const EXAM2_2026_DIAG_COPY = {
  title: "第二次段考，先找出弱點單元",
  lead: "國中與高三對應 11/25-26 第二次段考範圍，高一、高二依 108 課綱章節出題；8 到 10 題單選，由簡到難，大約 10 分鐘。交卷馬上看到分數和弱點單元。此為封存頁，作答後直接看詳解，不記入試用、不寄信。",
};

export const packMailtoHrefExam2 = `mailto:jjredick365@gmail.com?subject=${encodeURIComponent(EXAM2_2026_PACK.mailtoSubject)}`;
