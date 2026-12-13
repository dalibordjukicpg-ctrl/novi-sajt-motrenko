import fs from "fs";
import os from "os";
import path from "path";

/**
 * Gdje se čuvaju slike uploadovane iz admina.
 *
 * Na Hostingeru se svaki deploy raspakuje na novo mjesto, pa folder pored sajta
 * ("../private/uploads") nije trajan — slike bi nestajale nakon deploya.
 * Zato je u produkciji glavni folder u home folderu naloga (~/hrc-uploads),
 * koji deploy ne dira. MEDIA_UPLOADS_DIR (env) ima prednost ako je postavljen.
 */
let cachedRoot: string | null = null;

function isWritableDir(dir: string): boolean {
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.accessSync(dir, fs.constants.W_OK);
    return true;
  } catch {
    return false;
  }
}

/** Stari produkcijski folder (pored deploya) — čita se samo kao rezerva. */
function legacyProductionDir(): string {
  return path.join(process.cwd(), "..", "private", "uploads");
}

function publicUploadsDir(): string {
  return path.join(process.cwd(), "public", "uploads");
}

export function getUploadsRootDir(): string {
  if (cachedRoot) return cachedRoot;

  const env = process.env.MEDIA_UPLOADS_DIR?.trim();
  if (env) {
    cachedRoot = path.isAbsolute(env) ? env : path.join(process.cwd(), env);
    return cachedRoot;
  }

  if (process.env.NODE_ENV === "production") {
    const home = os.homedir();
    const persistent = home && home !== "/" ? path.join(home, "hrc-uploads") : "";
    cachedRoot = persistent && isWritableDir(persistent) ? persistent : legacyProductionDir();
    return cachedRoot;
  }

  cachedRoot = publicUploadsDir();
  return cachedRoot;
}

function relFromStorageKey(storageKey: string): string[] | null {
  const k = storageKey.trim().replace(/^\/+/, "").replace(/\\/g, "/");
  if (!k || k.includes("..") || /^https?:\/\//i.test(k)) return null;
  if (!k.startsWith("uploads/")) return null;
  const rel = k.slice("uploads/".length);
  if (!rel) return null;
  return rel.split("/");
}

/** Putanja za UPIS (i brisanje) — uvijek glavni folder. */
export function localUploadAbsPathFromStorageKey(storageKey: string): string | null {
  const parts = relFromStorageKey(storageKey);
  if (!parts) return null;
  return path.join(getUploadsRootDir(), ...parts);
}

/**
 * Putanja za ČITANJE: glavni folder, pa stari folder pored deploya, pa public/uploads.
 * Vraća i da li je fajl nađen van glavnog foldera (da se može prekopirati u njega).
 */
export function findUploadAbsPath(
  storageKey: string,
): { abs: string; fromFallback: boolean; primaryAbs: string } | null {
  const parts = relFromStorageKey(storageKey);
  if (!parts) return null;
  const primaryAbs = path.join(getUploadsRootDir(), ...parts);
  const dirs = [getUploadsRootDir(), legacyProductionDir(), publicUploadsDir()];
  const seen = new Set<string>();
  for (const dir of dirs) {
    if (seen.has(dir)) continue;
    seen.add(dir);
    const abs = path.join(dir, ...parts);
    if (fs.existsSync(abs)) {
      return { abs, fromFallback: abs !== primaryAbs, primaryAbs };
    }
  }
  return null;
}

export function ensureUploadsRootDir(): string {
  const root = getUploadsRootDir();
  fs.mkdirSync(root, { recursive: true });
  return root;
}
