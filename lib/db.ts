import fs from "node:fs";
import path from "node:path";
import { createClient, type Client, type InValue } from "@libsql/client";
import { DEMO_PARENT_EMAIL, seatCap } from "./config";

type SQLInputValue = string | number | bigint | boolean | null | Uint8Array;
type DatabaseSync = {
  exec: (sql: string) => void;
  prepare: (sql: string) => {
    get: (...args: SQLInputValue[]) => unknown;
    run: (...args: SQLInputValue[]) => unknown;
    all: (...args: SQLInputValue[]) => unknown[];
  };
};

type Stmt = {
  get: (...args: unknown[]) => Promise<unknown>;
  run: (...args: unknown[]) => Promise<unknown>;
  all: (...args: unknown[]) => Promise<unknown[]>;
};

export type KuanDb = {
  exec: (sql: string) => Promise<void>;
  prepare: (sql: string) => Stmt;
};

const globalForDb = globalThis as unknown as { __kuanDb?: Promise<KuanDb> };

function wrapSqlite(raw: DatabaseSync): KuanDb {
  return {
    async exec(sql) {
      raw.exec(sql);
    },
    prepare(sql) {
      const s = raw.prepare(sql);
      return {
        get: async (...args) => s.get(...(args as SQLInputValue[])),
        run: async (...args) => {
          s.run(...(args as SQLInputValue[]));
        },
        all: async (...args) => s.all(...(args as SQLInputValue[])) as unknown[],
      };
    },
  };
}

function wrapTurso(client: Client): KuanDb {
  return {
    async exec(sql) {
      await client.executeMultiple(sql);
    },
    prepare(sql) {
      return {
        get: async (...args) => {
          const r = await client.execute({ sql, args: args as InValue[] });
          return r.rows[0];
        },
        run: async (...args) => {
          await client.execute({ sql, args: args as InValue[] });
        },
        all: async (...args) => {
          const r = await client.execute({ sql, args: args as InValue[] });
          return r.rows as unknown[];
        },
      };
    },
  };
}

export function writableRoot() {
  if (process.env.DATA_DIR) return process.env.DATA_DIR;
  if (process.env.VERCEL) return "/tmp/kuan-weekly";
  return process.cwd();
}

function dbPath() {
  const rel = process.env.DATABASE_PATH ?? "./data/kuan.sqlite";
  if (path.isAbsolute(rel)) return rel;
  return path.join(writableRoot(), rel);
}

function tursoUrl() {
  return (process.env.TURSO_DATABASE_URL || "").trim();
}

async function openDb(): Promise<KuanDb> {
  fs.mkdirSync(path.join(writableRoot(), "data", "pdfs"), { recursive: true });
  let db: KuanDb;
  const url = tursoUrl();
  if (url) {
    db = wrapTurso(
      createClient({
        url,
        authToken: process.env.TURSO_AUTH_TOKEN,
      }),
    );
  } else {
    const file = dbPath();
    fs.mkdirSync(path.dirname(file), { recursive: true });
    // Lazy-load node:sqlite so serverless/Turso builds never touch the Node 22 builtin.
    const sqlite = await import("node:sqlite");
    const raw = new sqlite.DatabaseSync(file) as unknown as DatabaseSync;
    db = wrapSqlite(raw);
    await db.exec(process.env.VERCEL ? "PRAGMA journal_mode = DELETE" : "PRAGMA journal_mode = WAL");
    await db.exec("PRAGMA foreign_keys = ON");
  }
  await migrate(db);
  await addColumns(db);
  // 上線驗證用的測試名單（jjredick365+leadtest@…）一律清掉，不留在試閱名單。
  await db.prepare("DELETE FROM leads WHERE email LIKE 'jjredick365+leadtest@%'").run();
  // 週課試看的測試信箱（jjredick365+previewtest@…）不留在試看名單，也不留測試來源事件。
  await db.prepare("DELETE FROM lesson_preview_leads WHERE email LIKE 'jjredick365+previewtest%'").run();
  await db.prepare("DELETE FROM site_events WHERE source = 'previewtest' AND kind LIKE 'preview_%'").run();
  // 家教候補上線驗證用測試信箱（jjredick365+tutortest@…）：開啟時記下筆數後清掉 leads／waitlist／事件。
  {
    const t = "jjredick365+tutortest@%";
    const l = (await db.prepare("SELECT COUNT(*) AS n FROM leads WHERE email LIKE ? AND source = 'tutor-waitlist'").get(t)) as { n: number } | undefined;
    const w = (await db.prepare("SELECT COUNT(*) AS n FROM waitlist WHERE email LIKE ? AND note LIKE '【家教】%'").get(t)) as { n: number } | undefined;
    if (Number(l?.n) || Number(w?.n)) {
      console.log(`tutortest cleanup: leads=${l?.n} waitlist=${w?.n}`);
      await db.prepare("DELETE FROM leads WHERE email LIKE ?").run(t);
      await db.prepare("DELETE FROM waitlist WHERE email LIKE ?").run(t);
      await db.prepare("DELETE FROM site_events WHERE kind = 'tutor_waitlist' AND source = 'prodtest'").run();
    }
  }
  // 試閱自動寄信的正式站測試信箱（jjredick365+scopetest@…）：測完 20 分鐘後的下一次開啟就清掉名單與寄信紀錄。
  {
    const cut = new Date(Date.now() - 20 * 60 * 1000).toISOString();
    const old = await db.prepare("SELECT 1 AS x FROM leads WHERE email = 'jjredick365+scopetest@gmail.com' AND created_at < ?").get(cut);
    if (old) {
      await db.prepare("DELETE FROM lead_followups WHERE email = 'jjredick365+scopetest@gmail.com'").run();
      await db.prepare("DELETE FROM leads WHERE email = 'jjredick365+scopetest@gmail.com'").run();
    }
  }
  await seed(db);
  return db;
}

