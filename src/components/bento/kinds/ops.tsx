
import { Avatar, Badge, Bar, Button, Chart, Check, Collapse, Count, Facepile, Meter, Roll, States } from "@/components/stage";

import { define, FillerRows, Head, money, Panel, T } from "../shared";

/* ------------------------------------------------------------------ */
/* invoice: marked paid, ledger lines posted                            */
/* ------------------------------------------------------------------ */

export const invoice = define({
  label: () => "Sample invoice marked as paid, with the matching ledger entry posted.",
  initial: { paid: false, posted: false },
  poster: { paid: true, posted: true },
  script: async (a) => {
    await a.wait(450);
    await a.set({ paid: true });
    await a.wait(450);
    await a.set({ posted: true });
    await a.wait(2400);
  },
  render: (s, { wide }) => {
    const ledger = (
      <div className="zb-ledger">
        <div className="zb-ledger__row">
          <T className="zb-muted">Dr</T>
          <T className="zb-strong">Bank</T>
          <T className="zb-num zb-strong">2,400.00</T>
        </div>
        <div className="zb-ledger__row">
          <T className="zb-muted">Cr</T>
          <T className="zb-strong">Receivables</T>
          <T className="zb-num zb-strong">2,400.00</T>
        </div>
      </div>
    );
    return (
      <>
        <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 480 } : undefined}>
          <Head title="INV-0142" sub="Karim Traders">
            <Badge tone={s.paid ? "success" : "warning"}>
              <Roll>{s.paid ? "Paid" : "Sent"}</Roll>
            </Badge>
          </Head>
          <div className="zb-lines">
            {[
              [150, 52],
              [120, 46],
              [168, 40],
            ].map(([a, b], i) => (
              <div key={i} className="zb-line">
                <Bar w={a} tone={3} />
                <span className="zb-line__end">
                  <Bar w={b} tone={2} />
                </span>
              </div>
            ))}
          </div>
          <div className="zb-total">
            <T className="zb-muted">Total due</T>
            <T className="zb-big zb-big--sm">৳240,000</T>
          </div>
          <Button variant={s.paid ? "secondary" : "primary"} size="large" className="zb-wide-btn">
            <States value={s.paid ? "b" : "a"} states={{ a: "Mark as paid", b: "Paid on 30 Nov" }} />
          </Button>
          {wide ? null : (
            <Collapse open={s.posted} reveal="drop">
              {ledger}
            </Collapse>
          )}
        </Panel>
        {wide ? (
          <Panel className="zb-side" raised style={{ left: 536, top: 64 }}>
            <Head title="Journal entry" sub="Posted automatically" />
            <Collapse open={s.posted} reveal="drop">
              {ledger}
            </Collapse>
            <FillerRows disc={false} widths={[[90, 50], [110, 50]]} />
          </Panel>
        ) : null}
      </>
    );
  },
});

/* ------------------------------------------------------------------ */
/* payroll: a run checked and approved                                  */
/* ------------------------------------------------------------------ */

export const payroll = define({
  label: () => "Sample monthly payroll run: the run is checked and approved.",
  initial: { step: 0 },
  poster: { step: 2 },
  script: async (a) => {
    await a.wait(400);
    await a.set({ step: 1 });
    await a.wait(900);
    await a.set({ step: 2 });
    await a.wait(2400);
  },
  render: (s, { wide }) => (
    <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 560, left: 150 } : undefined}>
      <Head title="November payroll" sub="24 people">
        <Badge tone={s.step === 2 ? "success" : "neutral"}>
          <Roll>{s.step === 2 ? "Approved" : "Draft"}</Roll>
        </Badge>
      </Head>
      <div className="zb-kpis">
        <div className="zb-kpi zb-kpi--lead">
          <T className="zb-muted">Net pay</T>
          <T className="zb-big">৳3,194,000</T>
        </div>
        <div className="zb-kpi">
          <T className="zb-muted">Deductions</T>
          <T className="zb-strong zb-num">৳666,000</T>
        </div>
      </div>
      <div className="zb-check">
        <T className="zb-text">
          <Roll>{s.step === 0 ? "Ready to check" : s.step === 1 ? "Checking 24 payslips" : "All 24 payslips checked"}</Roll>
        </T>
        <Meter value={s.step === 0 ? 0.08 : 1} tone={s.step === 2 ? "success" : "accent"} />
      </div>
      <div className="zb-foot">
        <Facepile names={["Nadia Rahman", "Tanvir Hossain", "Sara Kabir", "Imran Chowdhury"]} size={22} />
        <span className="zb-line__end">
          <Button variant={s.step === 2 ? "secondary" : "primary"} size="medium">
            <States value={s.step === 2 ? "b" : "a"} states={{ a: "Approve run", b: "Approved" }} />
          </Button>
        </span>
      </div>
      <div className="zb-list zb-divided">
        <FillerRows widths={[[120, 56], [96, 52], [140, 60], [110, 48]]} />
      </div>
    </Panel>
  ),
});

