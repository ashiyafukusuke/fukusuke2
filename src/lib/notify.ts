// 予約が確定したときの連絡：お客様への確認メール・店主へのメール・店主のスマホ通知（ntfy）
import { news } from "@/data/news";
import { randomBytes } from "node:crypto";
import { fmtDate, hm, kindsFor, manageUrl, MAX_CHANGES, site, sql, visitSummary } from "@/lib/yoyaku";

const OWNER = "fukusuke@itakimo.net";
// 店主への予約メールの送り先（届かなかったときの控えに Gmail にも送る）
const OWNER_TO = [OWNER, "snapcall.odds@gmail.com"];
const FROM = "足つぼ専門店 イタキモ <yoyaku@itakimo.net>";
const ADDRESS = "〒202-0001 東京都西東京市ひばりが丘3丁目2-51 HIBARIDO 2F R-09";
const MAP_URL = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("東京都西東京市ひばりが丘3丁目2-51 HIBARIDO");
const ROUTE_VIDEO = "https://www.itakimo.net/videos/access-route.mp4";
const SHOP_TEL = "080-6264-6460";
// 場所の案内（住所・地図・建物の中の道順）
const PLACE = [
  `場所：${ADDRESS}`,
  `地図：${MAP_URL}`,
  ``,
  `■ お店までの道順`,
  `当店は「HIBARIDO」という施設の2階にある小さなサロンです。看板やウインドウサインは出していないため、初めての方は少しわかりにくいかもしれません。以下の順でお越しください。`,
  `・HIBARIDOの入り口から入り、右手奥の階段で2階へ`,
  `・2階の入り口ドアを入って右側のお部屋（R-09）がイタキモです`,
  `入り口からの道順の動画（約25秒）：${ROUTE_VIDEO}`,
  `場所がわかりにくい場合は、遠慮なくお電話ください（${SHOP_TEL}）。`,
  `お手洗いは、HIBARIDO 1階の共用トイレをご利用ください。`,
];

type Row = Record<string, string | null>;

async function withTimeout<T>(p: Promise<T>, ms = 8000): Promise<T | null> {
  return Promise.race([p, new Promise<null>((r) => setTimeout(() => r(null), ms))]);
}

async function sendMail(to: string | string[], subject: string, text: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, to: Array.isArray(to) ? to : [to], reply_to: OWNER, subject, text }),
  });
  if (!res.ok) console.error("mail error", res.status, await res.text());
  return res.ok;
}

export async function getSetting(key: string) {
  await sql(`CREATE TABLE IF NOT EXISTS settings (key text PRIMARY KEY, value text)`);
  const r = await sql<{ value: string }>(`SELECT value FROM settings WHERE key = $1`, [key]);
  return r[0]?.value || "";
}
// 一度も保存していない設定は null（初期値を使うため）
export async function getSettingRaw(key: string) {
  await sql(`CREATE TABLE IF NOT EXISTS settings (key text PRIMARY KEY, value text)`);
  const r = await sql<{ value: string | null }>(`SELECT value FROM settings WHERE key = $1`, [key]);
  return r.length ? r[0].value ?? "" : null;
}
// お礼メールに入れる「今週のひとこと」と「セルフケア」（管理画面で書き換える）
export const THANKS_NOTE_DEFAULT = "雨の日が多く、寒暖差もある一週間です。体調を崩しやすい時期なので、どうぞご自愛ください。";
export const THANKS_CARE_DEFAULT = "お風呂上がりや寝る前に、足の指を一本ずつ、ゆっくり回してみてください。施術のあとの軽さを思い出すきっかけになると思います。";
export async function thanksTexts() {
  const n = await getSettingRaw("thanks_note"), c = await getSettingRaw("thanks_care");
  return { note: n === null ? THANKS_NOTE_DEFAULT : n, care: c === null ? THANKS_CARE_DEFAULT : c };
}
export async function setSetting(key: string, value: string) {
  await sql(`CREATE TABLE IF NOT EXISTS settings (key text PRIMARY KEY, value text)`);
  await sql(`INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`, [key, value]);
}

