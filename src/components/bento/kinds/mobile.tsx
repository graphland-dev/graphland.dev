
import { GlassArt } from "@/components/glass/illustrations";

import { Avatar, Badge, Bar, Button, Check, Collapse, Count, LockScreen, Notification, Phone, Roll, Row, Spinner, WALLPAPER } from "@/components/stage";

import { define, Head, Panel, T } from "../shared";

/* ------------------------------------------------------------------ */
/* phone-screen: offline changes sync (or a prototype step advances)    */
/* ------------------------------------------------------------------ */

const VISITS = [
  { name: "Lakeview Pharmacy", time: "9:30", done: true },
  { name: "Green Leaf Clinic", time: "11:00", done: true },
  { name: "Riverside Store", time: "13:15", done: false },
];

export const phoneScreen = define({
  label: (v) =>
    v === "prototype"
      ? "Sample app prototype on a phone: the onboarding moves to its next step."
      : "Sample field app on a phone: changes saved offline are synced when the connection returns.",
  initial: { synced: false },
  poster: { synced: true },
  script: async (a) => {
    await a.wait(500);
    await a.set({ synced: true });
    await a.wait(2400);
  },
  render: (s, { wide, variant }) => {
    if (variant === "prototype") {
      return (
        <Phone width={wide ? 300 : 280} className="zb-phone" style={wide ? { left: 120 } : undefined}>
          <div className="zb-app zb-app--onboard">
            <div className="zb-onboard__art" data-step={s.synced ? 2 : 1}>
              <span />
              <span />
              <span />
            </div>
            <div className="zb-onboard__copy">
              <T className="zb-app__title">
                <Roll>{s.synced ? "Invite your team" : "Create a workspace"}</Roll>
              </T>
              <Bar w={250} h={9} tone={3} />
              <Bar w={190} h={9} tone={3} />
            </div>
            <div className="zb-dots">
              {[1, 2, 3].map((i) => (
                <span key={i} data-on={(s.synced ? i === 2 : i === 1) || undefined} />
              ))}
            </div>
            <Button variant="primary" size="large" className="zb-app__cta">
              Continue
            </Button>
          </div>
        </Phone>
      );
    }
    return (
      <>
        <Phone width={wide ? 300 : 280} className="zb-phone" style={wide ? { left: 100 } : undefined}>
          <div className="zb-app">
            <div className="zb-app__bar">
              <T className="zb-app__title">Today</T>
              <Badge tone={s.synced ? "success" : "warning"} dot className="zb-app__sync">
                <Roll>{s.synced ? "Synced" : "Offline, 3 changes"}</Roll>
              </Badge>
            </div>
            {VISITS.map((v) => (
              <Row
                key={v.name}
                lead={<Check on={v.done} size={22} />}
                title={<T>{v.name}</T>}
                subtitle={<T>{v.time}</T>}
              />
            ))}
            <Row lead={<Bar w={22} h={22} r={11} tone={2} />} title={<Bar w={150} tone={3} />} subtitle={<Bar w={60} tone={2} />} />
          </div>
        </Phone>
        {wide ? (
          <Panel className="zb-side" raised style={{ left: 470, top: 76 }}>
            <Head title="Sync queue" />
            <div className="zb-list">
              {["Visit marked done", "Photo attached", "Note added"].map((t, i) => (
                <div key={t} className="zb-item">
                  {s.synced ? <Check on size={18} /> : i === 0 ? <Spinner size={16} /> : <Check on={false} size={18} />}
                  <T className="zb-strong">{t}</T>
                  <span className="zb-line__end">
                    <T className="zb-muted">Riverside Store</T>
                  </span>
                </div>
              ))}
            </div>
          </Panel>
        ) : null}
      </>
    );
  },
});

/* ------------------------------------------------------------------ */
/* push: a notification arrives on the lock screen                      */
/* ------------------------------------------------------------------ */

function AppIcon() {
  return (
    <span className="zb-appicon" aria-hidden>
      <GlassArt name="delivery" size={24} />
    </span>
  );
}