export function getDb() {
  if (!globalForDb.__kuanDb) globalForDb.__kuanDb = openDb();
  return globalForDb.__kuanDb;
}

/** 加欄位（相容既有資料庫）：children.needs 存家長填的「孩子的需求」。 */
async function addColumns(db: KuanDb) {
  const cols = (await db.prepare("PRAGMA table_info(children)").all()) as { name: string }[];
  if (!cols.some((c) => c.name === "needs")) {
    await db.exec("ALTER TABLE children ADD COLUMN needs TEXT NOT NULL DEFAULT ''");
  }
}

async function migrate(db: KuanDb) {
  await db.exec(`
    CREATE TABLE IF NOT EXISTS parents (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS magic_links (
      token TEXT PRIMARY KEY,
      email TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      used INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      parent_id TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      FOREIGN KEY (parent_id) REFERENCES parents(id)
    );

    CREATE TABLE IF NOT EXISTS admin_sessions (
      token TEXT PRIMARY KEY,
      expires_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS children (
      id TEXT PRIMARY KEY,
      parent_id TEXT NOT NULL,
      display_name TEXT NOT NULL,
      grade TEXT NOT NULL DEFAULT '',
      school_progress TEXT NOT NULL DEFAULT '',
      exam_target TEXT NOT NULL DEFAULT '',
      weak_topics TEXT NOT NULL DEFAULT '',
      is_demo INTEGER NOT NULL DEFAULT 0,
      subscription_status TEXT NOT NULL DEFAULT 'none',
      plan TEXT,
      created_at TEXT NOT NULL,
      FOREIGN KEY (parent_id) REFERENCES parents(id)
    );

    CREATE TABLE IF NOT EXISTS waitlist (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL,
      child_grade TEXT NOT NULL DEFAULT '',
      note TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS quiz_results (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      score INTEGER NOT NULL,
      total INTEGER NOT NULL,
      answers TEXT NOT NULL DEFAULT '',
      weak_units TEXT NOT NULL DEFAULT '',
      src TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS leads (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      grade TEXT NOT NULL DEFAULT '',
      role TEXT NOT NULL DEFAULT '',
      source TEXT NOT NULL DEFAULT '',
      utm TEXT NOT NULL DEFAULT '',
      hits INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      last_seen_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS weeks (
      id TEXT PRIMARY KEY,
      week_label TEXT NOT NULL,
      title TEXT NOT NULL,
      synopsis TEXT NOT NULL DEFAULT '',
      published INTEGER NOT NULL DEFAULT 0,
      published_at TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS pdf_files (
      id TEXT PRIMARY KEY,
      week_id TEXT NOT NULL,
      kind TEXT NOT NULL,
      filename TEXT NOT NULL,
      storage_path TEXT NOT NULL,
      generated INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      UNIQUE (week_id, kind),
      FOREIGN KEY (week_id) REFERENCES weeks(id)
    );

    CREATE TABLE IF NOT EXISTS feedback (
      id TEXT PRIMARY KEY,
      child_id TEXT NOT NULL,
      week_id TEXT NOT NULL,
      difficulty TEXT NOT NULL,
      completion TEXT NOT NULL,
      stuck_topic TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      UNIQUE (child_id, week_id),
      FOREIGN KEY (child_id) REFERENCES children(id),
      FOREIGN KEY (week_id) REFERENCES weeks(id)
    );

    CREATE TABLE IF NOT EXISTS site_events (
      id TEXT PRIMARY KEY,
      kind TEXT NOT NULL,
      target TEXT NOT NULL DEFAULT '',
      source TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS lead_followups (
      email TEXT NOT NULL,
      kind TEXT NOT NULL,
      status TEXT NOT NULL,
      sent_at TEXT NOT NULL,
      error TEXT NOT NULL DEFAULT '',
      PRIMARY KEY (email, kind)
    );

    CREATE TABLE IF NOT EXISTS email_optouts (
      email TEXT PRIMARY KEY,
      note TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS checkout_attempts (
      id TEXT PRIMARY KEY,
      parent_id TEXT NOT NULL,
      child_id TEXT NOT NULL,
      plan TEXT NOT NULL,
      amount INTEGER NOT NULL,
      status TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS custom_week_requests (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL,
      grade TEXT NOT NULL,
      edition TEXT NOT NULL,
      exam_range TEXT NOT NULL,
      child_name TEXT NOT NULL DEFAULT '',
      source TEXT NOT NULL DEFAULT '',
      utm TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS lesson_preview_leads (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL,
      grade TEXT NOT NULL DEFAULT '',
      role TEXT NOT NULL DEFAULT '',
      lesson TEXT NOT NULL,
      source TEXT NOT NULL DEFAULT '',
      first_src TEXT NOT NULL DEFAULT '',
      utm TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      last_seen_at TEXT NOT NULL,
      UNIQUE (email, lesson)
    );
  `);
}

