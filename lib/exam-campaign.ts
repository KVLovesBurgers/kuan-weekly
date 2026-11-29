/**
 * 目前公開站「第三次段考」行銷標題已上，但加強卷範圍、時程、/diag 題目與試閱單元
 * 內容仍待「數學」bot 交件後替換。請只改這個檔與下方對應資料，不要在各頁再散寫日期或範圍。
 *
 * pendingContent = true：下列 *Pending 欄位仍是 2026 第二次段考原文，尚未換成第三次。
 */
export const EXAM_CAMPAIGN = {
  pendingContent: true,
  /** 公開標題用，例如「第三次段考」 */
  ordinalLabel: "第三次段考",
  packTitle: "第三次段考加強卷",
  packTitleEn: "Third-midterm booster",
  /** 待數學交件：建議「M/D–M/D」，可含約，例如「約 1/12–1/16」 */
  datesLabelPending: "約 11/25–11/26",
  datesLabelCompactPending: "11/25-26",
  kickerPending: "段考前首推｜第二次段考約 11/25–11/26",
  packAimPending: "對準第二次段考常見單元",
  packMailtoSubject: "第三次段考加強卷",
  /** 待數學交件後刪除或改寫；11/2 時限已過，畫面上不會出現。 */
  startByNotePending: "11/2 前開通，第二次段考前可以練滿 3 週",
  startByDeadline: "2026-11-02T00:00:00+08:00",
  diagTitlePending: "第二次段考，先找出弱點單元",
  diagLeadPending:
    "國中與高三對應 11/25-26 第二次段考範圍，高一、高二依 108 課綱章節出題；8 到 10 題單選，由簡到難，大約 10 分鐘。交卷馬上看到分數和弱點單元；留下 Email 就能看每題詳解；國中與高三另可領對應範圍的免費一週週練。",
  diagMetaTitlePending: "免費段考弱點檢測｜第二次段考數學｜寬數週練",
  diagMetaDescPending:
    "吳寬老師出題，國中與高三對應 11/25-26 第二次段考範圍，高一、高二依 108 課綱章節。國一、國二、國三、高一、高二、高三各一份，8 到 10 題單選，交卷馬上看分數和弱點單元。",
  diagCtaEyebrowPending: "免費段考弱點檢測｜第二次段考 11/25-26",
  diagUnlockPackPhrasePending: "第二次段考範圍",
  /** 試閱單元標籤；待數學交件後改 unit 字串（或增刪 pack id）。g9_similar／學測包不是第二次段考範圍，不動。 */
  trialUnitsPending: {
    g7_frac: "第 2 章 因數倍數與分數運算（第二次段考範圍）",
    g8_sqrt: "第 2 章 平方根與畢氏定理（第二次段考範圍）",
    g9_circle: "圓（第二次段考範圍）",
  } as Record<string, string>,
  /** 單一 learn 頁描述裡提到第二次段考範圍；待數學決定是否改寫。 */
  learnOrderOfOpsDescPending:
    "−3² 等於 −9，(−3)² 才是 9：次方只管緊貼它的數字。再練 −12÷4×3 由左到右、混合括號與次方的計算，國一第二次段考範圍 5 題附詳解。",
} as const;

export const packMailtoHref = `mailto:jjredick365@gmail.com?subject=${encodeURIComponent(EXAM_CAMPAIGN.packMailtoSubject)}`;
