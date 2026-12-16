import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { releaseTag } from "../../../lib/site-release";

export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) return new Response(null, { status: 503 });

  const expected = Buffer.from(`Bearer ${secret}`);
  const provided = Buffer.from(request.headers.get("authorization") ?? "");
  if (provided.length !== expected.length || !timingSafeEqual(provided, expected)) {
    return new Response(null, { status: 401 });
  }

  revalidateTag(releaseTag, { expire: 0 });
  return new Response(null, { status: 204 });
}