export async function push(topic: string, title: string, message: string, click?: string) {
  if (!/^[A-Za-z0-9_-]{8,64}$/.test(topic)) return false;
  const res = await fetch("https://ntfy.sh/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic, title, message, tags: ["foot"], priority: 4, ...(click ? { click } : {}) }),
  });
  if (!res.ok) console.error("ntfy error", res.status, await res.text());
  return res.ok;
}

function details(r: Row) {
  const min = r.course === "c90" ? 90 : r.course === "c40" ? 40 : 60;
  return {
    when: `${fmtDate(r.date!)} ${hm(Number(r.start_min))}〜${hm(Number(r.end_min))}`,
    short: `${fmtDate(r.date!)} ${hm(Number(r.start_min))}`,
    course: `${min}分コース（${r.visit === "first" ? "はじめて" : "2回目以降"}）`,
    min,
    pay: r.pay === "card" ? "事前決済（お支払い済み）" : "当日、お店でお支払い",
    total: `¥${Number(r.total).toLocaleString("ja-JP")}`,
    no: String(r.id || "").slice(0, 6).toUpperCase(),
  };
}

// 確定した予約について、まだ連絡していなければ一度だけ連絡する
export async function notifyConfirmed(id: string, origin: string, opts: { customerOnly?: boolean } = {}) {
  try {
    await sql(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS notified_at timestamptz`);
    const rows = await sql<Row>(
      `UPDATE bookings SET notified_at = now() WHERE id = $1 AND status = 'confirmed' AND notified_at IS NULL RETURNING *`,
      [id],
    );
    const r = rows[0];
    if (!r) return;
    const d = details(r);
    const tasks: Promise<unknown>[] = [];

    const night = (await kindsFor(r.date!, r.date!))(r.date!) === "night";
    if (r.mail) {
      const first = r.visit === "first";
      const text = [
        `${r.name} 様`,
        ``,
        `足つぼ専門店イタキモです。ご予約ありがとうございます。`,
        `以下の内容で承りました。`,
        ``,
        `予約番号：${d.no}`,
        `日時：${d.when}`,
        `コース：${d.course}`,
        first ? `左足トライアル：対象（片足で合わないと感じたら、そこで終了します。お代は頂きません）` : null,
        `お支払い：${d.pay}`,
        `金額：${d.total}`,
        ``,
        ...PLACE,
        ``,
        `到着は5分前ごろを目安にお越しください。`,
        ``,
        `■ ご予約について`,
        `・遅れても、終了時間は変わりません。`,
        `・キャンセル料は頂きません。無断キャンセルの方からは、以降のご予約をお受けしていません。`,
        night ? `・夜の特別枠の日は、日中、別のお店で施術をしてから電車で向かいます。電車の運休や大きな遅れで、開始が遅れたり、当店からキャンセルや変更をお願いしたりすることがあります。` : null,
        `・施術者の体調不良などで当店からキャンセルをお願いした場合は、次回の施術を無料にすることを原則とします（事前決済の分は全額お返しします）。当店からの日時の変更は、変更の幅などを考えて、その都度ご相談のうえ対応します（お手続きの方法は、その際に福助から直接お伝えします）。`,
        `・前日の23:59までは、下のリンクからご自分で日時の変更（${MAX_CHANGES}回まで）とキャンセルができます。`,
        `　${manageUrl(origin, r.token)}`,
        `・コース（60分・90分）を変えたい場合は、一度キャンセルしてから、改めてご予約ください。同じ日のうちに取り直せば、キャンセルの回数には数えません。`,
        `・当日の変更・キャンセルは、このメールへの返信、LINE、Instagram DM、サイトのお問い合わせフォームからご連絡ください。`,
        ``,
        `営業日やイタキモからのお知らせなどは、LINE公式アカウントでお届けしています。こちらからの配信頻度は週に1〜2回程度です。`,
        `https://line.me/R/ti/p/@771rbwog`,
        ``,
        `当日お会いできるのを楽しみにしています。`,
        ``,
        `足つぼ専門店 イタキモ　福助`,
        `https://www.itakimo.net/`,
      ].filter((l) => l !== null).join("\n");
      tasks.push(sendMail(r.mail, `【イタキモ】ご予約を承りました（${d.short}）`, text));
    }

    if (opts.customerOnly) { await withTimeout(Promise.allSettled(tasks)); return; }
    let answers: Record<string, string> = {};
    try { answers = JSON.parse(r.answers || "{}"); } catch {}
    // 電話番号で照合した、これまでの来店
    const past = r.tel ? await sql<{ date: string; name: string | null }>(
      `SELECT date, name FROM bookings WHERE tel = $1 AND status = 'confirmed' AND id <> $2 AND date < $3`, [r.tel, r.id, r.date]) : [];
    const h = visitSummary(past, r.date!, r.name);
    const ago = (n: number) => (n >= 60 ? `約${Math.round(n / 30)}か月ぶり` : `${n}日ぶり`);
    const ownerText = [
      `新しいご予約が入りました。`,
      ``,
      `予約番号：${d.no}`,
      `日時：${d.when}`,
      `コース：${d.course}`,
      `お支払い：${d.pay}　${d.total}`,
      `ご予約名：${r.name} 様`,
      `電話：${r.tel || "なし"}`,
      h ? `これまでの来店：${h.count}回（前回 ${fmtDate(h.last)}・${ago(h.gap)}）` : r.tel ? `これまでの来店：なし（電話番号で照合）` : null,
      h && h.names.length ? `以前のご予約名：${h.names.join("、")}` : null,
      `メール：${r.mail || "なし"}`,
      answers.first ? `足つぼ専門店は初めて：${answers.first}` : null,
      answers.hurt ? `けが・痛み・腫れ：${answers.hurt}` : null,
      answers.stay ? `施術中の会話：${answers.stay}` : null,
      r.memo ? `気になっていること：${r.memo}` : null,
      r.source ? `経由：${r.source}` : null,
      ``,
      `管理画面：${site(origin)}/yoyaku/admin`,
    ].filter((l) => l !== null).join("\n");
    tasks.push(sendMail(OWNER_TO, `【予約】${d.short} ${d.min}分 ${r.name} 様`, ownerText));

    const topic = await getSetting("ntfy_topic");
    if (topic) tasks.push(push(topic, "イタキモ 予約が入りました", `${d.short}　${d.min}分　${r.pay === "card" ? "事前決済" : "当日払い"}${h ? `　${h.count + 1}回目・${ago(h.gap)}` : ""}`, `${site(origin)}/yoyaku/admin`));

    await withTimeout(Promise.allSettled(tasks));
  } catch (e) {
    console.error("notify error", e);
  }
}

