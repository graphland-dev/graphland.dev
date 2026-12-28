import {
  Badge,
  Bar,
  Button,
  Collapse,
  Count,
  Roll,
  Segmented,
  States,
  Stream,
  Toggle,
} from "@/components/stage";

import { define, Head, Panel, T } from "../shared";

/* ------------------------------------------------------------------ */
/* cms-editor: draft to published (or English to Bangla)               */
/* ------------------------------------------------------------------ */

export const cmsEditor = define({
  label: (v) =>
    v === "translate"
      ? "Sample CMS page editor switching between English and Bangla."
      : "Sample CMS page editor: a draft is published.",
  initial: { on: 0 },
  poster: { on: 1 },
  script: async (a) => {
    await a.wait(450);
    await a.set({ on: 1 });
    await a.wait(2400);
  },
  render: (s, { wide, variant }) => {
    const translate = variant === "translate";
    const title = translate ? (s.on ? "আমাদের সম্পর্কে" : "About us") : "About us";
    const page = (
      <Panel
        className="zb-main zb-doc"
        data-wide={wide || undefined}
        style={wide ? { width: 560 } : undefined}
      >
        <div className="zb-doc__bar">
          <T className="zb-muted">Pages / </T>
          <T className="zb-strong">{translate ? "about" : "About us"}</T>
          <span className="zb-line__end">
            {translate ? (
              <Segmented items={["EN", "BN"]} value={s.on} className="zb-seg" />
            ) : (
              <Badge tone={s.on ? "success" : "neutral"} dot>
                <Roll>{s.on ? "Published" : "Draft"}</Roll>
              </Badge>
            )}
          </span>
        </div>
        <div className="zb-doc__body">
          <T className="zb-doc__title">
            <Roll>{title}</Roll>
          </T>
          <Bar w={300} h={7} tone={3} />
          <Bar w={270} h={7} tone={3} />
          <Bar w={220} h={7} tone={3} />
          <div className="zb-doc__media" />
        </div>
      </Panel>
    );
    const publish = (
      <Panel
        className="zb-sat"
        raised
        style={wide ? { left: 560, top: 92, width: 248 } : { right: 20, bottom: 18, width: 214 }}
      >
        <div className="zb-setting">
          <T className="zb-strong">{translate ? "Bangla version" : "Visible on site"}</T>
          <Toggle on={s.on === 1} />
        </div>
        {wide ? (
          <div className="zb-setting">
            <T className="zb-muted">Last edited</T>
            <T className="zb-text">Today, 10:42</T>
          </div>
        ) : null}
        <Button variant={s.on ? "secondary" : "primary"} size="medium" className="zb-wide-btn">
          <States
            value={s.on ? "b" : "a"}
            states={
              translate
                ? { a: "Add translation", b: "Translation live" }
                : { a: "Publish", b: "Published" }
            }
          />
        </Button>
      </Panel>
    );
    return (
      <>
        {page}
        {publish}
      </>
    );
  },
});

/* ------------------------------------------------------------------ */
/* score-dials: Lighthouse-style rings, re-run on hover                 */
/* ------------------------------------------------------------------ */

const DIALS: [string, number][] = [
  ["Performance", 95],
  ["Accessibility", 100],
  ["Best practices", 100],
  ["SEO", 100],
];

function Dial({
  label,
  value,
  p,
  size,
}: {
  label: string;
  value: number;
  p: number;
  size: number;
}) {
  const r = size / 2 - 4;
  const c = 2 * Math.PI * r;
  return (
    <div className="zb-dial">
      <span className="zb-dial__ring" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden>
          <circle cx={size / 2} cy={size / 2} r={r} className="zb-dial__track" />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            className="zb-dial__arc"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - (value / 100) * p)}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        </svg>
        <Count value={Math.round(value * p)} duration={900} className="zb-dial__num" />
      </span>
      <T className="zb-muted zb-dial__label">{label}</T>
    </div>
  );
}