/* ------------------------------------------------------------------ */
/* approval: leave, review or purchase request approved                 */
/* ------------------------------------------------------------------ */

const REQUESTS: Record<string, { who: string; title: string; detail: string; fieldLabel?: string; before?: string; after?: string }> = {
  leave: { who: "Nadia Rahman", title: "Annual leave, 3 days", detail: "12 to 14 Dec · 9 days left" },
  purchase: { who: "Tanvir Hossain", title: "Reorder canvas totes", detail: "200 units · ৳184,000" },
  review: { who: "Extraction", title: "Check one field", detail: "invoice_0412.pdf", fieldLabel: "Total", before: "৳124,?00", after: "৳124,000" },
};

export const approval = define({
  label: (v) =>
    v === "review"
      ? "Sample review queue: a person corrects a low-confidence field and approves it."
      : "Sample approval card: a request is approved in one click.",
  initial: { fixed: false, ok: false },
  poster: { fixed: true, ok: true },
  script: async (a) => {
    await a.wait(400);
    await a.set({ fixed: true });
    await a.wait(500);
    await a.set({ ok: true });
    await a.wait(2400);
  },
  render: (s, { wide, variant }) => {
    const r = REQUESTS[variant ?? ""] ?? REQUESTS.leave;
    const review = variant === "review";
    return (
      <>
        {wide ? (
          <Panel className="zb-main" data-wide style={{ width: 440 }}>
            <Head title={review ? "Review queue" : "Requests"}>
              <Badge>
                <Roll>{s.ok ? "2 waiting" : "3 waiting"}</Roll>
              </Badge>
            </Head>
            <div className="zb-list">
              <div className="zb-item" data-focus>
                {review ? <span className="zb-code zb-code--tag">AI</span> : <Avatar name={r.who} tone="accent" size={24} />}
                <T className="zb-strong">{r.title}</T>
              </div>
              <FillerRows widths={[[130, 40], [100, 36], [150, 44], [110, 30]]} />
            </div>
          </Panel>
        ) : null}
        <Panel className={wide ? "zb-side zb-request" : "zb-main zb-request"} style={wide ? { left: 420, top: 72, width: 400 } : undefined} raised={wide}>
          <div className="zb-item">
            {review ? <span className="zb-code zb-code--tag">AI</span> : <Avatar name={r.who} tone="accent" size={32} />}
            <div className="zb-item__body">
              <T className="zb-strong">{r.title}</T>
              <T className="zb-muted">{review ? r.detail : `${r.who} · ${r.detail}`}</T>
            </div>
          </div>
          {review ? (
            <div className="zb-field">
              <div className="zb-field__label">
                <T className="zb-muted">{r.fieldLabel}</T>
                <Badge tone={s.fixed ? "success" : "warning"}>
                  <Roll>{s.fixed ? "Checked" : "Low confidence"}</Roll>
                </Badge>
              </div>
              <div className="zb-input" data-focus={!s.fixed || undefined}>
                <T className="zb-strong zb-num">
                  <Roll>{s.fixed ? r.after! : r.before!}</Roll>
                </T>
              </div>
            </div>
          ) : (
            <div className="zb-balance">
              <Meter value={variant === "purchase" ? 0.35 : 0.62} tone="ink" />
              <T className="zb-muted">{variant === "purchase" ? "Budget used this month" : "Leave used this year"}</T>
            </div>
          )}
          <div className="zb-actions">
            <Button size="medium">{review ? "Skip" : "Decline"}</Button>
            <Button variant={s.ok ? "secondary" : "primary"} size="medium">
              <States
                value={s.ok ? "b" : "a"}
                states={{
                  a: "Approve",
                  b: (
                    <span className="zb-inline">
                      <Check on size={14} /> Approved
                    </span>
                  ),
                }}
              />
            </Button>
          </div>
          {wide ? null : (
            <div className="zb-list zb-divided">
              <FillerRows widths={[[130, 40], [100, 36], [150, 44]]} />
            </div>
          )}
        </Panel>
      </>
    );
  },
});

