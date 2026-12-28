
import {
  Avatar,
  Badge,
  Bar,
  BrandMark,
  Button,
  Chart,
  Check,
  Collapse,
  Count,
  Kbd,
  Roll,
  Segmented,
  States,
  Text,
  Toast,
} from "@/components/stage";

import { beats, define, FillerRows, Head, money, Panel, T } from "../shared";

/* ------------------------------------------------------------------ */
/* dashboard: MRR ticks, the chart gains a point, an activity row lands */
/* ------------------------------------------------------------------ */

const MRR = [31, 33, 32, 36, 38, 37, 41, 44, 43, 47];

export const dashboard = define({
  label: () => "Sample SaaS dashboard: monthly recurring revenue, a revenue chart and an activity feed.",
  initial: { mrr: 48_200, data: MRR, added: false },
  poster: { mrr: 49_350, data: [...MRR, 49], added: true },
  script: beats<{ mrr: number; data: number[]; added: boolean }>([500, { data: [...MRR, 49] }], [350, { mrr: 49_350 }], [450, { added: true }]),
  render: (s, { wide }) => {
    const activity = (
      <div className="zb-list">
        <Collapse open={s.added} reveal="drop">
          <div className="zb-item">
            <Avatar name="Karim Traders" tone="accent" size={24} />
            <div className="zb-item__body">
              <T className="zb-strong">Karim Traders upgraded</T>
              <T className="zb-muted">Starter to Pro</T>
            </div>
            <Badge tone="success">+৳115,000</Badge>
          </div>
        </Collapse>
        <div className="zb-item">
          <Avatar name="Nokshi Studio" size={24} />
          <div className="zb-item__body">
            <T className="zb-strong">Nokshi Studio joined</T>
            <T className="zb-muted">Invited 3 people</T>
          </div>
        </div>
        <FillerRows widths={[[96, 34], [120, 40], [84, 30]]} />
      </div>
    );
    return (
      <>
        <Panel className="zb-main" data-wide={wide || undefined}>
          <Head title="Overview">
            <Badge>Last 30 days</Badge>
          </Head>
          <div className="zb-kpis">
            <div className="zb-kpi zb-kpi--lead">
              <T className="zb-muted">Revenue</T>
              <Count value={s.mrr} format={(n) => money(n)} className="zb-big" />
            </div>
            <div className="zb-kpi">
              <Bar w={44} h={6} tone={2} />
              <Bar w={60} h={12} tone={3} />
            </div>
            {wide ? (
              <div className="zb-kpi">
                <Bar w={38} h={6} tone={2} />
                <Bar w={52} h={12} tone={3} />
              </div>
            ) : null}
          </div>
          <Chart data={s.data} width={wide ? 470 : 330} height={wide ? 150 : 96} className="zb-chart" max={52} />
          {wide ? null : activity}
        </Panel>
        {wide ? (
          <Panel className="zb-side" raised>
            <Head title="Activity" />
            {activity}
          </Panel>
        ) : null}
      </>
    );
  },
});

/* ------------------------------------------------------------------ */
/* chart: a period switch (revenue, sales) or a waterfall (speed)       */
/* ------------------------------------------------------------------ */

const SERIES: Record<string, { title: string; a: number[]; b: number[]; ta: number; tb: number; seg: [string, string]; kind: "bars" | "line" }> = {
  revenue: { title: "Revenue", a: [12, 15, 14, 18, 17, 21, 24, 22], b: [38, 44, 52, 61], ta: 143_000, tb: 195_000, seg: ["Month", "Quarter"], kind: "bars" },
  sales: { title: "Sales", a: [22, 26, 24, 31, 29, 35, 38], b: [22, 26, 24, 31, 29, 35, 38, 44], ta: 8_420, tb: 9_610, seg: ["Week", "Month"], kind: "line" },
};

const WATERFALL: { label: string; start: number; a: number; b: number }[] = [
  { label: "HTML", start: 0, a: 10, b: 10 },
  { label: "Styles", start: 8, a: 14, b: 12 },
  { label: "Fonts", start: 18, a: 16, b: 10 },
  { label: "Images", start: 22, a: 58, b: 22 },
  { label: "Scripts", start: 20, a: 30, b: 24 },
];

