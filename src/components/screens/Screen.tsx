/**
 * Drawn product screens. Each is a small scene with sample data, sized in `em` where the frame is
 * 64em wide, so it scales like a picture. They are decoration with a text alternative.
 */
import type { CSSProperties, ReactNode } from "react";
import type { ScreenKind } from "@/lib/content-schema";

const at = (n: number): CSSProperties => ({ "--i": n }) as CSSProperties;

function Win({ title, className = "", children, dark }: { title?: string; className?: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className={`sc-win ${dark ? "sc-dark" : ""} ${className}`}>
      <div className="sc-bar">
        <i /><i /><i />
        {title ? <span>{title}</span> : null}
      </div>
      {children}
    </div>
  );
}
function Phone({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`sc-phone ${className}`}><div className="sc-phone-in">{children}</div></div>;
}
const Tick = () => <svg className="sc-tick" viewBox="0 0 16 16"><path d="M3 8.500l3.200 3.200L13 5" fill="none" stroke="currentColor" strokeWidth="2.600" /></svg>;

const SCENES: Record<ScreenKind, { alt: string; draw: () => ReactNode }> = {
  storeos: {
    alt: "A drawn StoreOS shop page with a product, a phone code at checkout and an order moving from confirmed to courier pickup. Sample data.",
    draw: () => (
      <>
        <Win title="linen.example" className="so-shop">
          <div className="so-nav"><b>Linen</b><span>New</span><span>Shop</span><span>Bag 1</span></div>
          <div className="so-grid">
            <div className="so-photo"><svg viewBox="0 0 120 130"><path d="M42 14l-26 14-8 38 16 5 3-16v65h66V55l3 16 16-5-8-38-26-14c-6 9-30 9-36 0z" fill="#e9dcc3" stroke="#b79f74" strokeWidth="2" /><path d="M60 21v99M48 60h-12v12h12zM84 60H72v12h12z" stroke="#b79f74" strokeWidth="2" fill="none" /></svg></div>
            <div className="so-info"><b>Linen overshirt</b><span>BDT 2,490</span><div className="so-sizes"><i>S</i><i data-on>M</i><i>L</i><i>XL</i></div><em>Add to bag</em><small>Cash on delivery</small></div>
          </div>
        </Win>
        <div className="sc-card so-otp"><b>Confirm your phone</b><div>{["4", "8", "2", "9"].map((d, i) => <i key={i} style={at(i)}>{d}</i>)}</div></div>
        <div className="sc-card so-order"><b>Order 1042</b>{["Confirmed", "Packed", "Courier pickup"].map((s, i) => <p key={s} style={at(i)}><Tick />{s}</p>)}</div>
      </>
    ),
  },
  banik: {
    alt: "A drawn Banik sale screen in Bangla with products, a cart and a total. Sample data.",
    draw: () => (
      <Win title="বনিক" className="bk-win">
        <div className="bk-body">
          <div className="bk-side">{["ড্যাশবোর্ড", "বিক্রি", "স্টক", "খাতা", "খরচ", "বেতন"].map((t, i) => <span key={t} data-on={i === 1 || undefined}>{t}</span>)}</div>
          <div className="bk-items">
            {[["চাল ৫ কেজি", "৩৮০"], ["ডাল ১ কেজি", "১৪০"], ["তেল ১ লিটার", "১৭৫"], ["চিনি ১ কেজি", "১২৫"], ["লবণ", "৪০"], ["চা পাতা", "২১০"]].map(([n, p], i) => (
              <div key={n} style={at(i)} data-tap={i < 3 || undefined}><i /><b>{n}</b><span>৳ {p}</span></div>
            ))}
          </div>
          <div className="bk-cart">
            <b>চলতি বিক্রি</b>
            {[["চাল ৫ কেজি", "৩৮০"], ["ডাল ১ কেজি", "১৪০"], ["তেল ১ লিটার", "১৭৫"]].map(([n, p], i) => <p key={n} style={at(i)}><span>{n}</span><span>{p}</span></p>)}
            <strong><span>মোট</span><span>৳ ৬৯৫</span></strong>
            <em>টাকা নিন</em>
          </div>
        </div>
      </Win>
    ),
  },
  flame: {
    alt: "A drawn Messenger conversation where Flame answers a product question in Bangla and English, then hands over to a person. Sample data.",
    draw: () => (
      <>
        <Win title="Messenger" className="fl-chat">
          <div className="fl-thread">
            <p data-in style={at(0)}>ভাই, এই hoodie টা black এ আছে?</p>
            <p style={at(1)}>জি আছে। Black: M, L এবং XL।</p>
            <div className="fl-item" style={at(2)}><i /><span><b>Zip hoodie, black</b>BDT 1,690</span></div>
            <p data-in style={at(3)}>Size বদলাতে হলে?</p>
            <p style={at(4)}>আমাদের একজন এখনই জানাচ্ছেন।</p>
          </div>
        </Win>
        <div className="sc-card fl-lead"><b>New lead</b><p><span>Interested in</span>Zip hoodie</p><p><span>Language</span>Bangla, English</p><p><span>Stage</span><mark>Asked for size</mark></p></div>
        <div className="sc-card fl-hand"><i /><span><b>A person has taken over</b>Automatic replies paused</span></div>
      </>
    ),
  },
  waland: {
    alt: "A drawn API request beside the WhatsApp message it sends, a one-time code. Sample data.",
    draw: () => (
      <>
        <Win title="send.ts" dark className="wa-code">
          <pre>
            <span><u>await</u> whatsapp.send({"{"}</span>
            <span>  to: <q>&quot;+8801XXXXXXXXX&quot;</q>,</span>
            <span>  text: <q>&quot;Your code is 482 913&quot;</q>,</span>
            <span>{"}"});</span>
            <span className="wa-res" style={at(1)}>{"{"} status: <q>&quot;sent&quot;</q> {"}"}</span>
            <span className="wa-res" style={at(3)}>webhook: <q>&quot;delivered&quot;</q></span>
          </pre>
        </Win>
        <Phone className="wa-phone">
          <div className="wa-head"><i /><b>Your shop</b></div>
          <div className="wa-msgs"><p style={at(1)}>Your code is <b>482 913</b>. It works for 5 minutes.<small>10:24 <em>✓✓</em></small></p><p style={at(4)}>Order 1042 is on its way. Please keep BDT 2,490 ready.<small>14:05 <em>✓✓</em></small></p></div>
        </Phone>
      </>
    ),
  },
  envland: {
    alt: "A drawn terminal and a list of environment variables with hidden values. Sample data.",
    draw: () => (
      <>
        <Win title="Terminal" dark className="en-term"><pre><span>~/shop-api</span><span>Pulling variables for staging</span><span className="en-ok" style={at(1)}>✓ 14 variables decrypted</span><span className="en-ok" style={at(2)}>✓ .env written</span><span style={at(3)} className="en-ok">Last change: 2 hours ago</span></pre></Win>
        <Win title="shop-api, staging" className="en-list">{["DATABASE_URL", "REDIS_URL", "SMS_API_KEY", "STORAGE_KEY", "MAIL_FROM"].map((k, i) => <p key={k} style={at(i)}><b>{k}</b><span>••••••••••</span><i>v{i + 2}</i></p>)}</Win>
      </>
    ),
  },
  naiveform: {
    alt: "A drawn form with a question and its results as bars. Sample data.",
    draw: () => (
      <>
        <Win title="Customer survey" className="nf-form"><small>Question 2 of 4</small><b>How did you hear about us?</b>{["A friend", "Facebook", "Walked past", "Search"].map((o, i) => <p key={o} data-on={i === 1 || undefined}><i />{o}</p>)}<em>Next</em></Win>
        <div className="sc-card nf-res"><b>Responses</b>{[["Facebook", 72], ["A friend", 48], ["Search", 31], ["Walked past", 19]].map(([l, v], i) => <p key={l} style={at(i)}><span>{l}</span><i style={{ width: `${Number(v) / 100 * 13}em` }} /></p>)}</div>
      </>
    ),
  },
  marcopolo: {
    alt: "A drawn hotel desktop with a window of staff attendance and a window with a balanced voucher. Sample data.",
    draw: () => (
      <>
        <div className="mp-menu"><b>Hotel desktop</b><span>Accounting</span><span>Inventory</span><span>HR &amp; Payroll</span><span>Catalog</span><span>Reports</span></div>
        <Win title="Attendance today" dark className="mp-rooms"><div>{Array.from({ length: 24 }, (_, i) => <i key={i} style={at(i)} data-s={["in", "in", "free", "in", "in", "clean", "in"][i % 7]}>{101 + i}</i>)}</div><p><span data-s="in" />Present<span data-s="free" />Absent<span data-s="clean" />Late</p></Win>
        <Win title="Voucher" dark className="mp-vch"><table><tbody><tr><td>Cash in hand</td><td>12,650</td><td /></tr><tr><td>Room revenue</td><td /><td>11,000</td></tr><tr><td>VAT payable</td><td /><td>1,650</td></tr><tr><th>Total</th><th>12,650</th><th>12,650</th></tr></tbody></table><p><em>Draft</em><strong>Posted</strong></p></Win>
      </>
    ),
  },
  dinebd: {
    alt: "A drawn delivery map with a rider moving from a restaurant to a customer, and the order status. Sample data.",
    draw: () => (
      <>
        <svg className="dn-map" viewBox="0 0 640 420" preserveAspectRatio="xMidYMid slice">
          <rect width="640" height="420" fill="#f6ecdd" />
          <g fill="#e9dcc6">{[[20, 20, 110, 70], [160, 20, 90, 70], [290, 20, 150, 70], [480, 20, 140, 70], [20, 130, 60, 110], [120, 130, 130, 110], [290, 130, 90, 110], [420, 130, 200, 50], [420, 220, 90, 70], [550, 220, 70, 70], [20, 280, 230, 60], [290, 280, 90, 120], [420, 330, 200, 70], [20, 380, 230, 40]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} />)}</g>
          <path d="M-20 262C80 240 150 270 268 258s230 50 400 48" stroke="#b9d9e4" strokeWidth="18" fill="none" />
          <path d="M105 110H270V255H400V310H530" stroke="#fff" strokeWidth="14" fill="none" />
          <path className="dn-route" d="M105 110H270V255H400V310H530" stroke="#ef6a1f" strokeWidth="6" fill="none" pathLength="100" />
          <rect x="88" y="93" width="34" height="34" fill="#161a0e" /><path d="M98 101v18M98 109h6v-8M112 101v18" stroke="#fff" strokeWidth="3" fill="none" />
          <path d="M530 286l24 20v28h-48v-28z" fill="#161a0e" /><rect x="523" y="316" width="14" height="18" fill="#dff948" />
          <g className="dn-rider"><rect x="-17" y="-17" width="34" height="34" fill="#ef6a1f" stroke="#fff" strokeWidth="4" /><path d="M-8 5a4 4 0 1 0 .1 0M8 5a4 4 0 1 0 .1 0M-4 5l4-9h6l3 8M0-4h-6" stroke="#fff" strokeWidth="2.400" fill="none" /></g>
        </svg>
        <div className="sc-card dn-order"><b>Order 318</b>{["Restaurant accepted", "Rider picked up", "Arriving"].map((s, i) => <p key={s} style={at(i * 2)}><Tick />{s}</p>)}</div>
        <div className="sc-card dn-pay"><span>Rider earning</span><b>BDT 55</b></div>
      </>
    ),
  },
  remy: {
    alt: "A drawn phone app that listens to a spoken question and answers. Sample data.",
    draw: () => (
      <>
        <Phone className="rm-phone"><div className="rm-orb" /><b>Remy is listening</b><div className="rm-wave">{Array.from({ length: 17 }, (_, i) => <i key={i} style={at(i)} />)}</div><p>&ldquo;Remind me after breakfast&rdquo;</p></Phone>
        <div className="sc-card rm-card"><b>Reminder set</b><p>Every day, 08:30</p><p>After breakfast</p></div>
      </>
    ),
  },
  website: {
    alt: "A drawn company website in a browser, with a phone version beside it.",
    draw: () => (
      <>
        <Win title="yourcompany.com" className="ws-win"><div className="ws-nav"><i /><span /><span /><span /><em /></div><div className="ws-hero"><div><b>Tea from Sylhet, packed the week it is picked</b><span /><span /><em>Order a box</em></div><svg viewBox="0 0 200 150"><rect width="200" height="150" fill="#b9cc6a" /><path d="M0 90l50-34 46 30 52-42 52 36v70H0z" fill="#7c9430" /><path d="M0 118l70-28 60 26 70-30v64H0z" fill="#4b580d" /><rect x="142" y="18" width="26" height="26" fill="#fff6d5" /></svg></div><div className="ws-cols">{[0, 1, 2].map((i) => <div key={i} style={at(i)}><i /><span /><span /></div>)}</div></Win>
        <Phone className="ws-phone"><svg viewBox="0 0 100 80"><rect width="100" height="80" fill="#b9cc6a" /><path d="M0 50l30-20 30 18 40-26v58H0z" fill="#4b580d" /></svg><b>Tea from Sylhet</b><span /><span /><em>Order a box</em></Phone>
      </>
    ),
  },
  webapp: {
    alt: "A drawn dashboard with a chart and a table. Sample data.",
    draw: () => (
      <Win title="app.yourcompany.com" className="wp-win"><div className="wp-body"><div className="wp-side"><i />{[0, 1, 2, 3, 4].map((i) => <span key={i} data-on={i === 0 || undefined} />)}</div><div className="wp-main"><b>This week</b><div className="wp-chart">{[38, 52, 44, 70, 62, 86, 74].map((h, i) => <i key={i} style={{ ...at(i), height: `${h}%` }}><small>{"SSMTWTF"[i]}</small></i>)}</div><div className="wp-table">{[["Workspace A", "Active", "12 seats"], ["Workspace B", "Trial", "3 seats"], ["Workspace C", "Active", "40 seats"]].map((r) => <p key={r[0]}><span>{r[0]}</span><mark data-t={r[1]}>{r[1]}</mark><span>{r[2]}</span></p>)}</div></div></div></Win>
    ),
  },
  mobile: {
    alt: "Two drawn phone screens: a list of jobs and a job with a map. Sample data.",
    draw: () => (
      <>
        <Phone className="mb-a"><b>Today</b>{["Collect parcel", "Deliver to Uttara", "Return a box"].map((t, i) => <p key={t} style={at(i)} data-on={i === 1 || undefined}><i /><span>{t}<small>{10 + i}:30</small></span></p>)}<em>Saved offline</em></Phone>
        <Phone className="mb-b"><svg viewBox="0 0 160 150"><rect width="160" height="150" fill="#e8efd6" /><path d="M0 40h160M0 100h160M50 0v150M110 0v150" stroke="#fff" strokeWidth="9" /><path className="dn-route" d="M20 130V100H110V40H140" stroke="#4b580d" strokeWidth="6" fill="none" pathLength="100" /><rect x="131" y="31" width="18" height="18" fill="#161a0e" /></svg><b>Deliver to Uttara</b><p><span>Cash to collect<small>BDT 1,250</small></span></p><em>Mark delivered</em></Phone>
        <div className="sc-card mb-note"><i /><span><b>New job near you</b>Collect parcel, 1.2 km</span></div>
      </>
    ),
  },
  api: {
    alt: "A drawn API request, the services behind it and the response. Sample data.",
    draw: () => (
      <>
        <Win title="Request" dark className="ap-req"><pre><span><u>query</u> Order {"{"}</span><span>  order(id: <q>1042</q>) {"{"}</span><span>    status</span><span>    total</span><span>  {"}"}</span><span>{"}"}</span></pre></Win>
        <div className="ap-nodes">{["Check access", "Validate", "Read order", "Log"].map((n, i) => <p key={n} style={at(i)}>{n}</p>)}</div>
        <Win title="200 OK" dark className="ap-res"><pre><span>{"{"} <q>&quot;status&quot;</q>: &quot;PACKED&quot;,</span><span>  <q>&quot;total&quot;</q>: 2490 {"}"}</span></pre></Win>
      </>
    ),
  },
  design: {
    alt: "A drawn design canvas with screens, colour swatches and a component being edited.",
    draw: () => (
      <>
        <div className="ds-art ds-1"><small>Home</small><i /><span /><span /><em>Book</em></div>
        <div className="ds-art ds-2"><small>Checkout</small><span /><span /><span /><em>Pay</em></div>
        <div className="ds-art ds-3"><small>Receipt</small><b>Paid</b><span /><span /></div>
        <div className="sc-card ds-sw">{["#dff948", "#4b580d", "#161a0e", "#f3f6ea", "#ef6a1f"].map((c) => <i key={c} style={{ background: c }} />)}<b>Aa</b></div>
        <div className="ds-sel"><em>Book a table</em></div>
        <svg className="ds-cur" viewBox="0 0 24 24"><path d="M3 2l17 8-7.500 2.500L10 20z" fill="#161a0e" stroke="#fff" strokeWidth="1.500" /></svg>
      </>
    ),
  },
  pipeline: {
    alt: "A drawn release: tests, build, staging and production, with a health chart. Sample data.",
    draw: () => (
      <>
        <Win title="Release 48" className="pl-win"><div className="pl-steps">{["Test", "Build", "Staging", "Production"].map((s, i) => <p key={s} style={at(i)}><i><Tick /></i><b>{s}</b></p>)}</div><div className="pl-log">{["214 tests passed", "Image built", "Staging is healthy", "Live, previous version kept"].map((l, i) => <span key={l} style={at(i)}>{l}</span>)}</div></Win>
        <div className="sc-card pl-up"><b>Response time</b><svg viewBox="0 0 200 60"><path d="M0 40l20-6 20 8 20-14 20 9 20-5 20 7 20-12 20 6 20-4 20 5" fill="none" stroke="#4b580d" strokeWidth="4" /></svg><p>Healthy</p></div>
      </>
    ),
  },
  payment: {
    alt: "A drawn checkout with a choice of payment methods and a receipt. Sample data.",
    draw: () => (
      <>
        <Win title="Checkout" className="py-win"><b>BDT 2,490</b><small>Order 1042</small>{["Mobile wallet", "Card", "Bank transfer", "Cash on delivery"].map((m, i) => <p key={m} data-on={i === 0 || undefined}><i />{m}</p>)}<em>Pay BDT 2,490</em></Win>
        <div className="sc-card py-rc"><div><Tick /></div><b>Payment confirmed</b><p><span>Checked with</span>Gateway</p><p><span>Reference</span>TX-20418</p><p><span>Posted to</span>Ledger</p></div>
      </>
    ),
  },
  ledger: {
    alt: "A drawn set of books: one sale posted as a balanced entry, and a trial balance that agrees. Sample data.",
    draw: () => (
      <>
        <Win title="Sale 0207" className="lg-win"><table><thead><tr><th>Account</th><th>Debit</th><th>Credit</th></tr></thead><tbody>{[["Cash", "1,150", ""], ["Sales", "", "1,000"], ["VAT payable", "", "150"], ["Cost of goods", "620", ""], ["Stock", "", "620"]].map((r, i) => <tr key={r[0]} style={at(i)}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody><tfoot><tr><td>Total</td><td>1,770</td><td>1,770</td></tr></tfoot></table></Win>
        <div className="sc-card lg-bal"><b>Trial balance</b><div><i /><i /></div><p><Tick />Both sides agree</p></div>
      </>
    ),
  },
  chat: {
    alt: "A drawn assistant that answers from company documents and names its source. Sample data.",
    draw: () => (
      <>
        <Win title="Assistant" className="fl-chat ch-chat"><div className="fl-thread"><p data-in style={at(0)}>Can a guest cancel on the same day?</p><p style={at(1)}>Same-day cancellation is charged one night.</p><div className="ch-src" style={at(2)}>Source: Booking policy, page 3</div><p data-in style={at(3)}>Can you make an exception?</p><p style={at(4)}>A manager decides that. I have sent them your request.</p></div></Win>
        <div className="sc-card ch-docs"><b>Answers from</b>{["Booking policy", "Price list", "House rules"].map((d, i) => <p key={d} data-on={i === 0 || undefined}><i />{d}</p>)}</div>
      </>
    ),
  },
};

/** Scenes whose windows are dark stand on dark glass. */
const DARK = new Set<ScreenKind>(["marcopolo", "pipeline"]);

export function Screen({ kind, className = "", label }: { kind: ScreenKind; className?: string; label?: string }) {
  const scene = SCENES[kind];
  return (
    <div className={`sc ${className}`} role="img" aria-label={label ?? scene.alt} data-kind={kind} data-dark={DARK.has(kind) || undefined}>
      <div className="sc-in" aria-hidden="true">{scene.draw()}</div>
    </div>
  );
}
