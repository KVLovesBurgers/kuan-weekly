"use client";

import Link from "next/link";
import { useState } from "react";
import { SOCIAL } from "@/lib/config";

export function MobileNav({ parentEmail }: { parentEmail?: string | null }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="mobile-nav">
      <Link href="/huikao" className="mobile-huikao">
        會考課
      </Link>
      <Link href="/sample?track=jh" className="btn btn-steel mobile-cta">
        免費試閱
      </Link>
      <button
        type="button"
        className="nav-burger"
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? "關閉選單" : "開啟選單"}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>
      {open ? (
        <div id="mobile-nav-panel" className="mobile-nav-panel" role="navigation" aria-label="手機選單">
          <Link href="/huikao" onClick={close}>
            會考課
          </Link>
          <Link href="/#exam-pack" onClick={close}>
            段考加強卷
          </Link>
          <Link href="/preview" onClick={close}>
            週課試看
          </Link>
          <Link href="/#pricing" onClick={close}>
            合購與單訂週練
          </Link>
          <Link href="/units" onClick={close}>
            免費練習題（依單元）
          </Link>
          <Link href="/sample?track=jh" onClick={close}>
            領題本試閱
          </Link>
          <Link href="/quiz" onClick={close}>
            免費學測數學模擬測驗
          </Link>
          <Link href="/#videos" onClick={close}>
            看老師怎麼教
          </Link>
          <Link href="/#how" onClick={close}>
            怎麼進行
          </Link>
          <Link href="/#faq" onClick={close}>
            常見問題
          </Link>
          <Link href="/login?next=/subscribe" onClick={close}>
            為孩子訂閱
          </Link>
          {parentEmail ? (
            <Link href="/dashboard" onClick={close}>
              家長後台
            </Link>
          ) : (
            <Link href="/login" onClick={close}>
              家長後台
            </Link>
          )}
          <a href={SOCIAL.instagramUrl} target="_blank" rel="noopener noreferrer" onClick={close}>
            IG 私訊「{SOCIAL.weeklyKeyword}」
          </a>
          <a href={SOCIAL.facebookUrl} target="_blank" rel="noopener noreferrer" onClick={close}>
            臉書粉專 {SOCIAL.facebookName}
          </a>
        </div>
      ) : null}
    </div>
  );
}