export const chart = define({
  label: (v) => (v === "speed" ? "Sample page load waterfall: images compressed, load time drops." : "Sample chart with a period switch."),
  initial: { on: 0 },
  poster: { on: 1 },
  script: beats<{ on: number }>([450, { on: 1 }]),
  render: (s, { wide, variant }) => {
    if (variant === "speed") {
      const total = s.on ? 1.1 : 2.4;
      return (
        <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 640, left: 110 } : undefined}>
          <Head title="Page load" sub="Home, on a mid-range phone">
            <Count value={total * 10} format={(n) => `${(n / 10).toFixed(1)} s`} className="zb-strong zb-num" />
          </Head>
          <div className="zb-waterfall">
            {WATERFALL.map((r) => {
              const end = r.start + (s.on ? r.b : r.a);
              return (
                <div key={r.label} className="zb-wf">
                  <T className="zb-muted zb-wf__label">{r.label}</T>
                  <span className="zb-wf__track">
                    <span
                      className="zb-wf__bar"
                      data-on={r.label === "Images" || undefined}
                      style={{ left: `${r.start}%`, width: `${end - r.start}%` }}
                    />
                  </span>
                </div>
              );
            })}
          </div>
          <div className="zb-foot">
            <Badge tone={s.on ? "success" : "warning"}>
              <Roll>{s.on ? "Images compressed" : "Images 1.8 MB"}</Roll>
            </Badge>
            <T className="zb-muted">Sample timings</T>
          </div>
        </Panel>
      );
    }
    const d = SERIES[variant ?? ""] ?? SERIES.revenue;
    return (
      <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 620, left: 120 } : undefined}>
        <Head title={d.title}>
          <Segmented items={d.seg} value={s.on} className="zb-seg" />
        </Head>
        <Count value={s.on ? d.tb : d.ta} format={(n) => money(n)} className="zb-big" />
        <T className="zb-muted">Sample data</T>
        <Chart data={s.on ? d.b : d.a} kind={d.kind} width={wide ? 586 : 330} height={wide ? 170 : 120} className="zb-chart" />
      </Panel>
    );
  },
});

/* ------------------------------------------------------------------ */
/* table: a stock cell restocked, a person added, a field mapped        */
/* ------------------------------------------------------------------ */