const PUSHES: Record<string, { title: string; body: string; oldTitle: string; oldBody: string }> = {
  order: {
    title: "Your order is on the way",
    body: "Order 2041 left the store. Arriving around 6:30 pm.",
    oldTitle: "Order confirmed",
    oldBody: "We have your order and will text you when it ships.",
  },
  clinic: {
    title: "Appointment confirmed",
    body: "Tuesday 12 Dec at 10:30. Reply C to cancel.",
    oldTitle: "Test results ready",
    oldBody: "Your report from last week is in the patient portal.",
  },
};

export const push = define({
  label: (v) => `Sample push notification arriving on a phone's lock screen: ${v === "clinic" ? "an appointment is confirmed" : "an order is out for delivery"}.`,
  initial: { on: false },
  poster: { on: true },
  script: async (a) => {
    await a.wait(450);
    await a.set({ on: true });
    await a.wait(2400);
  },
  render: (s, { wide, variant }) => {
    const m = PUSHES[variant ?? ""] ?? PUSHES.order;
    return (
      <Phone width={wide ? 320 : 290} dark wallpaper={WALLPAPER} className="zb-phone zb-phone--center">
        <LockScreen stack="top" controls={false}>
          <Collapse open={s.on} reveal="drop">
            <Notification icon={<AppIcon />} title={m.title} body={m.body} />
          </Collapse>
          <Notification icon={<AppIcon />} title={m.oldTitle} body={m.oldBody} time="2h ago" />
        </LockScreen>
      </Phone>
    );
  },
});

/* ------------------------------------------------------------------ */
/* map-tracking: the rider moves along the route, ETA rolls down        */
/* ------------------------------------------------------------------ */

const ROUTE: [number, number][] = [
  [60, 250],
  [60, 170],
  [190, 170],
  [190, 90],
  [330, 90],
];
const STOPS = [0, 2, 3];

export const mapTracking = define({
  label: () => "Sample delivery tracking map: the rider moves along the route and the arrival time updates.",
  initial: { at: 0, eta: 12 },
  poster: { at: 2, eta: 6 },
  script: async (a) => {
    await a.wait(400);
    await a.set({ at: 1, eta: 9 });
    await a.wait(900);
    await a.set({ at: 2, eta: 6 });
    await a.wait(2400);
  },
  render: (s, { wide }) => {
    const [x, y] = ROUTE[STOPS[s.at]];
    const pts = ROUTE.map((p) => p.join(",")).join(" ");
    return (
      <>
        <div className="zb-map">
          <svg className="zb-map__svg" width="100%" height="100%" aria-hidden>
            {[
              [10, 10, 110, 70],
              [140, 10, 120, 50],
              [290, 10, 140, 50],
              [100, 110, 60, 40],
              [230, 120, 160, 100],
              [10, 200, 30, 140],
              [90, 200, 120, 140],
              [240, 250, 180, 90],
              [460, 10, 140, 120],
              [420, 150, 160, 70],
              [450, 250, 150, 90],
            ].map(([bx, by, bw, bh], i) => (
              <rect key={i} x={bx} y={by} width={bw} height={bh} rx={8} className="zb-map__block" />
            ))}
            <polyline points={pts} className="zb-map__route" />
            <circle cx={330} cy={90} r={7} className="zb-map__dest" />
          </svg>
          <span className="zb-map__pin" style={{ transform: `translate(${x}px, ${y}px)` }} aria-hidden />
        </div>
        <Panel className="zb-sat" raised style={wide ? { left: 580, top: 60, width: 252 } : { left: 20, bottom: 18, width: 230 }}>
          <T className="zb-muted">Arriving in</T>
          <Count value={s.eta} format={(n) => `${n} min`} className="zb-big" />
          <div className="zb-item">
            <Avatar name="Karim Uddin" size={24} />
            <T className="zb-strong">Karim, on a bike</T>
          </div>
        </Panel>
      </>
    );
  },
});
