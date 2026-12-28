
import { Avatar, Badge, Bar, Button, Check, Collapse, Count, Meter, Roll, Segmented, Spinner, States } from "@/components/stage";

import { define, FillerRows, Head, Panel, T } from "../shared";

/* ------------------------------------------------------------------ */
/* webhook-log: a failed event retried and delivered                    */
/* ------------------------------------------------------------------ */

export const webhookLog = define({
  label: () => "Sample webhook event log: a failed delivery is retried and succeeds.",
  initial: { st: 0 },
  poster: { st: 2 },
  script: async (a) => {
    await a.wait(400);
    await a.set({ st: 1 });
    await a.wait(900);
    await a.set({ st: 2 });
    await a.wait(2400);
  },
  render: (s, { wide }) => {
    const rows: [string, string, string][] = [
      ["payment.succeeded", "200", "12:04:11"],
      ["order.created", "200", "12:04:09"],
    ];
    return (
      <>
        <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 500 } : undefined}>
          <Head title="Webhook events" sub="hooks.dokan.test/payments" />
          <div className="zb-list">
            <div className="zb-event" data-focus>
              <span className="zb-code">invoice.paid</span>
              <span className="zb-line__end zb-event__end">
                {s.st === 1 ? <Spinner size={14} /> : null}
                <Badge tone={s.st === 2 ? "success" : s.st === 1 ? "neutral" : "danger"}>
                  <Roll>{s.st === 2 ? "200" : s.st === 1 ? "Retrying" : "500"}</Roll>
                </Badge>
                <T className="zb-muted zb-num">12:04:15</T>
              </span>
            </div>
            {rows.map(([e, c, t]) => (
              <div key={e} className="zb-event">
                <span className="zb-code">{e}</span>
                <span className="zb-line__end zb-event__end">
                  <Badge tone="success">{c}</Badge>
                  <T className="zb-muted zb-num">{t}</T>
                </span>
              </div>
            ))}
            {[96, 120, 84].map((w, i) => (
              <div key={i} className="zb-event">
                <Bar w={w} h={7} tone={3} />
                <span className="zb-line__end zb-event__end">
                  <Bar w={30} h={18} r={9} tone={1} />
                  <Bar w={52} tone={2} />
                </span>
              </div>
            ))}
          </div>
        </Panel>
        {wide ? (
          <Panel className="zb-side zb-code-panel" raised style={{ left: 556, top: 60 }}>
            <T className="zb-muted">Payload</T>
            <pre className="zb-pre">
              {`{
  "type": "invoice.paid",
  "invoice": "INV-0142",
  "amount": 2400,
  "attempt": ${s.st === 0 ? 1 : 2}
}`}
            </pre>
          </Panel>
        ) : null}
      </>
    );
  },
});

/* ------------------------------------------------------------------ */
/* api-keys: a key copied (keys) or an environment switched (env)       */
/* ------------------------------------------------------------------ */

const ENVS = [
  { APP_URL: "https://staging.dokan.test", DB: "db-staging" },
  { APP_URL: "https://dokan.test", DB: "db-prod" },
];

export const apiKeys = define({
  label: (v) => (v === "env" ? "Sample environment variables: switching from staging to production, secrets stay masked." : "Sample API keys panel: keys are masked and one is copied."),
  initial: { on: 0 },
  poster: { on: 1 },
  script: async (a) => {
    await a.wait(450);
    await a.set({ on: 1 });
    await a.wait(2400);
  },
  render: (s, { wide, variant }) => {
    if (variant === "env") {
      const env = ENVS[s.on];
      return (
        <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 580, left: 140 } : undefined}>
          <Head title="Environment">
            <Segmented items={["Staging", "Production"]} value={s.on} className="zb-seg" />
          </Head>
          <div className="zb-list">
            <div className="zb-var">
              <span className="zb-code">APP_URL</span>
              <T className="zb-mono zb-var__val">
                <Roll>{env.APP_URL}</Roll>
              </T>
            </div>
            <div className="zb-var">
              <span className="zb-code">DATABASE</span>
              <T className="zb-mono zb-var__val">
                <Roll>{env.DB}</Roll>
              </T>
            </div>
            <div className="zb-var">
              <span className="zb-code">PAYMENT_KEY</span>
              <T className="zb-mono zb-var__val zb-muted">••••••••••••</T>
            </div>
            <div className="zb-var">
              <Bar w={84} h={7} tone={3} />
              <Bar w={120} h={7} tone={2} />
            </div>
          </div>
        </Panel>
      );
    }
    const keys: [string, string, string][] = [
      ["Server", "zd_prod_••••••••3f9a", "Created 3 Oct"],
      ["Test", "zd_test_••••••••8c21", "Created 12 Sep"],
    ];
    return (
      <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 600, left: 130 } : undefined}>
        <Head title="API keys">
          <Button size="small">New key</Button>
        </Head>
        <div className="zb-list">
          {keys.map(([n, k, d], i) => (
            <div key={n} className="zb-key" data-focus={i === 0 || undefined}>
              <div className="zb-item__body">
                <T className="zb-strong">{n}</T>
                <T className="zb-mono zb-muted">{k}</T>
              </div>
              <span className="zb-line__end zb-key__end">
                {wide ? <T className="zb-muted">{d}</T> : null}
                {i === 0 ? (
                  <Button size="small" variant={s.on ? "secondary" : "ghost"}>
                    <States value={s.on ? "b" : "a"} states={{ a: "Copy", b: "Copied" }} />
                  </Button>
                ) : (
                  <Button size="small" variant="ghost">
                    Copy
                  </Button>
                )}
              </span>
            </div>
          ))}
          <FillerRows disc={false} widths={[[90, 50], [70, 40]]} />
        </div>
      </Panel>
    );
  },
});

