import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { ensureTables, sql } from "@/lib/yoyaku";
import { notifyFeedback } from "@/lib/notify";

export const dynamic = "force-dynamic";

// お客様の感想（お礼メールの専用リンクから）。名前は預からず、予約とだけ結びつける
const TOKEN = /^[A-Za-z0-9_-]{16,40}$/;

async function find(t: string | null) {
  if (!t || !TOKEN.test(t)) return null;
  const rows = await sql<{ id: string; date: string }>(`SELECT id, date FROM bookings WHERE fb_token = $1 AND status = 'confirmed'`, [t]);
  return rows[0] || null;
}

export async function GET(req: Request) {
  try {
    await ensureTables();
    const bk = await find(new URL(req.url).searchParams.get("t"));
    if (!bk) return NextResponse.json({ error: "このリンクは使えません。お手数ですが、お礼メールのリンクから開き直してください。" }, { status: 404 });
    const f = await sql<{ body: string; label: string | null; publish_ok: boolean }>(`SELECT body, label, publish_ok FROM feedback WHERE booking_id = $1`, [bk.id]);
    return NextResponse.json({ ok: true, date: bk.date, sent: f[0] || null });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "読み込めませんでした。時間をおいてお試しください。" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await ensureTables();
    const b = await req.json().catch(() => ({}));
    const bk = await find(typeof b.t === "string" ? b.t : null);
    if (!bk) return NextResponse.json({ error: "このリンクは使えません。お手数ですが、お礼メールのリンクから開き直してください。" }, { status: 404 });
    const body = String(b.body || "").replace(/\r\n/g, "\n").trim();
    const label = String(b.label || "").replace(/\s+/g, " ").trim();
    const publishOk = b.publish === true;
    if (!body) return NextResponse.json({ error: "感想を書いてください。" }, { status: 400 });
    if (body.length > 1000) return NextResponse.json({ error: "1000文字以内でお願いします。" }, { status: 400 });
    if (label.length > 20) return NextResponse.json({ error: "表示するお名前は20文字以内でお願いします。" }, { status: 400 });
    const before = await sql<{ body: string }>(`SELECT body FROM feedback WHERE booking_id = $1`, [bk.id]);
    // 書き直したときや、掲載をやめたときは、店主がもう一度確認するまでサイトから外す
    await sql(
      `INSERT INTO feedback (booking_id, body, label, publish_ok) VALUES ($1, $2, $3, $4)
       ON CONFLICT (booking_id) DO UPDATE SET body = EXCLUDED.body, label = EXCLUDED.label, publish_ok = EXCLUDED.publish_ok, updated_at = now(),
         published = CASE WHEN feedback.body = EXCLUDED.body AND feedback.label IS NOT DISTINCT FROM EXCLUDED.label AND EXCLUDED.publish_ok THEN feedback.published ELSE false END`,
      [bk.id, body, label || null, publishOk],
    );
    if (!before[0] || before[0].body !== body) await notifyFeedback(bk.date, body, label, publishOk);
    // 書き直し・掲載取りやめでサイトから外れた場合に、すぐ反映する
    revalidateTag("site-voices");
    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "送れませんでした。時間をおいてお試しください。" }, { status: 500 });
  }
}