export const table = define({
  label: (v) =>
    v === "directory"
      ? "Sample staff directory: a new person is added."
      : v === "mapping"
        ? "Sample field mapping for a data import: the last field is matched."
        : "Sample stock table: a low item is restocked.",
  initial: { on: false },
  poster: { on: true },
  script: beats<{ on: boolean }>([500, { on: true }]),
  render: (s, { wide, variant }) => {
    if (variant === "directory") {
      const people: [string, string, "success" | "warning" | "neutral", string][] = [
        ["Nadia Rahman", "Designer", "success", "Active"],
        ["Tanvir Hossain", "Engineer", "warning", "On leave"],
        ["Sara Kabir", "Accounts", "success", "Active"],
      ];
      return (
        <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 640, left: 110 } : undefined}>
          <Head title="People">
            <Button variant="primary" size="small">
              Invite
            </Button>
          </Head>
          <div className="zb-table">
            <Collapse open={s.on} reveal="drop">
              <div className="zb-tr" data-new>
                <Avatar name="Imran Chowdhury" tone="accent" size={22} />
                <T className="zb-strong">Imran Chowdhury</T>
                <T className="zb-muted">Engineer</T>
                <Badge tone="accent">Invited</Badge>
              </div>
            </Collapse>
            {people.map(([n, r, t, l]) => (
              <div key={n} className="zb-tr">
                <Avatar name={n} size={22} />
                <T className="zb-strong">{n}</T>
                <T className="zb-muted">{r}</T>
                <Badge tone={t}>{l}</Badge>
              </div>
            ))}
            {[[88, 52], [110, 44], [72, 60]].map(([a, b], i) => (
              <div key={i} className="zb-tr">
                <Bar w={22} h={22} r={11} tone={2} />
                <Bar w={a} tone={3} />
                <Bar w={b} tone={2} />
                <Bar w={46} h={18} r={9} tone={1} />
              </div>
            ))}
          </div>
        </Panel>
      );
    }
    if (variant === "mapping") {
      const rows: [string, string][] = [
        ["cust_name", "Customer"],
        ["ph_no", "Phone"],
        ["addr_1", "Address"],
      ];
      return (
        <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 600, left: 130 } : undefined}>
          <Head title="Map fields" sub="customers_2019.xlsx" />
          <div className="zb-fmap">
            {rows.map(([a, b]) => (
              <div key={a} className="zb-fmap__row">
                <span className="zb-code">{a}</span>
                <span className="zb-fmap__arrow" aria-hidden />
                <span className="zb-fmap__to">
                  <T className="zb-strong">{b}</T>
                  <Check on size={14} />
                </span>
              </div>
            ))}
            <div className="zb-fmap__row" data-focus>
              <span className="zb-code">dob</span>
              <span className="zb-fmap__arrow" data-on={s.on || undefined} aria-hidden />
              <span className="zb-fmap__to">
                <States value={s.on ? "on" : "off"} align="start" states={{ off: <T className="zb-muted">Choose a field</T>, on: <T className="zb-strong">Date of birth</T> }} />
                <Check on={s.on} size={14} />
              </span>
            </div>
            <div className="zb-fmap__row">
              <Bar w={58} tone={2} />
              <span className="zb-fmap__arrow" aria-hidden />
              <Bar w={80} tone={3} />
            </div>
          </div>
        </Panel>
      );
    }
    const items: [string, string, number, "success" | "warning"][] = [
      ["Linen shirt", "Dhaka", 32, "success"],
      ["Clay mug", "Chattogram", 18, "success"],
    ];
    return (
      <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 680, left: 90 } : undefined}>
        <Head title="Stock">
          <Badge tone="warning" dot>
            1 low
          </Badge>
        </Head>
        <div className="zb-table zb-table--stock" data-wide={wide || undefined}>
          <div className="zb-th">
            <T>Item</T>
            {wide ? <T>Location</T> : null}
            <T>On hand</T>
            <T>Status</T>
          </div>
          <div className="zb-tr" data-focus>
            <T className="zb-strong">Canvas tote</T>
            {wide ? <T className="zb-muted">Dhaka</T> : null}
            <Count value={s.on ? 204 : 4} className="zb-strong zb-num" />
            <Badge tone={s.on ? "success" : "warning"}>
              <Roll>{s.on ? "In stock" : "Low"}</Roll>
            </Badge>
          </div>
          {items.map(([n, l, q, t]) => (
            <div key={n} className="zb-tr">
              <T className="zb-strong">{n}</T>
              {wide ? <T className="zb-muted">{l}</T> : null}
              <T className="zb-text zb-num">{q}</T>
              <Badge tone={t}>In stock</Badge>
            </div>
          ))}
          {[[84, 26], [104, 22], [70, 30]].map(([a, b], i) => (
            <div key={i} className="zb-tr">
              <Bar w={a} tone={3} />
              {wide ? <Bar w={60} tone={2} /> : null}
              <Bar w={b} tone={2} />
              <Bar w={54} h={18} r={9} tone={1} />
            </div>
          ))}
        </div>
      </Panel>
    );
  },
});

/* ------------------------------------------------------------------ */
/* kanban: one card moves a column                                       */
/* ------------------------------------------------------------------ */

const BOARDS: Record<string, { cols: string[]; card: string; tag: string }> = {
  sprint: { cols: ["To do", "In progress", "Review"], card: "Invoice export", tag: "Billing" },
  research: { cols: ["Unsorted", "Confusing", "Worked"], card: "Missed the save button", tag: "Session 3" },
  pipeline: { cols: ["Lead", "Proposal", "Won"], card: "Nokshi Studio", tag: "৳480,000" },
  hiring: { cols: ["Sourced", "Applied", "Interview"], card: "Farhan Ahmed", tag: "Engineer" },
  admissions: { cols: ["Enquiry", "Applied", "Enrolled"], card: "Nusrat Jahan", tag: "Class 6" },
};