/* ------------------------------------------------------------------ */
/* pipeline: the last stages complete                                   */
/* ------------------------------------------------------------------ */

const PIPES: Record<string, { stages: string[]; done: string; commit: string }> = {
  deploy: { stages: ["Build", "Test", "Migrate", "Release"], done: "Deployed", commit: "Fix rounding on invoice totals" },
  release: { stages: ["Build", "Test", "Review", "Store"], done: "Submitted", commit: "Version 2.4 with offline notes" },
  sync: { stages: ["Fetch", "Map", "Write", "Done"], done: "Synced", commit: "Nightly customer sync" },
};

export const pipeline = define({
  label: (v) => `Sample pipeline: ${(PIPES[v ?? ""] ?? PIPES.deploy).stages.join(", ")}, the last two stages complete.`,
  initial: { at: 2 },
  poster: { at: 4 },
  script: async (a) => {
    await a.wait(500);
    await a.set({ at: 3 });
    await a.wait(800);
    await a.set({ at: 4 });
    await a.wait(2400);
  },
  render: (s, { wide, variant }) => {
    const p = PIPES[variant ?? ""] ?? PIPES.deploy;
    return (
      <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 804 } : undefined}>
        <Head title={p.commit} sub="main · a3f9c21">
          <Badge tone={s.at === 4 ? "success" : "accent"} dot>
            <Roll>{s.at === 4 ? p.done : "Running"}</Roll>
          </Badge>
        </Head>
        <div className="zb-stages" data-wide={wide || undefined}>
          {p.stages.map((st, i) => {
            const done = i < s.at;
            const running = i === s.at;
            return (
              <div key={st} className="zb-stage" data-done={done || undefined} data-running={running || undefined}>
                <span className="zb-stage__mark">{running ? <Spinner size={16} /> : <Check on={done} size={18} />}</span>
                <T className={done || running ? "zb-strong" : "zb-muted"}>{st}</T>
                <T className="zb-muted zb-num">{done ? `${[42, 96, 8, 21][i]}s` : running ? "" : "Waiting"}</T>
              </div>
            );
          })}
        </div>
        <div className="zb-foot">
          <Avatar name="Tanvir Hossain" size={22} />
          <T className="zb-muted">Merged by Tanvir</T>
        </div>
        <div className="zb-list zb-divided">
          <FillerRows disc={false} widths={[[180, 40], [140, 36], [200, 44], [120, 30]]} />
        </div>
      </Panel>
    );
  },
});

/* ------------------------------------------------------------------ */
/* uptime: a new check lands, response time updates                     */
/* ------------------------------------------------------------------ */

const BARS = Array.from({ length: 40 }, (_, i) => (i === 23 ? 1 : 0));