// 前日のリマインドメール
export async function sendReminder(id: string, origin: string) {
  try {
    const rows = await sql<Row>(`SELECT * FROM bookings WHERE id = $1 AND status = 'confirmed'`, [id]);
    const r = rows[0];
    if (!r || !r.mail) return;
    const d = details(r);
    const text = [
      `${r.name} 様`,
      ``,
      `足つぼ専門店イタキモです。明日のご予約のご案内です。`,
      ``,
      `予約番号：${d.no}`,
      `日時：${d.when}`,
      `コース：${d.course}`,
      `お支払い：${d.pay}`,
      `金額：${d.total}`,
      ``,
      ...PLACE,
      ``,
      `到着は5分前ごろを目安にお越しください。遅れた場合も、終了時間は変わりません。`,
      ``,
      `本日23:59までは、こちらからご自分で変更・キャンセルができます。`,
      manageUrl(origin, r.token),
      `明日になってからは、このメールへの返信でお知らせください。キャンセル料は頂きません。`,
      ``,
      `足つぼ専門店 イタキモ　福助`,
      `https://www.itakimo.net/`,
    ].join("\n");
    await withTimeout(sendMail(r.mail, `【イタキモ】明日のご予約のご案内（${d.short}）`, text));
  } catch (e) {
    console.error("reminder error", e);
  }
}

