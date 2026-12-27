import { NextResponse } from "next/server";
import { readStoredObject } from "@/lib/storage";

export async function GET(
  _request: Request,
  context: { params: Promise<{ key: string[] }> },
) {
  const { key } = await context.params;
  const stored = await readStoredObject(key.join("/"));
  if (!stored) return new NextResponse("Not found", { status: 404 });
  return new NextResponse(new Uint8Array(stored.body), {
    headers: {
      "Content-Type": stored.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
