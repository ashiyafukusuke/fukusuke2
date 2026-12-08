import { NextResponse } from "next/server";
import { getSetting } from "@/lib/notify";
import { addDays, bookedFor, ensureTables, HORIZON, jstNow, kindsFor, QUICK_KEY, quickActive, strictActive } from "@/lib/yoyaku";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureTables();
    const now = jstNow();
    const pub = await getSetting("published_until");
    const max = addDays(now.date, HORIZON);
    const to = pub && pub < max ? pub : max;
    const kindOf = await kindsFor(now.date, to);
    const days: Record<string, string> = {};
    const nights: Record<string, number> = {}; // 夜の開始を早めた日
    for (let i = 0; i <= HORIZON; i++) {
      const d = addDays(now.date, i);
      if (d > to) break;
      const k = kindOf(d);
      if (k !== "closed") days[d] = k;
      const ns = kindOf.ns(d); if (ns != null) nights[d] = ns;
    }
    const booked = await bookedFor(now.date, to);
    const qv = await getSetting(QUICK_KEY);
    const quick = quickActive(qv, now), strict = strictActive(qv, now);
    return NextResponse.json({ today: now.date, nowMin: now.min, days, nights, booked, quick, strict });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "空き状況を読み込めませんでした。" }, { status: 500 });
  }
}
