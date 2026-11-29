/**
 * 第三次段考公開文案與時程的集中設定。試閱 pack、/sample 國一～高二範例本、learn 一次方程式頁已接上第二批。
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
  diagUnlockPackPhrase: "第三次段考範圍",
  trialUnits: {
    g7_frac: "國一 3-1～3-3 一元一次方程式（第三次段考範圍）",
    g8_sqrt: "國二 4-1～5-1 一元二次方程式與統計圖表（第三次段考範圍）",
    g9_circle: "國三 3-1～3-2 證明與推理、外心內心與重心（第三次段考範圍）",
  } as Record<string, string>,
  /** 舊運算順序頁改為不提第幾次段考的中性句；新句在 learnLinearEquationsDesc。 */
  learnOrderOfOpsDesc:
    "−3² 等於 −9，(−3)² 才是 9：次方只管緊貼它的數字。再練 −12÷4×3 由左到右、混合括號與次方的計算，國一程度 5 題附詳解。",
  learnLinearEquationsDesc:
    "去括號時，減號後面的每一項都要變號：4(x+3)−2(3x−1) 先算成 4x+12−6x+2，合併得 −2x+14。再練習解一元一次方程式，以及用一個未知數列式的應用問題。國一第三次段考範圍（3-1～3-3）5 題附詳解。",
} as const;

export const packMailtoHref = `mailto:jjredick365@gmail.com?subject=${encodeURIComponent(EXAM_CAMPAIGN.packMailtoSubject)}`;