// お客様が自分で変更・キャンセルしたときの連絡
// by = "shop" は、お客様からの連絡を受けて店主が管理画面で取り消したとき（店主への連絡は送らない）
export async function notifyChange(id: string, origin: string, kind: "change" | "cancel", before: string, refund: number, by: "customer" | "shop" = "customer") {
  try {
    const rows = await sql<Row>(`SELECT * FROM bookings WHERE id = $1`, [id]);
    const r = rows[0];
    if (!r) return;
    const d = details(r);
    const tasks: Promise<unknown>[] = [];
    const refundLine = refund > 0 ? `返金：¥${refund.toLocaleString("ja-JP")}（返金の手続きは済んでいます。カードの明細に表示されるまでは、カード会社側の処理で通常5〜10営業日ほどかかります）` : null;
    if (r.mail) {
      const text = (kind === "change"
        ? [`${r.name} 様`, ``, `足つぼ専門店イタキモです。ご予約の日時を変更しました。`, ``, `予約番号：${d.no}`, `変更前：${before}`, `変更後：${d.when}`, `コース：${d.course}`, `お支払い：${d.pay}`, `金額：${d.total}`, refundLine,
           ``, ...PLACE, ``, `到着は5分前ごろを目安にお越しください。`, ``, `変更・キャンセル：${manageUrl(origin, r.token)}`, ``, `足つぼ専門店 イタキモ　福助`]
        : [`${r.name} 様`, ``, by === "shop" ? `足つぼ専門店イタキモです。ご連絡いただいたご予約のキャンセルを承りました。` : `足つぼ専門店イタキモです。ご予約のキャンセルを承りました。`, ``, `予約番号：${d.no}`, `日時：${before}`, refundLine, ``, `またのご予約をお待ちしています。`, ``, `足つぼ専門店 イタキモ　福助`, `https://www.itakimo.net/`]
      ).filter((l) => l !== null).join("\n");
      tasks.push(sendMail(r.mail, kind === "change" ? `【イタキモ】ご予約の日時を変更しました（${d.short}）` : `【イタキモ】ご予約のキャンセルを承りました`, text));
    }
    if (by === "shop") { await withTimeout(Promise.allSettled(tasks)); return; }
    const ownerText = [
      kind === "change" ? `お客様がご予約の日時を変更しました。` : `お客様がご予約をキャンセルしました。`,
      ``,
      `ご予約名：${r.name} 様（予約番号 ${d.no}）`,
      kind === "change" ? `変更前：${before}` : `日時：${before}`,
      kind === "change" ? `変更後：${d.when}` : null,
      `コース：${d.course}`,
      kind === "change" ? `金額：${d.total}（${d.pay}）` : null,
      refundLine,
      kind === "change" ? `変更回数：${r.change_count}回目` : null,
      ``,
      `管理画面：${site(origin)}/yoyaku/admin`,
    ].filter((l) => l !== null).join("\n");
    tasks.push(sendMail(OWNER_TO, kind === "change" ? `【予約変更】${before} → ${d.short} ${r.name} 様` : `【キャンセル】${before} ${r.name} 様`, ownerText));
    const topic = await getSetting("ntfy_topic");
    if (topic) tasks.push(push(topic, kind === "change" ? "イタキモ 予約の変更" : "イタキモ キャンセル", kind === "change" ? `${before} → ${d.short}` : `${before}　${d.min}分`, `${site(origin)}/yoyaku/admin`));
    await withTimeout(Promise.allSettled(tasks));
  } catch (e) {
    console.error("notifyChange error", e);
  }
}

// Google クチコミを書けるページ（Googleビジネスプロフィールの「クチコミを依頼」のリンクに差し替え可）
const REVIEW_URL = "https://g.page/r/CaoAg3nozhsxEAE/review";
// 名前を出さずに感想を書けるページ（イタキモのサイト内）
const FEEDBACK_URL = "https://www.itakimo.net/kansou";

