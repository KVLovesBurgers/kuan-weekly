/**
 * 把 preview-parts/ 裡的位元組片段拼回 mp4。
 * 片段是原檔的連續切割（檔名 `<mp4>.000`、`<mp4>.001`…），拼完的 SHA1 與原檔相同。
 * Git 部署已經帶著完整 mp4、沒有片段時，什麼都不做。
 * 試看影片在 public/preview-media/（middleware 要 kw_preview）。
 * 會考課 E01 正片在 public/huikao-media/，頁面直接播放，不進試看鎖。
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const jobs = [
  { name: "g7-3-1-p1-48cf375b.mp4", dir: "public/preview-media" },
  { name: "g7-3-2-p1-08012bcc.mp4", dir: "public/preview-media" },
  { name: "g8-4-3-p1-8a225c54.mp4", dir: "public/preview-media" },
  { name: "g9-3-1-p1-8f40dc21.mp4", dir: "public/preview-media" },
  { name: "e01-v7-ba84ddd6.mp4", dir: "public/huikao-media" },
];

for (const job of jobs) {
  const { name } = job;
  const out = path.join(root, job.dir, name);
  const partsDir = path.join(root, "preview-parts");
  const parts = existsSync(partsDir)
    ? readdirSync(partsDir)
        .filter((file) => file.startsWith(`${name}.`) && /^\d+$/.test(file.slice(name.length + 1)))
        .sort()
    : [];
  if (parts.length === 0) {
    if (!existsSync(out) || statSync(out).size === 0) {
      console.error(`assemble-preview-media: missing ${name}`);
      process.exit(1);
    }
    console.log(`assemble-preview-media: keep ${name}`);
    continue;
  }
  mkdirSync(path.dirname(out), { recursive: true });
  const tmp = `${out}.assembling`;
  writeFileSync(
    tmp,
    Buffer.concat(parts.map((file) => readFileSync(path.join(partsDir, file)))),
  );
  renameSync(tmp, out);
  console.log(`assemble-preview-media: wrote ${name} from ${parts.length} parts`);
}