export const uptime = define({
  label: () => "Sample uptime monitor: daily checks with one slow day, and a new check arriving.",
  initial: { n: 0, ms: 184 },
  poster: { n: 1, ms: 176 },
  script: async (a) => {
    await a.wait(450);
    await a.set({ n: 1, ms: 176 });
    await a.wait(2400);
  },
  render: (s, { wide }) => {
    const count = wide ? 40 : 26;
    const bars = [...BARS.slice(0, count - 1 + s.n)].slice(-count);
    return (
      <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 620, left: 120 } : undefined}>
        <Head title="api.dokan.test">
          <Badge tone="success" dot>
            Operational
          </Badge>
        </Head>
        <div className="zb-uptime" style={{ ["--n" as string]: count }}>
          {bars.map((b, i) => (
            <span key={`${i}-${s.n}`} className="zb-uptime__bar" data-warn={b === 1 || undefined} data-new={(s.n === 1 && i === bars.length - 1) || undefined} />
          ))}
        </div>
        <div className="zb-uptime__legend">
          <T className="zb-muted">{wide ? "40 days ago" : "26 days ago"}</T>
          <T className="zb-muted">Today</T>
        </div>
        <div className="zb-stats">
          <div className="zb-stat">
            <T className="zb-big">99.98%</T>
            <T className="zb-muted">Sample uptime</T>
          </div>
          <div className="zb-stat">
            <Count value={s.ms} format={(n) => `${n} ms`} className="zb-big" />
            <T className="zb-muted">Response time</T>
          </div>
        </div>
      </Panel>
    );
  },
});

/* ------------------------------------------------------------------ */
/* backup: a backup runs (or an import)                                  */
/* ------------------------------------------------------------------ */

export const backup = define({
  label: (v) => (v === "migration" ? "Sample data import: a dry run passes, then the import runs." : "Sample backup schedule: a backup runs and a new snapshot is listed."),
  initial: { step: 0 },
  poster: { step: 2 },
  script: async (a) => {
    await a.wait(400);
    await a.set({ step: 1 });
    await a.wait(1000);
    await a.set({ step: 2 });
    await a.wait(2400);
  },
  render: (s, { wide, variant }) => {
    if (variant === "migration") {
      return (
        <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 560, left: 150 } : undefined}>
          <Head title="Import customers" sub="customers_2019.xlsx">
            <Badge tone={s.step === 2 ? "success" : "neutral"}>
              <Roll>{s.step === 2 ? "Imported" : "Dry run passed"}</Roll>
            </Badge>
          </Head>
          <div className="zb-stats">
            <div className="zb-stat">
              <T className="zb-big">1,240</T>
              <T className="zb-muted">Rows</T>
            </div>
            <div className="zb-stat">
              <T className="zb-big">1,236</T>
              <T className="zb-muted">Mapped</T>
            </div>
            <div className="zb-stat">
              <T className="zb-big">4</T>
              <T className="zb-muted">Need a look</T>
            </div>
          </div>
          <div className="zb-check">
            <T className="zb-text">
              <Roll>{s.step === 0 ? "Ready to import" : s.step === 1 ? "Importing" : "1,236 customers imported"}</Roll>
            </T>
            <Meter value={s.step === 0 ? 0 : 1} tone={s.step === 2 ? "success" : "accent"} />
          </div>
          <Button variant={s.step ? "secondary" : "primary"} size="medium">
            <States value={s.step ? "b" : "a"} states={{ a: "Run import", b: "Download report" }} />
          </Button>
        </Panel>
      );
    }
    return (
      <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 600, left: 130 } : undefined}>
        <Head title="Backups" sub="Nightly at 02:00, kept 30 days">
          <Button size="small" variant={s.step ? "secondary" : "primary"}>
            <States value={s.step === 1 ? "b" : "a"} states={{ a: "Back up now", b: "Backing up" }} />
          </Button>
        </Head>
        <div className="zb-list">
          <Collapse open={s.step > 0} reveal="drop">
            <div className="zb-snap" data-focus>
              {s.step === 2 ? <Check on size={18} /> : <Spinner size={16} />}
              <T className="zb-strong">30 Nov, 15:42</T>
              <span className="zb-line__end zb-snap__end">
                <Meter value={s.step === 2 ? 1 : 0.55} tone={s.step === 2 ? "success" : "accent"} className="zb-snap__meter" />
                <T className="zb-muted zb-num">1.2 GB</T>
              </span>
            </div>
          </Collapse>
          {["30 Nov, 02:00", "29 Nov, 02:00", "28 Nov, 02:00"].map((d) => (
            <div key={d} className="zb-snap">
              <Check on size={18} />
              <T className="zb-text">{d}</T>
              <span className="zb-line__end">
                <T className="zb-muted zb-num">1.2 GB</T>
              </span>
            </div>
          ))}
          <FillerRows disc={false} widths={[[90, 40]]} />
        </div>
      </Panel>
    );
  },
});