// ご来店の翌日に送るお礼のメール（初めての方も2回目以降の方も同じ形。クチコミはお願いせず、リンクを並べるだけ）
export async function sendThanks(id: string) {
  try {
    const rows = await sql<Row>(`SELECT * FROM bookings WHERE id = $1 AND status = 'confirmed'`, [id]);
    const r = rows[0];
    if (!r || !r.mail) return;
    // 名前を出さずに感想を書ける専用リンク（予約ごとに1つ）
    let fb = r.fb_token;
    if (!fb) {
      fb = randomBytes(18).toString("base64url");
      await sql(`UPDATE bookings SET fb_token = $2 WHERE id = $1 AND fb_token IS NULL`, [id, fb]);
      const again = await sql<{ fb_token: string | null }>(`SELECT fb_token FROM bookings WHERE id = $1`, [id]);
      fb = again[0]?.fb_token || fb;
    }
    const repeat = r.visit !== "first";
    const { note, care } = await thanksTexts();
    const latest = news[0];
    const text = [
      `${r.name} 様`,
      ``,
      `足つぼ専門店イタキモの福助です。`,
      repeat ? `昨日も足を運んでいただき、ありがとうございました。` : `昨日はご来店いただき、ありがとうございました。`,
      ``,
      `その後、足の具合はいかがでしょうか。`,
      `気になることがあれば、このメールへの返信でいつでも教えてください。`,
      ...(note.trim() ? [``, note.trim()] : []),
      ...(care.trim() ? [``, `【セルフケア】`, care.trim()] : []),
      ``,
      `またお会いできる日を、楽しみにしています。`,
      ``,
      `――――――――――`,
      ...(latest ? [`■ お知らせ`, latest.title, `https://www.itakimo.net/news#${latest.id}`, ``] : []),
      `■ 営業スケジュール`,
      `https://www.itakimo.net/first#calendar`,
      ``,
      `■ どれくらいの頻度で通えばいい？`,
      `https://www.itakimo.net/hindo`,
      ``,
      `■ ご意見・ご感想（お名前を出さずに送れます）`,
      `${FEEDBACK_URL}?t=${fb}`,
      ``,
      `■ Googleのクチコミ`,
      REVIEW_URL,
      ``,
      `■ 直接のお問い合わせ`,
      `このメールへの返信、または fukusuke@itakimo.net`,
      ``,
      `■ LINE公式アカウント`,
      `営業日やお知らせを配信しています。LINEのチャット機能で、ご要望や変更のご依頼、予約の調整なども承ります。`,
      `https://line.me/R/ti/p/@771rbwog`,
      `――――――――――`,
      `足つぼ専門店 イタキモ　福助`,
      `西東京市ひばりが丘 HIBARIDO 2F R-09`,
      `TEL ${SHOP_TEL}`,
      `https://www.itakimo.net/`,
    ].join("\n");
    await withTimeout(sendMail(r.mail, repeat ? `【イタキモ】昨日もありがとうございました` : `【イタキモ】昨日はありがとうございました`, text));
  } catch (e) {
    console.error("thanks error", e);
  }
}

// 感想が届いたときの店主への連絡（スマホ通知は中身を載せない。メールには本文を載せる）
export async function notifyFeedback(date: string, body: string, label: string, publishOk: boolean) {
  try {
    const topic = await getSetting("ntfy_topic");
    const tasks: Promise<unknown>[] = [
      sendMail(OWNER_TO, `【イタキモ】お客様から感想が届きました`, [
        `${fmtDate(date)}にご来店のお客様から、感想が届きました。`,
        ``,
        `掲載：${publishOk ? "掲載してよい" : "店主だけが読む"}`,
        `お名前の表示：${label || "（なし）"}`,
        ``,
        body,
        ``,
        `管理画面で確認：https://www.itakimo.net/yoyaku/admin`,
      ].join("\n")),
    ];
    if (topic) tasks.push(push(topic, "イタキモ 感想が届きました", `${fmtDate(date)}にご来店のお客様`, "https://www.itakimo.net/yoyaku/admin"));
    await withTimeout(Promise.allSettled(tasks));
  } catch (e) {
    console.error("notifyFeedback error", e);
  }
}
