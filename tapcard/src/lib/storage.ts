import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { randomBytes } from "crypto";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_BYTES = 2 * 1024 * 1024;

export type StoredObject = {
  key: string;
  contentType: string;
};

function localRoot(): string {
  return path.join(process.cwd(), "storage", "uploads");
}

export function assertUpload(file: File): void {
  if (!ALLOWED_TYPES.has(file.type)) {
    throw new Error("Use a JPEG, PNG, or WebP image.");
  }
  if (file.size > MAX_BYTES) {
    throw new Error("Images must be 2 MB or smaller.");
  }
}

export async function storeUpload(
  file: File,
  folder: "avatar" | "banner",
): Promise<StoredObject> {
  assertUpload(file);
  const ext =
    file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const key = `${folder}/${randomBytes(12).toString("hex")}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  if (process.env.STORAGE_DRIVER === "s3") {
    throw new Error("S3 storage is not configured in this environment.");
  }

  const fullPath = path.join(localRoot(), key);
  await mkdir(path.dirname(fullPath), { recursive: true });
  await writeFile(fullPath, buffer);
  return { key, contentType: file.type };
}

export async function readStoredObject(
  key: string,
): Promise<{ body: Buffer; contentType: string } | null> {
  if (key.includes("..") || key.startsWith("/")) return null;
  try {
    const body = await readFile(path.join(localRoot(), key));
    const contentType = key.endsWith(".png")
      ? "image/png"
      : key.endsWith(".webp")
        ? "image/webp"
        : "image/jpeg";
    return { body, contentType };
  } catch {
    return null;
  }
}

export { mediaUrl } from "./media";
