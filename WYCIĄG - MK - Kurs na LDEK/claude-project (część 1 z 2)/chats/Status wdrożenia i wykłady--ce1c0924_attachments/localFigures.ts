// Ryciny z plikami w repo (schematy SVG z kompilatora slajdów, licencja own): render do WebP 1×/2× → bucket.
// DECYZJE 52: w tym etapie publikujemy to, co mamy; schematy własne bez pinezek idą od razu do „published”.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import type { SupabaseClient } from "@supabase/supabase-js";

const BUCKET = "podrecznik-ryciny";
const WIDTH_2X = 2400;

type Entry = { id: string; plik: string | null; licencja: string };

export async function uploadLocalFigures(admin: SupabaseClient, folder: string, opts: { publish: boolean; only?: RegExp }): Promise<string[]> {
  const dir = join("content", "ryciny", folder);
  const done: string[] = [];
  for (const name of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    const entry = JSON.parse(readFileSync(join(dir, name), "utf8")) as Entry;
    if (!entry.plik || !/\.svg$/i.test(entry.plik) || entry.licencja !== "own") continue;
    if (opts.only && !opts.only.test(entry.id)) continue;
    const file = join(dir, entry.plik);
    if (!existsSync(file)) continue;
    const svg = readFileSync(file);
    const twoX = await sharp(svg, { density: 300 }).resize({ width: WIDTH_2X, withoutEnlargement: false }).flatten({ background: "#ffffff" }).webp({ quality: 88 }).toBuffer();
    const meta = await sharp(twoX).metadata();
    const oneX = await sharp(twoX).resize({ width: WIDTH_2X / 2 }).webp({ quality: 85 }).toBuffer();
    const path = `${folder}/${entry.id}`;
    for (const [suffix, body] of [["@2x.webp", twoX], ["@1x.webp", oneX]] as const) {
      const { error } = await admin.storage.from(BUCKET).upload(`${path}${suffix}`, body, { contentType: "image/webp", upsert: true });
      if (error) throw new Error(`${entry.id}${suffix}: ${error.message}`);
    }
    const now = new Date().toISOString();
    const { error } = await admin.from("figures").update({
      storage_path: path, width: meta.width ?? null, height: meta.height ?? null, license: "own",
      status: opts.publish ? "published" : "draft", ...(opts.publish ? { published_at: now } : {}),
      content_hash: createHash("sha256").update(twoX).digest("hex"),
    }).eq("id", entry.id);
    if (error) throw new Error(`${entry.id}: ${error.message}`);
    done.push(entry.id);
  }
  return done;
}