/** Sample figures per report kind: care plan (default), school results and store sales. */
const REPORTS: Record<string, { title: string; describe: string; stats: [number, string][]; chartLabel: string; chart: number[] }> = {
  care: {
    title: "November report",
    describe: "updates applied, requests closed and a chart of hours",
    stats: [[14, "Updates applied"], [9, "Requests closed"], [0, "Failed backups"]],
    chartLabel: "Hours used by week",
    chart: [3, 5, 2, 4],
  },
  grades: {
    title: "Term results, Class 6",
    describe: "students, average marks and marks by subject",
    stats: [[42, "Students"], [78, "Average mark"], [3, "Need support"]],
    chartLabel: "Average by subject",
    chart: [4, 5, 3, 4],
  },
  sales: {
    title: "November sales",
    describe: "orders, returns and sales by week",
    stats: [[312, "Orders"], [7, "Returns"], [18, "Low stock items"]],
    chartLabel: "Orders by week",
    chart: [3, 4, 5, 4],
  },
};

/* ------------------------------------------------------------------ */
/* report: the month's report, sent                                     */
/* ------------------------------------------------------------------ */

export const report = define({
  label: (v) => `Sample report: ${(REPORTS[v ?? ""] ?? REPORTS.care).describe}, then sent.`,
  initial: { sent: false },
  poster: { sent: true },
  script: async (a) => {
    await a.wait(500);
    await a.set({ sent: true });
    await a.wait(2400);
  },
  render: (s, { wide, variant }) => {
    const r = REPORTS[variant ?? ""] ?? REPORTS.care;
    const stats = wide ? r.stats : r.stats.slice(0, 2);
    return (
      <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 560, left: 150 } : undefined}>
        <Head title={r.title} sub="Sample figures">
          <Button size="small" variant={s.sent ? "secondary" : "primary"}>
            <States value={s.sent ? "b" : "a"} states={{ a: "Send", b: "Sent" }} />
          </Button>
        </Head>
        <div className="zb-stats">
          {stats.map(([value, label]) => (
            <div key={label} className="zb-stat">
              <Count value={value} className="zb-big" />
              <T className="zb-muted">{label}</T>
            </div>
          ))}
        </div>
        <T className="zb-muted">{r.chartLabel}</T>
        <Chart data={r.chart} kind="bars" width={wide ? 260 : 200} height={56} className="zb-chart" />
        <div className="zb-list zb-divided">
          <FillerRows disc={false} widths={[[140, 40], [110, 36]]} />
        </div>
      </Panel>
    );
  },
});

/* ------------------------------------------------------------------ */
/* tickets: a request resolved                                          */
/* ------------------------------------------------------------------ */

export const tickets = define({
  label: () => "Sample support queue: a high-priority request is resolved.",
  initial: { done: false },
  poster: { done: true },
  script: async (a) => {
    await a.wait(500);
    await a.set({ done: true });
    await a.wait(2400);
  },
  render: (s, { wide }) => {
    const rows: { t: string; p: string; pt: "danger" | "neutral" | "warning"; st: string; who: string; focus?: boolean }[] = [
      { t: "Checkout button not responding", p: "High", pt: "danger", st: s.done ? "Resolved" : "Open", who: "Tanvir Hossain", focus: true },
      { t: "Add a FAQ page", p: "Normal", pt: "neutral", st: "In progress", who: "Sara Kabir" },
      { t: "Update team photos", p: "Low", pt: "neutral", st: "Open", who: "Nadia Rahman" },
    ];
    return (
      <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 700, left: 80 } : undefined}>
        <Head title="Requests">
          <Badge>
            <Roll>{s.done ? "2 open" : "3 open"}</Roll>
          </Badge>
        </Head>
        <div className="zb-list">
          {rows.map((r) => (
            <div key={r.t} className="zb-ticket" data-focus={r.focus || undefined} data-wide={wide || undefined}>
              <Badge tone={r.pt}>{r.p}</Badge>
              <T className="zb-strong zb-ticket__title">{r.t}</T>
              <span className="zb-line__end zb-ticket__end">
                {wide ? <Avatar name={r.who} size={20} /> : null}
                <Badge tone={r.focus && s.done ? "success" : r.st === "In progress" ? "accent" : "neutral"}>
                  <Roll>{r.st}</Roll>
                </Badge>
              </span>
            </div>
          ))}
          {[[160, 44], [130, 52]].map(([a, b], i) => (
            <div key={i} className="zb-ticket">
              <Bar w={44} h={18} r={9} tone={1} />
              <Bar w={a} tone={3} />
              <span className="zb-line__end">
                <Bar w={b} h={18} r={9} tone={1} />
              </span>
            </div>
          ))}
        </div>
      </Panel>
    );
  },
});