async function seed(db: KuanDb) {
  const parent = (await db.prepare("SELECT id FROM parents WHERE email = ?").get(DEMO_PARENT_EMAIL)) as
    | { id: string }
    | undefined;
  if (parent) return;

  const now = new Date().toISOString();
  const parentId = "parent_demo";
  const weekId = "week_demo_01";

  await db.prepare("INSERT INTO parents (id, email, created_at) VALUES (?, ?, ?)").run(
    parentId,
    DEMO_PARENT_EMAIL,
    now,
  );
  // 示範孩子已不再自動建立（後台可刪除，避免刪了又長回來）。
  await db
    .prepare(
      `INSERT INTO weeks (id, week_label, title, synopsis, published, published_at, created_at)
       VALUES (?, ?, ?, ?, 1, ?, ?)`,
    )
    .run(
      weekId,
      "2026 第 36 週",
      "分數應用與比率",
      "對齊小五進度：分數應用與比率。學生題本可獨立作答；家長解答含思路拆解。",
      now,
      now,
    );
}

export async function paidSeatCount(db: KuanDb) {
  const row = (await db
    .prepare("SELECT COUNT(*) AS n FROM children WHERE subscription_status = 'active'")
    .get()) as { n: number | bigint } | undefined;
  return Number(row?.n ?? 0);
}

export async function seatsRemaining(db?: KuanDb) {
  const d = db ?? (await getDb());
  return Math.max(0, seatCap() - (await paidSeatCount(d)));
}

export type ChildRow = {
  id: string;
  parent_id: string;
  display_name: string;
  grade: string;
  school_progress: string;
  exam_target: string;
  weak_topics: string;
  needs: string;
  is_demo: number;
  subscription_status: string;
  plan: string | null;
  created_at: string;
};

export type WeekRow = {
  id: string;
  week_label: string;
  title: string;
  synopsis: string;
  published: number;
  published_at: string | null;
  created_at: string;
};

export type PdfRow = {
  id: string;
  week_id: string;
  kind: "student" | "parent";
  filename: string;
  storage_path: string;
  generated: number;
  created_at: string;
};

export type FeedbackRow = {
  id: string;
  child_id: string;
  week_id: string;
  difficulty: string;
  completion: string;
  stuck_topic: string;
  created_at: string;
};
