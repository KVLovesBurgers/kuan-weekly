/**
 * 第三次段考公開文案與時程的集中設定。試閱 pack 與 learn 頁仍待定，維持第二次標示。
 */
export const EXAM_CAMPAIGN = {
  pendingContent: false,
  ordinalLabel: "第三次段考",
  packTitle: "第三次段考加強卷",
  packTitleEn: "Third-midterm booster",
  /** 公開總標（國中時段）；高中另見 datesLabelSenior */
  datesLabel: "約 1/15–1/20",
  datesLabelCompact: "約 1/15–1/20",
  datesLabelJunior: "約 1/15–1/20",
  datesLabelSenior: "約 1/18–1/19",
  kicker: "段考前首推｜第三次段考約 1/15–1/20",
  packAim: "對準第三次段考常見單元。",
  packAimEn: "Aligned to commonly tested units of the third midterm.",
  packLeadZh: "國一到高二的偏難加強卷，對準第三次段考常見單元。",
  packLeadEn: "A harder set for the third midterm, grades 7–11, aligned to commonly tested units.",
  packMailtoSubject: "第三次段考加強卷",
  /** 已刪除舊「11/2 前開通…」句，不另造新期限。 */
  startByNote: "",
  startByDeadline: "2026-11-02T00:00:00+08:00",
  diagTitle: "第三次段考，先找出弱點單元",
  diagLead:
    "對應第三次段考常見範圍（約 1/15–1/20）。高一、高二依 108 課綱章節出題，請以學校公告為準。8 到 10 題單選，由簡到難，大約 10 分鐘。交卷馬上看到分數和弱點單元；留下 Email 就能看每題詳解；國一、國二、國三、高三另可領對應範圍的免費一週週練。測完弱的部分，可以用第三次段考加強卷補。",
  diagMetaTitle: "免費段考弱點檢測｜第三次段考數學｜寬數週練",
  diagMetaDesc:
    "吳寬老師出題，對應第三次段考常見範圍（約 1/15–1/20）。高一、高二依 108 課綱章節，請以學校公告為準。國一、國二、國三、高一、高二、高三各一份，8 到 10 題單選，交卷馬上看分數和弱點單元。",
  diagCtaEyebrow: "免費段考弱點檢測｜第三次段考約 1/15–1/20",
  /** 週練試用 PDF 尚未換成第三次範圍，解鎖用語維持原狀。 */
  diagUnlockPackPhrase: "第二次段考範圍",
  trialUnits: {
    g7_frac: "第 2 章 因數倍數與分數運算（第二次段考範圍）",
    g8_sqrt: "第 2 章 平方根與畢氏定理（第二次段考範圍）",
    g9_circle: "圓（第二次段考範圍）",
  } as Record<string, string>,
  /** learn 頁改寫待定，維持原句。 */
  learnOrderOfOpsDesc:
    "−3² 等於 −9，(−3)² 才是 9：次方只管緊貼它的數字。再練 −12÷4×3 由左到右、混合括號與次方的計算，國一第二次段考範圍 5 題附詳解。",
} as const;

export const packMailtoHref = `mailto:jjredick365@gmail.com?subject=${encodeURIComponent(EXAM_CAMPAIGN.packMailtoSubject)}`;
