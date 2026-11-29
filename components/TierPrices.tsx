import { SITE, TIER_PRICES, money, type PriceTier } from "@/lib/config";

/** 依年級的月費列表（國小 699／國中 799／高中 999／SAT 1,099／AMC 1,099），價格全部來自 lib/config 的 TIER_PRICES。國中為目前主推。 */
export function TierPrices({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={`tier-list${compact ? " tier-list--compact" : ""}`}>
      {(Object.keys(TIER_PRICES) as PriceTier[]).map((k) => (
        <li key={k} className={k === "junior" ? "tier-featured" : undefined}>
          <span className="tier-name">
            {TIER_PRICES[k].label}
            <small>（{TIER_PRICES[k].grades}）</small>
            {k === "junior" ? <small className="tier-flag">目前主推</small> : null}
          </span>
          <span className="tier-amount">
            <strong>
              {SITE.currency}
              {money(TIER_PRICES[k].monthly)}
            </strong>{" "}
            /月 · 每位孩子
          </span>
        </li>
      ))}
    </ul>
  );
}
