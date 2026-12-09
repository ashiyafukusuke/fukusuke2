import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav, FooterNav } from "@/components/site/SiteNav";
import { BusinessCalendar } from "@/components/site/BusinessCalendar";

// 営業カレンダーの「終わった月」を外すため、1時間ごとに作り直す
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "初めての方へ｜足つぼ専門店 イタキモ",
  description: "足つぼ専門店イタキモにご予約の前に。左足トライアル、ご予約のルール、服装、営業日、アクセスをまとめています。",
  alternates: {
    canonical: "/first",
  },
  openGraph: {
    title: "初めての方へ｜足つぼ専門店 イタキモ",
    description: "足つぼ専門店イタキモにご予約の前に。左足トライアル、ご予約のルール、服装、営業日、アクセスをまとめています。",
    url: "https://www.itakimo.net/first",
    siteName: "足つぼ専門店 イタキモ",
    locale: "ja_JP",
    type: "article",
    images: [
      {
        url: "https://www.itakimo.net/og-image.png?v=4",
        width: 1200,
        height: 630,
        alt: "足つぼ専門店 イタキモ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "初めての方へ｜足つぼ専門店 イタキモ",
    description: "足つぼ専門店イタキモにご予約の前に。左足トライアル、ご予約のルール、服装、営業日、アクセスをまとめています。",
    images: ["https://www.itakimo.net/og-image.png?v=4"],
  },
};

export default function FirstPage() {
  return (
    <div style={{ background: "#fefdfa", color: "#1a1a1a", fontFamily: "'Noto Sans JP', system-ui, sans-serif", fontSize: "15px", lineHeight: "1.85", letterSpacing: "0.04em" }}>
      {/* ヘッダー（上部固定） */}
      <header style={{ position: "sticky", top: 0, zIndex: 20, background: "#fefdfa", borderBottom: "1px solid #ebe9e4" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", textDecoration: "none", color: "#1a1a1a", minHeight: "44px" }}>
            <img src="/logo/logo-horizontal-web.svg" alt="足つぼ専門店 イタキモ" style={{ display: "block", height: "48px", width: "auto" }} />
          </Link>
          <SiteNav current="first" />
        </div>
      </header>

      {/* 見出しと写真 */}
      <section style={{ position: "relative", overflow: "hidden" }}>
        <img src="/logo/mark.svg" alt="" style={{ position: "absolute", right: "-60px", top: "24px", width: "380px", maxWidth: "70%", height: "auto", opacity: 0.09, pointerEvents: "none" }} />
        <div style={{ position: "relative", maxWidth: "1200px", margin: "0 auto", padding: "52px 24px 8px" }}>
          <p style={{ margin: "0 0 6px", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "17px", color: "#9b321f" }}>For first-timers</p>
          <h1 style={{ margin: "0 0 16px", fontFamily: "'Shippori Mincho', serif", fontWeight: 500, fontSize: "clamp(30px, 4.4vw, 44px)", letterSpacing: "0.1em" }}>初めての方へ</h1>
          <p style={{ margin: 0, color: "#3d3a34" }}>ご予約の前に知っておいていただきたいことを、まとめました。</p>
          {/* 先に結論（料金・左足トライアル・予約） */}
          <div style={{ marginTop: "24px", maxWidth: "720px", padding: "18px 20px", background: "#f8f6f1", border: "1px solid #ebe9e4", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "14px 24px" }}>
            <div style={{ minWidth: 0 }}>
              <p style={{ margin: "0 0 4px", fontSize: "14px", fontWeight: 700 }}>初回　60分 6,500円／90分 9,000円</p>
              <p style={{ margin: 0, fontSize: "13px", color: "#3d3a34" }}>合わなければ、左足が終わった時点で終了。お代は頂きません。</p>
            </div>
            <a href="/yoyaku" style={{ background: "#9b321f", color: "#ffffff", textDecoration: "none", padding: "12px 28px", borderRadius: "3px", fontWeight: 500, fontSize: "14px", letterSpacing: "0.1em", minHeight: "44px", display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box" }}>空き時間を見る</a>
          </div>
          <div style={{ marginTop: "28px", maxWidth: "420px" }}>
            <figure style={{ margin: 0 }}>
              <img src="/images/first-chair.jpg" alt="濃いグレーのカバーをかけたリクライニングチェア。クッションの前に、白いバクのぬいぐるみ" style={{ display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", background: "#f1efea" }} />
              <figcaption style={{ marginTop: "8px", fontSize: "12px", color: "#5c5c5c" }}>施術はこのチェアに座ったまま受けていただきます。</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ご来店の前に */}
      <section id="first" style={{ borderBottom: "1px solid #ebe9e4" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px", display: "flex", flexWrap: "wrap", gap: "40px 48px" }}>
          <div style={{ flex: "1 1 260px", minWidth: 0 }}>
            <p style={{ margin: "0 0 6px", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "17px", color: "#9b321f" }}>Before your visit</p>
            <h2 style={{ margin: 0, fontFamily: "'Shippori Mincho', serif", fontWeight: 500, fontSize: "clamp(24px, 3vw, 30px)", letterSpacing: "0.1em" }}>ご来店の前に</h2>
          </div>
          <div style={{ flex: "3 1 640px", minWidth: 0 }}>
            <div style={{ paddingBottom: "32px", marginBottom: "32px", borderBottom: "1px solid #ebe9e4" }}>
              <h3 style={{ margin: "0 0 8px", fontFamily: "'Shippori Mincho', serif", fontWeight: 600, fontSize: "22px", letterSpacing: "0.08em" }}>左足が終わったら、続けるかどうか決めてください。</h3>
              <p style={{ margin: "0 0 10px", fontSize: "12px", color: "#5c5c5c" }}>左足トライアル（初めての方の60分・90分枠が対象）</p>
              <p style={{ margin: 0, fontSize: "14px", color: "#3d3a34" }}>初めての方には、施術の前にこの制度のことを必ずお伝えしています。まず左足から始めて、右足に進む前に「このまま右もやっていいですか？」と、こちらからお聞きします。合わないと感じたら、そこで終わりにして大丈夫です。お代は頂きません。</p>
              <dl data-ga-view="first_view_price" style={{ margin: "20px 0 0", display: "grid", gridTemplateColumns: "auto 1fr", gap: "6px 20px", fontSize: "14px", alignItems: "baseline", maxWidth: "360px" }}>
                <dt style={{ gridColumn: "1 / -1", fontSize: "13px", fontWeight: 700, marginBottom: "2px" }}>初回の料金</dt>
                <dt>60分</dt>
                <dd style={{ margin: 0 }}>6,500円<span style={{ fontSize: "12px", color: "#5c5c5c", marginLeft: "8px" }}>左足トライアル対象</span></dd>
                <dt>90分</dt>
                <dd style={{ margin: 0 }}>9,000円<span style={{ fontSize: "12px", color: "#5c5c5c", marginLeft: "8px" }}>左足トライアル対象</span></dd>
              </dl>
              <p style={{ margin: "10px 0 0", fontSize: "12px", color: "#5c5c5c" }}>2回目以降の料金は<a href="/#menu" style={{ color: "#9b321f" }}>メニュー・料金</a>へ</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "28px 40px" }}>
              <div>
                <h3 style={{ margin: "0 0 6px", fontSize: "14px", fontWeight: 700 }}>強さは、いつでも調整できます</h3>
                <p style={{ margin: 0, fontSize: "13px", color: "#3d3a34" }}>強く押すほど深く届くわけではありません。筋肉が圧に慣れてきたとき、はじめて指は奥に入っていきます。「もう少し強く」「弱めに」は、遠慮なくお伝えください。</p>
              </div>
              <div>
                <h3 style={{ margin: "0 0 6px", fontSize: "14px", fontWeight: 700 }}>服装は、そのままでも大丈夫です</h3>
                <p style={{ margin: 0, fontSize: "13px", color: "#3d3a34" }}>膝まわり（膝上・膝裏）までクリームを使います。膝上までめくれない服装の場合は、ハーフパンツをご用意しています。ひざ掛けもお使いいただけます。</p>
              </div>
              <div>
                <h3 style={{ margin: "0 0 6px", fontSize: "14px", fontWeight: 700 }}>到着は5分前ごろに</h3>
                <p style={{ margin: 0, fontSize: "13px", color: "#3d3a34" }}>5分前からお迎えできるよう準備しています。一人で営業しているため、前のご予約が続いているときは、早く着くとお待たせする時間が長くなってしまいます。時間まで建物の中でお待ちいただくこともできますが、施設内はほとんどがレンタルワークスペースで、お待ちいただける場所は限られています。あまりくつろげる場所ではないので、早く着いた場合は、近くで少し時間を調整してからお越しいただくのがおすすめです。お手洗いは、HIBARIDO 1階の共用トイレをご利用ください。</p>
              </div>
              <div>
                <h3 style={{ margin: "0 0 6px", fontSize: "14px", fontWeight: 700 }}>妊娠中の方・お子さま</h3>
                <p style={{ margin: 0, fontSize: "13px", color: "#3d3a34" }}>妊娠中の方は、安定期に入っていればお受けしています。お子さまのご利用は、事前にご相談ください。</p>
              </div>
            </div>
            <div className="room" style={{ marginTop: "36px", paddingTop: "32px", borderTop: "1px solid #ebe9e4", display: "flex", flexWrap: "wrap", gap: "20px 32px", alignItems: "flex-start" }}>
              <img src="/images/room-door.jpg" alt="入口から見た個室。正面に黒いカーテンとリクライニングチェア、左にショップカードとタイマーを置いた木の棚" loading="lazy" style={{ flex: "0 1 280px", width: "100%", maxWidth: "280px", height: "auto", display: "block", borderRadius: "2px", background: "#f1efea" }} />
              <div style={{ flex: "1 1 260px", minWidth: 0 }}>
                <h3 style={{ margin: "0 0 8px", fontSize: "14px", fontWeight: 700 }}>小さな個室で、ひとりでやっています</h3>
                <p style={{ margin: 0, fontSize: "13px", color: "#3d3a34" }}>R-09のドアを開けると、このお部屋です。3.4㎡ほどの小さな個室で、施術者の福助がひとりで営業しています。リクライニングチェアに座ったまま受けていただき、ご予約の時間中は貸切です。他のお客様と顔を合わせることはありません。</p>
              </div>
            </div>
            <p style={{ margin: "32px 0 0", fontSize: "12px", color: "#5c5c5c" }}>足の硬さや左右の違いなど、気づいたことは施術中にお伝えします。痛みやしびれが続く場合は、整形外科（足の外科）の受診をおすすめします。</p>
          </div>
        </div>
      </section>

      {/* ご予約のルール */}
      <section id="rules" style={{ borderBottom: "1px solid #ebe9e4", background: "#f8f6f1" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "56px 24px", display: "flex", flexWrap: "wrap", gap: "32px 48px" }}>
          <div style={{ flex: "1 1 260px", minWidth: 0 }}>
            <p style={{ margin: "0 0 6px", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "17px", color: "#9b321f" }}>Rules</p>
            <h2 style={{ margin: "0 0 12px", fontFamily: "'Shippori Mincho', serif", fontWeight: 500, fontSize: "clamp(24px, 3vw, 30px)", letterSpacing: "0.1em" }}>ご予約のルール</h2>
            <p style={{ margin: 0, fontSize: "13px", color: "#3d3a34" }}>限られた枠を大切にしたいので、先にお伝えしておきます。お互いの時間を誠実に扱うためのお約束です。</p>
          </div>
          <div style={{ flex: "3 1 640px", minWidth: 0 }}>
            <ol className="rules">
              <li><div><strong>遅れても、終了時間は変わりません。</strong><span>施術・お着替え・お会計まで、ご予約の枠の中で終わります。遅れそうなときも、焦らず安全第一でお越しください。到着は5分前ごろが目安です。</span></div></li>
              <li><div><strong>キャンセル料は頂きません。</strong><span>ただし、無断キャンセルの方からは、以降のご予約をお受けしていません。直前のキャンセルが続く場合も、お受けしないことがあります。体調やご家族の事情、足のけがなどでのキャンセルは、ご連絡があれば対象にしません。</span></div></li>
              <li><div><strong>当店の都合でキャンセルをお願いしたときは、次回を無料にします。</strong><span>施術者の体調不良や、夜の特別枠での電車の運休・大きな遅れなどの場合です。お客様にだけキャンセルの決まりがあるのは公平ではないので、当店の都合の場合にも決まりを設けています。</span></div></li>
              <li><div><strong>変更・キャンセルの方法</strong><span>ご予約日の前日までは、確認メールの専用リンクからご自身でできます。それ以外は、メール（<a href="mailto:fukusuke@itakimo.net" style={{ color: "#3d3a34" }}>fukusuke@itakimo.net</a>）・<a href="https://line.me/R/ti/p/@771rbwog" style={{ color: "#3d3a34" }}>LINE</a>・Instagram DM・<a href="https://itakimo-hibarigaoka.stores.jp/reserve/itakimo_hibarigaoka/contact" style={{ color: "#3d3a34" }}>お問い合わせフォーム</a>からご連絡ください。細かい条件は、ご予約の画面でご案内しています。</span></div></li>
            </ol>
            <p style={{ margin: "14px 0 0", fontSize: "12px", color: "#5c5c5c" }}>ルールを決めている理由は、<Link href="/stance" style={{ color: "#9b321f" }}>イタキモの考え方</Link>に書いています。</p>
          </div>
        </div>
      </section>

      {/* 営業日・アクセス */}
      <section id="hours" style={{ borderBottom: "1px solid #ebe9e4" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px", display: "flex", flexWrap: "wrap", gap: "56px 64px" }}>
          <div style={{ flex: "1 1 420px", minWidth: 0 }}>
            <p style={{ margin: "0 0 6px", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "17px", color: "#9b321f" }}>Hours</p>
            <h2 style={{ margin: "0 0 24px", fontFamily: "'Shippori Mincho', serif", fontWeight: 500, fontSize: "clamp(24px, 3vw, 30px)", letterSpacing: "0.1em" }}>営業日</h2>
            <dl style={{ margin: "0 0 24px", display: "grid", gridTemplateColumns: "auto 1fr", gap: "10px 24px", fontSize: "14px", alignItems: "baseline" }}>
              <dt style={{ fontWeight: 700 }}>通しの日</dt>
              <dd style={{ margin: 0 }}><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px" }}>6:30 – 22:40</span><span style={{ fontSize: "12px", color: "#5c5c5c", marginLeft: "12px" }}>主に水・木。日にちはカレンダーで</span></dd>
              <dt style={{ fontWeight: 700 }}>それ以外の日</dt>
              <dd style={{ margin: 0 }}><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px" }}>6:30 – 9:00</span><span style={{ fontSize: "12px", color: "#5c5c5c", marginLeft: "12px" }}>朝の枠</span><br /><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px" }}>21:10 – 22:40</span><span style={{ fontSize: "12px", color: "#5c5c5c", marginLeft: "12px" }}>夜の特別枠（1日1組）</span></dd>
            </dl>
            <p style={{ margin: "-8px 0 14px", fontSize: "12px", color: "#5c5c5c" }}>6:30–9:00の朝の枠は、前日22:00までのご予約です（通しの日も同じです）。22:00を過ぎてから翌朝の枠をご希望の場合は、<a href="mailto:fukusuke@itakimo.net" style={{ color: "#5c5c5c" }}>fukusuke@itakimo.net</a> までご連絡ください。対応できる場合は折り返しご連絡します。</p>
            <div style={{ margin: "0 0 24px", borderBottom: "1px solid #ebe9e4" }}>
              <div style={{ padding: "14px 0", borderTop: "1px solid #ebe9e4" }}>
                <p style={{ margin: "0 0 4px", fontSize: "14px", fontWeight: 700 }}>朝の枠　6:30–9:00</p>
                <p style={{ margin: 0, fontSize: "13px", color: "#3d3a34" }}>軽くなった足で、一日をはじめる。<br />大事な予定の前に、まず力を抜いておく。<br />出勤前にスッキリ。たくさん歩く前、お出かけ前の下準備に。<br />夜勤明けでお疲れの時にも。<br />朝の枠では、40分の「朝の特別プラン」（4,000円）も選べます。</p>
                <p style={{ margin: "6px 0 0", fontSize: "12px", color: "#5c5c5c" }}>前日22:00までのご予約です。</p>
              </div>
              <div style={{ padding: "14px 0", borderTop: "1px solid #ebe9e4" }}>
                <p style={{ margin: "0 0 4px", fontSize: "14px", fontWeight: 700 }}>通しの日　6:30–22:40</p>
                <p style={{ margin: 0, fontSize: "13px", color: "#3d3a34" }}>朝から夜まで、一日を通して開けている日です（主に水・木）。時間を選びやすく、90分コースもゆったり入れやすい日です。休みの日や平日の昼間に、時間を気にせず受けたい方に。</p>
              </div>
              <div style={{ padding: "14px 0", borderTop: "1px solid #ebe9e4" }}>
                <p style={{ margin: "0 0 4px", fontSize: "14px", fontWeight: 700 }}>夜の特別枠　21:10–22:40（1日1組）</p>
                <p style={{ margin: 0, fontSize: "13px", color: "#3d3a34" }}>仕事帰りに、足を軽くしてそのまま帰れる枠です。1日1組だけなので、その日の最後のお客様として、後ろの時間を気にせず受けていただけます。一日の終わりに、足から力を抜いて。</p>
                <p style={{ margin: "6px 0 0", fontSize: "12px", color: "#5c5c5c" }}>夜の特別枠の日は、日中、別のお店で施術をしてから電車で向かいます。電車の運休や大きな遅れで、開始が遅れたり、キャンセルをお願いしたりすることがあります。あらかじめご了承ください。当店の都合でキャンセルをお願いした場合は、次回の施術を無料にします。</p>
              </div>
            </div>
            <div id="calendar" style={{ scrollMarginTop: "90px" }}><BusinessCalendar /></div>
            <p data-ga-view="first_view_calendar" style={{ margin: "12px 0 0", fontSize: "13px", color: "#3d3a34" }}>当日のご予約も、空き枠があれば、開始1時間前までWebで承っています（朝の枠は前日22:00まで）。ご予約状況によっては、開始10分前まで受付できる場合があります。</p>
            <a href="/yoyaku" style={{ marginTop: "20px", background: "#9b321f", color: "#ffffff", textDecoration: "none", padding: "15px 44px", borderRadius: "3px", fontWeight: 500, letterSpacing: "0.12em", minHeight: "44px", display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box" }}>空き時間を見て予約する</a>
          </div>
          <div id="access" style={{ flex: "1 1 420px", minWidth: 0 }}>
            <p style={{ margin: "0 0 6px", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "17px", color: "#9b321f" }}>Access</p>
            <h2 data-ga-view="first_view_access" style={{ margin: "0 0 24px", fontFamily: "'Shippori Mincho', serif", fontWeight: 500, fontSize: "clamp(24px, 3vw, 30px)", letterSpacing: "0.1em" }}>アクセス</h2>
            <p style={{ margin: "0 0 8px", fontSize: "14px" }}>〒202-0001　東京都西東京市ひばりが丘3丁目2−51<br />HIBARIDO 2F R-09</p>
            <p style={{ margin: "0 0 24px", fontSize: "13px", color: "#3d3a34" }}>ひばりヶ丘駅・田無駅・イオンモール東久留米のあいだにあります。</p>
            <div style={{ borderTop: "1px solid #ebe9e4", fontSize: "13px" }}>
              <div style={{ padding: "14px 0", borderBottom: "1px solid #ebe9e4" }}>
                <p style={{ margin: "0 0 2px", fontWeight: 700 }}>ひばりヶ丘駅（西武池袋線）</p>
                <p style={{ margin: 0, color: "#3d3a34" }}>徒歩17分、または西武バス「境04」「鷹22」「田43」で「交番前」下車 徒歩1分</p>
              </div>
              <div style={{ padding: "14px 0", borderBottom: "1px solid #ebe9e4" }}>
                <p style={{ margin: "0 0 2px", fontWeight: 700 }}>田無駅（西武新宿線）・武蔵境駅（JR中央線）</p>
                <p style={{ margin: 0, color: "#3d3a34" }}>西武バス「境04」で「交番前」下車 徒歩1分（田無駅からは「田43」も通ります）</p>
              </div>
              <div style={{ padding: "14px 0", borderBottom: "1px solid #ebe9e4" }}>
                <p style={{ margin: "0 0 2px", fontWeight: 700 }}>三鷹駅（JR中央線）</p>
                <p style={{ margin: 0, color: "#3d3a34" }}>北口から西武バス「鷹22」で「交番前」下車 徒歩1分。乗り換えなしで来られます</p>
              </div>
              <div style={{ padding: "14px 0", borderBottom: "1px solid #ebe9e4" }}>
                <p style={{ margin: "0 0 2px", fontWeight: 700 }}>吉祥寺駅</p>
                <p style={{ margin: 0, color: "#3d3a34" }}>JR中央線で三鷹駅へ（1駅）。三鷹駅北口から西武バス「鷹22」で「交番前」下車 徒歩1分</p>
              </div>
              <div style={{ padding: "14px 0", borderBottom: "1px solid #ebe9e4" }}>
                <p style={{ margin: "0 0 2px", fontWeight: 700 }}>東久留米駅（西武池袋線）</p>
                <p style={{ margin: 0, color: "#3d3a34" }}>西武池袋線でひばりヶ丘駅へ（1駅）。あとは上の「ひばりヶ丘駅」と同じです</p>
              </div>
              <div style={{ padding: "14px 0", borderBottom: "1px solid #ebe9e4" }}>
                <p style={{ margin: "0 0 2px", fontWeight: 700 }}>お車・自転車</p>
                <p style={{ margin: 0, color: "#3d3a34" }}>専用駐車場はありません。西友隣接・コープ隣接のコインパーキング（徒歩約10分）をご利用ください。駐輪スペースは建物前にあり、無料でご利用いただけます。イオンモール東久留米からは自転車で約6分です。</p>
              </div>
            </div>
            <div style={{ marginTop: "28px" }}>
              <p style={{ margin: "0 0 8px", fontSize: "13px", fontWeight: 700 }}>入口からお店までの道順</p>
              <p style={{ margin: "0 0 8px", fontSize: "13px", color: "#3d3a34" }}>当店は「HIBARIDO」という施設の2階にある小さなサロンです。看板やウインドウサインは出していないため、初めての方は少しわかりにくいかもしれません。以下の順でお越しください。</p>
              <ul style={{ margin: "0 0 8px", paddingLeft: "1.2em", fontSize: "13px", color: "#3d3a34" }}>
                <li>HIBARIDOの入り口から入り、右手奥の階段で2階へ</li>
                <li>2階の入り口ドアを入って右側のお部屋（R-09）がイタキモです</li>
              </ul>
              <p style={{ margin: "0 0 12px", fontSize: "13px", color: "#3d3a34" }}>場所がわかりにくい場合は、遠慮なくお電話ください（<a href="tel:08062646460" style={{ color: "#3d3a34" }}>080-6264-6460</a>）。</p>
              <video src="/videos/access-route.mp4" poster="/videos/access-route-poster.jpg" controls muted playsInline preload="none" style={{ display: "block", width: "100%", maxWidth: "320px", aspectRatio: "9 / 16", background: "#f1efea" }} />
              <p style={{ margin: "8px 0 0", fontSize: "12px", color: "#5c5c5c" }}>約25秒・音声はありません。</p>
            </div>
          </div>
        </div>
      </section>

      {/* 予約導線（墨色帯） */}
      <section style={{ background: "#2d2c28", color: "#fefdfa" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "24px" }}>
          <p style={{ margin: 0, fontFamily: "'Shippori Mincho', serif", fontSize: "clamp(22px, 3vw, 30px)", letterSpacing: "0.1em" }} data-ga-view="first_view_end">気負わず、まずは左足から。</p>
          <a href="/yoyaku" style={{ background: "#9b321f", color: "#ffffff", textDecoration: "none", padding: "15px 44px", borderRadius: "3px", fontWeight: 500, letterSpacing: "0.12em", minHeight: "44px", display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box" }}>空き状況を見る</a>
        </div>
      </section>

      {/* フッター */}
      <footer style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 24px 40px", fontSize: "12px", color: "#5c5c5c", lineHeight: 1.9 }}>
        <FooterNav />
        <p style={{ margin: 0 }}>当店の施術はリラクゼーションを目的としたものであり、医療行為・治療行為にはあたりません。疾病の診断・治療・予防を目的とするものではございません。体調に不安のある方は、事前に医師にご相談ください。</p>
      </footer>
    </div>
  );
}