export const scoreDials = define({
  label: () =>
    "Example audit targets shown as four score rings: performance, accessibility, best practices and SEO.",
  initial: { p: 1, running: false },
  poster: { p: 1, running: false },
  script: async (a) => {
    await a.wait(350);
    await a.set({ running: true });
    a.snap({ p: 0 });
    await a.wait(250);
    await a.set({ p: 1 });
    await a.wait(900);
    await a.set({ running: false });
    await a.wait(2400);
  },
  render: (s, { wide }) => (
    <Panel
      className="zb-main"
      data-wide={wide || undefined}
      style={wide ? { width: 620, left: 120 } : undefined}
    >
      <Head title="Page check" sub="Example targets">
        <Button size="small">
          <States value={s.running ? "r" : "i"} states={{ i: "Run again", r: "Running" }} />
        </Button>
      </Head>
      <div className="zb-dials" data-wide={wide || undefined}>
        {DIALS.map(([l, v]) => (
          <Dial key={l} label={l} value={v} p={s.p} size={wide ? 92 : 66} />
        ))}
      </div>
      <div className="zb-foot">
        <Bar w={120} tone={2} />
        <Bar w={60} tone={2} />
      </div>
    </Panel>
  ),
});

/* ------------------------------------------------------------------ */
/* search: an answer with sources (files) or a narrowing query (site)   */
/* ------------------------------------------------------------------ */

const ANSWER =
  "Annual plans can be refunded within 30 days of purchase. After that, the unused months are credited to the account.";

export const search = define({
  label: (v) =>
    v === "site"
      ? "Sample site search narrowing results as the query is typed."
      : "Sample search over company files: an answer streams in with its sources.",
  initial: { q: 0, words: 0 },
  poster: { q: 1, words: 40 },
  script: async (a) => {
    await a.wait(400);
    await a.set({ q: 1 });
    for (let i = 1; i <= 22; i++) {
      await a.wait(45);
      a.put({ words: i });
    }
    await a.wait(2400);
  },
  render: (s, { wide, variant }) => {
    if (variant === "site") {
      const query = s.q ? "delivery times" : "deliv";
      const results = [
        { t: "Delivery times and charges", keep: true },
        { t: "Delivery to outside Dhaka", keep: true },
        { t: "Delivery partners", keep: false },
        { t: "Deliver a gift card", keep: false },
      ];
      return (
        <Panel
          className="zb-main"
          data-wide={wide || undefined}
          style={wide ? { width: 560, left: 150 } : undefined}
        >
          <div className="zb-searchbox">
            <span className="zb-search-glyph" aria-hidden />
            <T className="zb-strong zb-typed">
              <Roll>{query}</Roll>
            </T>
            <span className="zb-caret" aria-hidden />
          </div>
          <div className="zb-list">
            {results.map((r) => (
              <Collapse key={r.t} open={!s.q || r.keep}>
                <div className="zb-result">
                  <T className="zb-strong">{r.t}</T>
                  <Bar w={r.keep ? 230 : 190} tone={2} />
                </div>
              </Collapse>
            ))}
            <div className="zb-result">
              <Bar w={150} h={7} tone={3} />
              <Bar w={210} tone={2} />
            </div>
          </div>
        </Panel>
      );
    }
    return (
      <Panel
        className="zb-main"
        data-wide={wide || undefined}
        style={wide ? { width: 600, left: 130 } : undefined}
      >
        <div className="zb-searchbox">
          <span className="zb-search-glyph" aria-hidden />
          <T className="zb-strong zb-typed">Refund policy for annual plans</T>
        </div>
        <Collapse open={s.q === 1} reveal="drop">
          <div className="zb-answer">
            <Stream text={ANSWER} count={s.words} className="zb-answer__text" />
            <div className="zb-sources">
              <Badge>Terms.pdf · p. 4</Badge>
              <Badge>Billing FAQ.docx</Badge>
            </div>
          </div>
        </Collapse>
        <div className="zb-list">
          {[
            ["Terms.pdf", "Updated 3 Oct"],
            ["Billing FAQ.docx", "Updated 12 Sep"],
          ].map(([f, d]) => (
            <div key={f} className="zb-file">
              <span className="zb-file__icon" aria-hidden />
              <T className="zb-strong">{f}</T>
              <span className="zb-line__end">
                <T className="zb-muted">{d}</T>
              </span>
            </div>
          ))}
          <div className="zb-file">
            <span className="zb-file__icon" aria-hidden />
            <Bar w={110} tone={3} />
            <span className="zb-line__end">
              <Bar w={60} tone={2} />
            </span>
          </div>
        </div>
      </Panel>
    );
  },
});