export const kanban = define({
  label: (v) => `Sample board: a card moves to the next column (${(BOARDS[v ?? ""] ?? BOARDS.sprint).cols.join(", ")}).`,
  initial: { col: 1 },
  poster: { col: 2 },
  script: beats<{ col: number }>([450, { col: 2 }]),
  render: (s, { wide, variant }) => {
    const b = BOARDS[variant ?? ""] ?? BOARDS.sprint;
    const colW = wide ? 240 : 150;
    const fillers = [
      [[70, 48], [92, 40]],
      [[84, 36]],
      [[64, 52], [76, 30]],
    ];
    return (
      <div className="zb-board" style={{ ["--col" as string]: `${colW}px` }}>
        {b.cols.map((c, i) => (
          <div key={c} className="zb-col">
            <div className="zb-col__head">
              <T className="zb-strong">{c}</T>
              <T className="zb-muted zb-num">{fillers[i].length + (i === s.col ? 1 : 0)}</T>
            </div>
            {i === 1 || i === 2 ? <div className="zb-col__slot" data-open={(i === s.col) || undefined} /> : null}
            {fillers[i].map(([x, y], j) => (
              <div key={j} className="zb-kcard">
                <Bar w={x} tone={3} />
                <Bar w={y} tone={2} />
              </div>
            ))}
          </div>
        ))}
        <div className="zb-kcard zb-kcard--focus" style={{ transform: `translateX(${s.col * (colW + 12)}px)` }}>
          <T className="zb-strong">{b.card}</T>
          <div className="zb-kcard__meta">
            <Badge tone="accent">{b.tag}</Badge>
            <Avatar name="Nadia Rahman" size={20} />
          </div>
        </div>
      </div>
    );
  },
});

/* ------------------------------------------------------------------ */
/* form: an enquiry sent, landing in the inbox                          */
/* ------------------------------------------------------------------ */

export const form = define({
  label: () => "Sample enquiry form: the message is sent and lands in the inbox.",
  initial: { sent: false },
  poster: { sent: true },
  script: beats<{ sent: boolean }>([550, { sent: true }]),
  render: (s, { wide }) => (
    <>
      <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 420 } : undefined}>
        <Head title="Start a project" />
        <div className="zb-fields">
          <div className="zb-field">
            <T className="zb-muted">Name</T>
            <div className="zb-input">
              <T className="zb-strong">Farhan Ali</T>
            </div>
          </div>
          <div className="zb-field">
            <T className="zb-muted">Email</T>
            <div className="zb-input">
              <T className="zb-strong">farhan@example.com</T>
            </div>
          </div>
          <div className="zb-field">
            <T className="zb-muted">Message</T>
            <div className="zb-input zb-input--area">
              <T className="zb-strong" wrap>
                We need a booking page for our clinic.
              </T>
            </div>
          </div>
          <Button variant="primary" size="large" className="zb-wide-btn">
            <States value={s.sent ? "sent" : "send"} states={{ send: "Send message", sent: "Sent" }} />
          </Button>
        </div>
      </Panel>
      {wide ? (
        <Panel className="zb-side" raised style={{ left: 476 }}>
          <Head title="Inbox">
            <Badge tone="accent">
              <Roll>{s.sent ? "3 new" : "2 new"}</Roll>
            </Badge>
          </Head>
          <div className="zb-list">
            <Collapse open={s.sent} reveal="drop">
              <div className="zb-item">
                <Avatar name="Farhan Ali" tone="accent" size={24} />
                <div className="zb-item__body">
                  <T className="zb-strong">Farhan Ali</T>
                  <T className="zb-muted">Booking page for a clinic</T>
                </div>
                <T className="zb-muted">now</T>
              </div>
            </Collapse>
            <FillerRows widths={[[110, 26], [86, 30], [124, 24], [96, 28]]} />
          </div>
        </Panel>
      ) : (
        <Toast show={s.sent} className="zb-toast">
          New enquiry in the inbox
        </Toast>
      )}
    </>
  ),
});

/* ------------------------------------------------------------------ */
/* role-matrix: one permission switched on                              */
/* ------------------------------------------------------------------ */

const PERMS = ["Billing", "Invoices", "Reports", "Settings", "Members"];
const GRANTS = [
  [1, 1, 0],
  [1, 1, 1],
  [1, 1, 0],
  [1, 0, 0],
  [1, 1, 0],
];

