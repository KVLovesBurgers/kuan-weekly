/**
 * 免費練習題清單（顯示在 /units，依 unit 分組；舊網址 /practice 會轉到 /units）。新增一支影片＝在陣列最上面加一行，記得填 unit。
 * publishAt：影片公開時間（台北時間）；在這之前頁面不會顯示該筆。
 * driveId：Google Drive 檔案 ID（必須設成「知道連結的任何人都能檢視」）。
 */
export type PracticeSheet = {
  series: string;
  title: string;
  topic: string;
  level: "國中" | "高中" | "SAT";
  driveId: string;
  /** 有填就直接開這個網址（站內 PDF），不走 Drive。 */
  url?: string;
  /** 所屬單元（lib/unit-packs.ts 的 slug）；/units 依此分組。沒填的歸到「其他」。 */
  unit?: string;
  publishAt: string;
};

export const PRACTICE_SHEETS: PracticeSheet[] = [
  { series: "學測一眼懂", title: "log₂x＋logₓ2＝5/2，只找到 x＝4？設 t＝log₂x 解二次，還有 √2", topic: "對數方程：定義域 x>0 且 x≠1、logₓ2 ＝ 1／log₂x、設 t 化成 t＋1/t＝k 的二次方程、兩個 t 都換回 x 並代回、logₓ4 換底多係數 2、t＋1/t 的範圍 k≤−2 或 k≥2", level: "高中", driveId: "gsat-log-reciprocal-practice", url: "https://kuan-weekly.vercel.app/pdf/gsat-log-reciprocal-practice.pdf", unit: "gsat-log", publishAt: "2026-11-08T22:30:00+08:00" },
  { series: "段考必錯 #19", title: "1/(1+√2)＋…＋1/(√8+√9)，答案是 4？每項有理化再對消，是 2", topic: "國二根式運算：分母有理化（上下同乘共軛）、1/(√k＋√(k＋1)) ＝ √(k＋1) − √k、連加中間項對消只剩頭尾、項數要對上", level: "國中", driveId: "duankao19-g8-telescope-practice", url: "https://kuan-weekly.vercel.app/pdf/duankao19-g8-telescope-practice.pdf", unit: "jh-mult", publishAt: "2026-11-11T20:30:00+08:00" },
  { series: "學測陷阱題 週末挑戰", title: "兩個根號相加等於 4，只找到一個解？0 和 8 兩個都要留", topic: "根式方程：兩個根號的定義域同時成立、平方時中間項不能漏、隔離根號再平方、逐一代回原式、平方後無實數解、和的範圍", level: "高中", driveId: "gsat-radical-sum-practice", url: "https://kuan-weekly.vercel.app/pdf/gsat-radical-sum-practice.pdf", unit: "other", publishAt: "2026-11-07T14:00:00+08:00" },
  { series: "學測一眼懂", title: "恰有三個相異實根，m 是多少？翻折後頂點高 1，是 m＝1", topic: "絕對值二次方程式根數：配方、圖形翻折、恰三根／四根／一根的參數條件、端點根要檢查", level: "高中", driveId: "gsat-three-roots-practice", url: "https://kuan-weekly.vercel.app/pdf/gsat-three-roots-practice.pdf", unit: "other", publishAt: "2026-11-09T14:30:00+08:00" },
  { series: "段考必錯 國二南一", title: "長方形沿對角線摺一下，這段多長？摺痕兩邊等長，用畢氏定理列方程", topic: "國二南一畢氏定理：對角線摺疊找等長線段、設未知數列畢氏方程、求 DE／EC／AE、已知線段反求寬", level: "國中", driveId: "g8-diagonal-fold-practice", url: "https://kuan-weekly.vercel.app/pdf/g8-diagonal-fold-practice.pdf", unit: "other", publishAt: "2026-11-09T14:30:00+08:00" },
  { series: "段考必錯 國一", title: "要是完全平方數又只有 6 個正因數，最小值真的只是 2？先質因數分解補成平方", topic: "國一質因數分解：完全平方數的指數都是偶數、正因數個數公式、同時滿足兩條件求最小正整數", level: "國中", driveId: "g7-square-six-divisors-practice", url: "https://kuan-weekly.vercel.app/pdf/g7-square-six-divisors-practice.pdf", unit: "other", publishAt: "2026-11-09T14:30:00+08:00" },
  { series: "段考必錯 國三進階挑戰", title: "兩相異正整數根，m 只能是多少？判別式不夠，湊成 (r−2)(s−2)＝2，是 6", topic: "國三二次方程式根與係數＋整數根：兩根和與積消去參數、湊成 (r−a)(s−b)＝k、正負因數組都要列、檢查正整數與相異", level: "國中", driveId: "integer-roots-practice", url: "https://kuan-weekly.vercel.app/pdf/integer-roots-practice.pdf", unit: "other", publishAt: "2026-11-08T20:00:00+08:00" },
  { series: "段考必錯 #16", title: "兩個兩位數，最大公因數 6、最小公倍數 72，和是 78？先除以 6 再找互質，是 42", topic: "國一最大公因數與最小公倍數：a × b ＝ (a, b) × [a, b]、設 6m、6n 且 m、n 互質、檢查位數條件、只用乘積去拆的陷阱", level: "國中", driveId: "duankao16-gcd-lcm-practice", url: "https://kuan-weekly.vercel.app/pdf/duankao16-gcd-lcm-practice.pdf", publishAt: "2026-11-06T20:30:00+08:00" },
  { series: "學測一眼懂 #32", title: "已知至少一顆是 6，兩顆都是 6 的機率是 1/6？樣本空間只剩 11 格，是 1/11", topic: "條件機率：已知條件先縮小樣本空間、P(B｜A) ＝ n(A∩B) ÷ n(A)、「至少一顆」用 6 ＋ 6 − 1、「已知第一顆」與「已知至少一顆」不同", level: "高中", driveId: "condprob-dice-practice", url: "https://kuan-weekly.vercel.app/pdf/condprob-dice-practice.pdf", unit: "prob", publishAt: "2026-11-06T17:30:00+08:00" },
  { series: "段考必錯 #12", title: "(x−1)/3 − (x+2)/6 = 1，你算 x=6 嗎？去分母先補括號，是 x=10", topic: "國一一元一次方程式：去分母每一項都乘公倍數、分數線就是括號、減號後括號每項變號、小數分母先化整數、代回驗算", level: "國中", driveId: "duankao12-fraction-eq-practice", url: "https://kuan-weekly.vercel.app/pdf/duankao12-fraction-eq-practice.pdf", publishAt: "2026-11-03T20:30:00+08:00" },
  { series: "根號化簡", title: "√12 會化簡嗎？先找完全平方數，答案是 2√3", topic: "國二根式化簡：拆最大的完全平方因數、化成同類根式再加減、根號相乘再化簡、分母有理化", level: "國中", driveId: "sqrt-simplify-practice", url: "https://kuan-weekly.vercel.app/pdf/sqrt-simplify-practice.pdf", unit: "jh-mult", publishAt: "2026-11-02T20:30:00+08:00" },
  { series: "段考必錯 #15", title: "長方體 5、4、3，螞蟻沿表面爬最短多長？5√2 要穿過內部，是 √74", topic: "國二畢氏定理應用：表面最短路徑攤平兩個面、三種攤法比大小（最長邊單獨放）、空間對角線不是表面路徑、圓柱側面繞半圈", level: "國中", driveId: "duankao15-surface-path-practice", url: "https://kuan-weekly.vercel.app/pdf/duankao15-surface-path-practice.pdf", publishAt: "2026-11-05T20:30:00+08:00" },
  { series: "學測一眼懂 #31", title: "x²＋y²＝4，3x＋4y 最大是多少？不是 14 也不是 7√2，是 10", topic: "內積與柯西不等式：ax＋by＝(a, b)·(x, y)、圓上最大值＝√(a²＋b²)×半徑、最小值反方向、圓心不在原點先平移", level: "高中", driveId: "cauchy-circle-max-practice", url: "https://kuan-weekly.vercel.app/pdf/cauchy-circle-max-practice.pdf", unit: "vector", publishAt: "2026-11-05T17:30:00+08:00" },
  { series: "段考必錯 #14", title: "α²＋β²＝20，k 是 16 嗎？少乘 2 又沒實根，是 8", topic: "國三二次方程式根與係數：兩根和、積、α²＋β²＝(α＋β)²−2αβ、1/α＋1/β、判別式檢查實根", level: "國中", driveId: "duankao14-quad-roots-practice", url: "https://kuan-weekly.vercel.app/pdf/duankao14-quad-roots-practice.pdf", publishAt: "2026-11-04T20:30:00+08:00" },
  { series: "段考必錯 #13", title: "(√5 − √3)² 是 2 嗎？交叉項不能丟，是 8 − 2√15", topic: "國二乘法公式＋根式：(a − b)² ＝ a² − 2ab ＋ b²、(k√a)² ＝ k²a、平方差交叉項相消、近似值驗算", level: "國中", driveId: "duankao13-sqrt-expand-practice", url: "https://kuan-weekly.vercel.app/pdf/duankao13-sqrt-expand-practice.pdf", unit: "jh-mult", publishAt: "2026-11-04T20:30:00+08:00" },
  { series: "學測數學 sinθ＋cosθ", title: "sinθ ＋ cosθ ＝ √2，sinθcosθ 是多少？平方一步拆出來，是 1/2", topic: "sinθ ＋ cosθ 平方得 1 ＋ 2sinθcosθ、由和求積、由積求和、sinθ − cosθ 用角度範圍定正負、立方和", level: "高中", driveId: "sincos-sum-product-practice-1103", url: "https://kuan-weekly.vercel.app/pdf/sincos-sum-product-practice.pdf", unit: "trig", publishAt: "2026-11-04T10:00:00+08:00" },
  { series: "學測一眼懂 sinθ＋cosθ", title: "sinθ ＋ cosθ ＝ 1/2，sinθcosθ 是多少？別急著解角度，是 −3/8", topic: "sinθ ＋ cosθ 平方得 1 ＋ 2sinθcosθ、由和求積、由積求和、sinθ − cosθ 用角度範圍定正負、立方和（與 √2 那支同一份）", level: "高中", driveId: "sincos-sum-product-practice", url: "https://kuan-weekly.vercel.app/pdf/sincos-sum-product-practice.pdf", unit: "trig", publishAt: "2026-11-04T10:00:00+08:00" },
  { series: "學測一眼懂 換底連乘", title: "log₂3 · log₃4 · log₄8 等於多少？換底後中間全消，是 3", topic: "換底公式：log_a b ＝ log b ／ log a、連乘斜著對消只剩頭尾、底和真數拆成同底次方、用 a 表示 log", level: "高中", driveId: "change-of-base-practice", url: "https://kuan-weekly.vercel.app/pdf/change-of-base-practice.pdf", unit: "gsat-log", publishAt: "2026-11-02T19:45:00+08:00" },
  { series: "段考必錯 #10", title: "圓心角 100°，圓周角只有 50°？還有 130°", topic: "國三圓周角：C 在優弧或劣弧要分兩種情況、直徑所對圓周角 90°、圓內接四邊形對角互補、弧長比換角度", level: "國中", driveId: "duankao10-circle-practice", url: "https://kuan-weekly.vercel.app/pdf/duankao10-circle-practice.pdf", unit: "jh-circle", publishAt: "2026-11-01T20:50:00+08:00" },
  { series: "段考必錯 #11", title: "−2² ＋ (−2)² 是 8 嗎？不是，是 0", topic: "國一指數律：沒有括號先算次方再加負號、有括號負號一起乘（與 −2⁴ 練習同一份）", level: "國中", driveId: "duankao11-g7-power-practice", url: "https://kuan-weekly.vercel.app/pdf/duankao-g7-neg-power-practice.pdf", publishAt: "2026-11-01T20:50:00+08:00" },
  { series: "國一段考易錯", title: "−2⁴ − (−2)⁴ 是 0 嗎？不是，是 −32", topic: "國一指數律：沒有括號先算次方再加負號、有括號負號一起乘、負數偶數次方為正奇數次方為負", level: "國中", driveId: "duankao-g7-neg-power-practice", url: "https://kuan-weekly.vercel.app/pdf/duankao-g7-neg-power-practice.pdf", publishAt: "2026-11-01T10:00:00+08:00" },
  { series: "段考必錯 #9", title: "直角三角形兩邊 3 和 4，第三邊只有 5？還有 √7", topic: "國二畢氏定理：只給兩邊要分「兩股」和「一股一斜邊」兩種情況，斜邊最長", level: "國中", driveId: "duankao09-pyth-practice", url: "https://kuan-weekly.vercel.app/pdf/duankao09-pyth-practice.pdf", publishAt: "2026-10-31T21:30:00+08:00" },
  { series: "段考必錯 #8", title: "360 有幾個正因數？不是 6，是 24", topic: "國一正因數個數：標準分解後各次方加 1 再相乘、反求次方、偶數因數", level: "國中", driveId: "duankao08-divisors-practice", url: "https://kuan-weekly.vercel.app/pdf/duankao08-divisors-practice.pdf", publishAt: "2026-10-31T21:30:00+08:00" },
  { series: "動漫 DIY short", title: "5 顆相同的糖分給 3 人，可以拿 0 顆，有 21 種", topic: "重複組合：糖和隔板、每人至少幾顆先發掉、方程式非負整數解", level: "高中", driveId: "anime-diy-candy-practice", url: "https://kuan-weekly.vercel.app/pdf/anime-diy-candy-practice.pdf", unit: "prob", publishAt: "2026-10-31T21:30:00+08:00" },
  { series: "學測一眼懂 項數陷阱", title: "3＋7＋11＋…＋99 有幾項？不是 24，是 25", topic: "等差數列項數：（末項 − 首項）÷ 公差 ＋ 1、倍數個數、先求項數再求和、植樹問題", level: "高中", driveId: "number-of-terms-practice", url: "https://kuan-weekly.vercel.app/pdf/number-of-terms-practice.pdf", unit: "series", publishAt: "2026-10-31T21:30:00+08:00" },
  { series: "畫圖一眼懂 #30", title: "連起三邊中點，中間佔幾分之幾？再連一次呢？", topic: "中點連線定理：三邊中點連線切成四塊全等，中間是 1/4；再連一次最中間是 1/16", level: "高中", driveId: "10QbMKpe9K5ymJ_jdU0GA3Ag1u9Cj5yKt", publishAt: "2026-10-29T20:30:00+08:00" },
  { series: "學測陷阱題 #1", title: "根式方程只找到一個解？兩個解都要，和是 6", topic: "根式方程：定義域、平方後代回檢查增根、不能同除以可能為 0 的根號、換元 t ≥ 0", level: "高中", driveId: "gsat-trap1-practice", url: "https://kuan-weekly.vercel.app/pdf/gsat-trap1-practice.pdf", publishAt: "2026-10-25T17:30:00+08:00" },
  { series: "學測真題 #3", title: "解出 m＝0 要丟掉，答對率只有 18%（114 學測數A 第16題）", topic: "點到直線距離、相切時半徑＝距離、弦長 2√(r²−d²)，解出參數要回頭檢查相異兩點", level: "高中", driveId: "1QnqdNaLSQLPzweJhE18AM8K4h6wNw7IP", url: "https://kuan-weekly.vercel.app/pdf/gsat-real3-practice.pdf", unit: "circle-eq", publishAt: "2026-10-24T17:30:00+08:00" },
  { series: "學測真題 #2", title: "5、6 相鄰又 6、7 相鄰，不能各乘 2（115 學測數B 第14題）", topic: "相鄰排列的綑綁法：同一個數字出現在兩個相鄰條件裡，要合成一串", level: "高中", driveId: "1j3QXMRTUhBANKkpMjj5iXuSX-Issb_C9", url: "https://kuan-weekly.vercel.app/pdf/gsat-real2-practice.pdf", unit: "prob", publishAt: "2026-10-23T17:30:00+08:00" },
  { series: "學測真題 #1", title: "等腰三角形算出 3 個，答案只有 2 個（115 學測數A 第6題）", topic: "坐標平面上的等腰三角形：三種等腰情況、點到直線距離、中垂線，最後檢查三點共線", level: "高中", driveId: "1m45Ln5tgxuwP_jyUcU-Fy7wkQ8Ui5I4P", url: "https://kuan-weekly.vercel.app/pdf/gsat-real1-practice.pdf", publishAt: "2026-10-22T17:30:00+08:00" },
  { series: "畫圖一眼懂 #29", title: "1＋3＋5＋…＋19 等於多少？拼正方形就知道", topic: "奇數和＝n²、偶數和、大正方形減小正方形、等差級數和", level: "高中", driveId: "1yE12VdICrQKtfKYq7TwKaOjKuuRNGqib", unit: "series", publishAt: "2026-10-27T09:00:00+08:00" },
  { series: "學測一眼懂 #28", title: "濾光片每片剩 80%，疊幾片才低於 10%？", topic: "指數衰減與取 log 解不等式：log r 是負數，除過去要變號", level: "高中", driveId: "16Q8UBbM9TQy_Td01cDqZZHZCg643LVJU", unit: "gsat-log", publishAt: "2026-10-27T20:30:00+08:00" },
  { series: "學測數A 長片", title: "三角函數 一次複習（sin 210° 是正還是負？）", topic: "特殊角、廣義角符號、平方關係、正弦與餘弦定理、面積、疊合最大值", level: "高中", driveId: "1eaPs155DBk5KbDjvMPUWHN0hhf9rAgjx", unit: "trig", publishAt: "2026-10-25T15:53:00+08:00" },
  { series: "畫圖一眼懂 #27", title: "|x − 3| < 2 怎麼解？數線一秒看懂", topic: "絕對值不等式就是距離：小於夾中間、大於往兩邊", level: "高中", driveId: "1Gwcn1UBU5nwBn3iUXdj8kXvdPikvW7zv", unit: "abs-ineq", publishAt: "2026-10-26T20:30:00+08:00" },
  { series: "學測一眼懂 #26", title: "每個人都加 10 分，標準差變多少？", topic: "標準差：加常數不變、乘 a 變 |a| 倍", level: "高中", driveId: "1dHMCCWgeDL5JsTmHZUgGBVQH6MPnd06H", unit: "stats", publishAt: "2026-10-25T20:30:00+08:00" },
  { series: "畫圖一眼懂 #25", title: "兩邊 5、8 夾 60 度，第三邊是 7", topic: "餘弦定理：兩邊夾角求第三邊、三邊求角、判斷鈍角", level: "高中", driveId: "1NB5HWRZl0NVXy5wpa7I8gSohv39_Pg_f", unit: "trig", publishAt: "2026-10-23T20:30:00+08:00" },
  { series: "學測一眼懂 #24", title: "兩個向量垂直，t 是多少？內積等於 0", topic: "向量內積：坐標算法、垂直等於內積 0、夾角與長度", level: "高中", driveId: "1YK2q2BYjLBBr-jlK4eL6R0X89FrjHMJI", unit: "vector", publishAt: "2026-10-22T20:30:00+08:00" },
  { series: "學測數A 長片", title: "排列組合 一次講完（5 顆糖分 3 人有幾種？）", topic: "排列、相鄰插空、捷徑走法、組合、重複組合、分組", level: "高中", driveId: "1lnFhgWQX-a19d9CLPRoBW2fKX0elHIcv", unit: "prob", publishAt: "2026-10-22T15:53:00+08:00" },
  { series: "畫圖一眼懂 #23", title: "圓的方程式，其實就是畢氏定理", topic: "圓方程式就是畢氏定理：讀圓心半徑、配方、點與圓、切線", level: "高中", driveId: "1B4MBdG34wQMPdwygTln2yIxd3nye4XyC", unit: "circle-eq", publishAt: "2026-10-21T20:30:00+08:00" },
  { series: "學測一眼懂 #22", title: "5 人選 2 人，是 20 種還是 10 種？", topic: "組合 C(n,k)：只選不排，同一組被排了 k! 次", level: "高中", driveId: "1t5M_odF6LCwlPCe_TQWxmG6aPrX3SvoI", unit: "prob", publishAt: "2026-10-20T19:07:00+08:00" },
  { series: "Digital SAT Ch.3", title: "一次函數與圖形 完整帶練", topic: "SAT 英文原題風格：斜率、截距、平行垂直、變化率，附中文關鍵字與詳解", level: "SAT", driveId: "1vrd_8ZaRW4me58-B8PVXILP09UdS_9f_", unit: "sat-algebra", publishAt: "2026-10-20T15:53:00+08:00" },
  { series: "國三段考", title: "國三段考練習：圓（弧長、圓周角、弦切角）", topic: "弧長與扇形、圓心角與圓周角、直徑所對圓周角、弦切角、圓內接四邊形", level: "國中", driveId: "1UtEkfeHf-6oQMtNozJZMwXVhlQ04KMar", unit: "jh-circle", publishAt: "2026-10-18T16:00:00+08:00" },
  { series: "畫圖一眼懂 #21", title: "99 × 101 心算 3 秒：平方差畫圖就懂", topic: "平方差 a² − b² ＝ (a + b)(a − b)，剪拼圖看懂速算", level: "國中", driveId: "1WCsZRivJ68te1jn7WFYIEFixHieVV0EI", unit: "jh-mult", publishAt: "2026-10-19T19:07:00+08:00" },
  { series: "Digital SAT Ch.2", title: "二元一次方程式與公式變形 完整帶練", topic: "SAT 英文原題風格，附中文關鍵字與逐步詳解", level: "SAT", driveId: "1trphOaYKfKLGBP5jPw7GNY3EMrVCiDyP", unit: "sat-algebra", publishAt: "2026-10-19T15:53:00+08:00" },
  { series: "學測一眼懂 #20", title: "兩顆骰子和是 7，機率是 1/11 嗎？", topic: "古典機率：用 6 × 6 格子數出所有等可能結果", level: "高中", driveId: "1X9EMH_cbhLwf0zNNUr7yyCcA0H6DneaR", unit: "prob", publishAt: "2026-10-18T19:07:00+08:00" },
  { series: "畫圖一眼懂 #19", title: "1 加到 100，畫兩個樓梯就算完", topic: "等差級數求和：兩個樓梯拼成長方形", level: "高中", driveId: "1eFQG9fg1DMlX6k-AaH4WEFzHN7kI0jqW", unit: "series", publishAt: "2026-10-17T19:07:00+08:00" },
  { series: "學測一眼懂 #18", title: "log 只問一件事：要幾次方？", topic: "對數的定義：log 就是在問次方", level: "高中", driveId: "108wOij62LPGPzgTfqnVlnEFvuFAXg499", unit: "gsat-log", publishAt: "2026-10-16T19:07:00+08:00" },
  { series: "學測數A 長片", title: "指數與對數 一次講完（2^50 是幾位數？）", topic: "指數律、對數律、換底公式、位數問題與 ln", level: "高中", driveId: "1Fxs7EyRkUVDM4Q1rPVlgYY8CC1E21w8L", unit: "gsat-log", publishAt: "2026-10-15T16:06:00+08:00" },
  { series: "畫圖一眼懂 #17", title: "sin²θ ＋ cos²θ ＝ 1，畫一個單位圓就懂", topic: "單位圓與平方關係：已知 sin 求 cos", level: "高中", driveId: "1dNoiI1vesdR-uv9DhG6kmfZTdLgkP0wz", unit: "trig", publishAt: "2026-10-15T19:07:00+08:00" },
  { series: "學測一眼懂 #16", title: "向量相加，其實就是「頭接尾」走兩步", topic: "向量加法：圖形頭接尾與坐標相加、求長度", level: "高中", driveId: "1GpDzykD27BaH7GcnPIWOYmXlFqoKKg1m", unit: "vector", publishAt: "2026-10-14T19:07:00+08:00" },
  { series: "畫圖一眼懂 #15", title: "tan 到底是什麼？其實就是斜率", topic: "過原點直線：tanθ 就是斜率", level: "高中", driveId: "1Kgja9H0S8OxXVkiOhl-NEcpj-c-AjG2O", unit: "trig", publishAt: "2026-10-13T19:07:00+08:00" },
  { series: "段考必錯 #6", title: "(x ＋ 3)² − (x − 2)² 等於多少？", topic: "國二乘法公式：兩個平方相減，後面整個加括號", level: "國中", driveId: "1vE3OG2B-EouAnME4dDHcb4nK5tPnR9ao", unit: "jh-mult", publishAt: "2026-10-13T17:37:00+08:00" },
  { series: "段考必錯 #5", title: "sin(30° ＋ 60°) 可以直接拆開嗎？", topic: "高二和角公式：sin(A ＋ B) 不能直接拆", level: "高中", driveId: "1hShrUHRkiwdeIpilMpr6YTrg7nCcKXzB", unit: "trig", publishAt: "2026-10-13T16:07:00+08:00" },
];

export const driveUrl = (id: string) => `https://drive.google.com/file/d/${id}/view`;

/** 已公開的練習題，新到舊。 */
export function livePracticeSheets(now = new Date()) {
  return PRACTICE_SHEETS.filter((s) => new Date(s.publishAt).getTime() <= now.getTime()).sort(
    (a, b) => new Date(b.publishAt).getTime() - new Date(a.publishAt).getTime(),
  );
}