export const roleMatrix = define({
  label: () => "Sample roles and permissions grid: members are given access to reports.",
  initial: { on: false },
  poster: { on: true },
  script: beats<{ on: boolean }>([500, { on: true }]),
  render: (s, { wide }) => (
    <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 560, left: 150 } : undefined}>
      <Head title="Roles" />
      <div className="zb-matrix">
        <span />
        {["Owner", "Admin", "Member"].map((r) => (
          <T key={r} className="zb-muted zb-matrix__col">
            {r}
          </T>
        ))}
        {PERMS.map((p, i) => (
          <div key={p} className="zb-matrix__row" data-focus={p === "Reports" || undefined}>
            <T className={p === "Reports" ? "zb-strong" : "zb-text"}>{p}</T>
            {GRANTS[i].map((g, j) => {
              const on = p === "Reports" && j === 2 ? s.on : !!g;
              return (
                <span key={j} className="zb-matrix__cell">
                  <Check on={on} size={16} />
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </Panel>
  ),
});

/* ------------------------------------------------------------------ */
/* billing: monthly to yearly                                           */
/* ------------------------------------------------------------------ */

export const billing = define({
  label: () => "Sample subscription screen: the plan switches from monthly to yearly billing.",
  initial: { yearly: 0 },
  poster: { yearly: 1 },
  script: beats<{ yearly: number }>([450, { yearly: 1 }]),
  render: (s, { wide }) => (
    <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 560, left: 150 } : undefined}>
      <Head title="Plan">
        <Segmented items={["Monthly", "Yearly"]} value={s.yearly} className="zb-seg" />
      </Head>
      <div className="zb-plans" data-wide={wide || undefined}>
        <div className="zb-plan">
          <T className="zb-muted">Starter</T>
          <Bar w={56} h={12} tone={3} />
          <Bar w={90} tone={2} />
        </div>
        <div className="zb-plan" data-on>
          <div className="zb-plan__top">
            <T className="zb-strong">Pro</T>
            <Badge tone="accent">Current</Badge>
          </div>
          <div className="zb-price">
            <Count value={s.yearly ? 490 : 49} format={(n) => money(n)} className="zb-big" />
            <T className="zb-muted">
              <Roll>{s.yearly ? "per year" : "per month"}</Roll>
            </T>
          </div>
          <T className="zb-muted">Sample pricing</T>
        </div>
      </div>
      <div className="zb-card-row">
        <BrandMark brand="visa" size={20} />
        <T className="zb-strong">Visa ending 4242</T>
        <span className="zb-line__end">
          <T className="zb-muted">Default</T>
        </span>
      </div>
    </Panel>
  ),
});

/* ------------------------------------------------------------------ */
/* command-bar: typing narrows the list                                 */
/* ------------------------------------------------------------------ */

const COMMANDS = [
  { label: "New invoice", hint: ["N"], words: "new invoice" },
  { label: "Go to clients", hint: ["G", "C"], words: "go to clients" },
  { label: "Invite a teammate", hint: ["I"], words: "invite a teammate" },
  { label: "Invoices", hint: ["G", "I"], words: "invoices" },
];

export const commandBar = define({
  label: () => "Sample command palette: typing narrows the list to invoices.",
  initial: { q: "" },
  poster: { q: "inv" },
  script: async (a) => {
    for (const q of ["i", "in", "inv"]) {
      await a.wait(q === "i" ? 400 : 140);
      await a.set({ q });
    }
    await a.wait(2400);
  },
  render: (s, { wide }) => {
    const matches = COMMANDS.filter((c) => !s.q || c.words.split(" ").some((w) => w.startsWith(s.q)));
    return (
      <Panel className="zb-main zb-palette" data-wide={wide || undefined} style={wide ? { width: 520, left: 170 } : undefined}>
        <div className="zb-palette__field">
          <span className="zb-search-glyph" aria-hidden />
          {s.q ? <T className="zb-strong zb-typed">{s.q}</T> : <T className="zb-muted">Type a command or search</T>}
          <span className="zb-caret" aria-hidden />
          <span className="zb-line__end">
            <Kbd keys={["⌘", "K"]} />
          </span>
        </div>
        <div className="zb-palette__list">
          {COMMANDS.map((c) => {
            const open = matches.includes(c);
            return (
              <Collapse key={c.label} open={open}>
                <div className="zb-cmd" data-on={(open && matches[0] === c) || undefined}>
                  <T className="zb-strong">{c.label}</T>
                  <span className="zb-line__end">
                    <Kbd keys={c.hint} plain />
                  </span>
                </div>
              </Collapse>
            );
          })}
        </div>
      </Panel>
    );
  },
});

/* ------------------------------------------------------------------ */
/* audit-log: a new entry lands at the top                              */
/* ------------------------------------------------------------------ */

type LogRow = { who: string; what: string; when: string; tone?: "success" | "warning" | "danger" | "accent" | "neutral"; tag?: string };

const LOGS: Record<string, { title: string; fresh: LogRow; rows: LogRow[] }> = {
  activity: {
    title: "Activity",
    fresh: { who: "Nadia Rahman", what: "marked INV-0142 as paid", when: "now", tone: "success", tag: "Paid" },
    rows: [
      { who: "Tanvir Hossain", what: "changed Sara's role to Admin", when: "2m" },
      { who: "Sara Kabir", what: "exported the November report", when: "14m" },
    ],
  },
  updates: {
    title: "Updates",
    fresh: { who: "next", what: "16.0.9 to 16.0.10", when: "now", tone: "success", tag: "Tests passed" },
    rows: [
      { who: "react", what: "19.0.0 to 19.1.0", when: "2d", tone: "success", tag: "Merged" },
      { who: "zod", what: "4.1.4 to 4.1.5", when: "6d", tone: "success", tag: "Merged" },
    ],
  },
  ai: {
    title: "Model calls",
    fresh: { who: "extract", what: "invoice_0412.pdf · 1.4 s", when: "now", tone: "neutral", tag: "৳0.4" },
    rows: [
      { who: "search", what: "refund policy · 0.8 s", when: "1m", tone: "neutral", tag: "৳0.1" },
      { who: "summarise", what: "Q3 board notes · 2.1 s", when: "5m", tone: "neutral", tag: "৳0.6" },
    ],
  },
  alerts: {
    title: "Alerts",
    fresh: { who: "Tanvir Hossain", what: "resolved API response time high", when: "now", tone: "success", tag: "Resolved" },
    rows: [
      { who: "Monitor", what: "Disk 80% on db-1", when: "3h", tone: "warning", tag: "Open" },
      { who: "Monitor", what: "Certificate renewed", when: "1d", tone: "neutral", tag: "Info" },
    ],
  },
};

const isPerson = (who: string) => /\s/.test(who);

function LogLine({ r, focus }: { r: LogRow; focus?: boolean }) {
  return (
    <div className="zb-log" data-focus={focus || undefined}>
      {isPerson(r.who) ? <Avatar name={r.who} size={22} tone={focus ? "accent" : "person"} /> : <span className="zb-code zb-code--tag">{r.who}</span>}
      <T className="zb-text zb-log__what">
        {isPerson(r.who) ? <span className="zb-strong">{r.who.split(" ")[0]} </span> : null}
        {r.what}
      </T>
      <span className="zb-line__end zb-log__end">
        {r.tag ? <Badge tone={r.tone ?? "neutral"}>{r.tag}</Badge> : null}
        <T className="zb-muted zb-log__when">{r.when}</T>
      </span>
    </div>
  );
}

export const auditLog = define({
  label: (v) => `Sample ${(LOGS[v ?? ""] ?? LOGS.activity).title.toLowerCase()} log: a new entry arrives at the top.`,
  initial: { on: false },
  poster: { on: true },
  script: beats<{ on: boolean }>([500, { on: true }]),
  render: (s, { wide, variant }) => {
    const log = LOGS[variant ?? ""] ?? LOGS.activity;
    return (
      <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 680, left: 90 } : undefined}>
        <Head title={log.title} />
        <div className="zb-list">
          <Collapse open={s.on} reveal="drop">
            <LogLine r={log.fresh} focus />
          </Collapse>
          {log.rows.map((r) => (
            <LogLine key={r.what} r={r} />
          ))}
          <FillerRows widths={[[150, 30], [120, 26], [170, 34]]} />
        </div>
      </Panel>
    );
  },
});
