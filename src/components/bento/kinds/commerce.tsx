
import type { ReactNode } from "react";

import { Badge, Bar, BrandMark, Button, Check, Collapse, Count, Roll, Spinner, States } from "@/components/stage";

import { define, Head, money, Panel, T } from "../shared";

/* ------------------------------------------------------------------ */
/* cart: an item added, the subtotal follows                            */
/* ------------------------------------------------------------------ */

function Thumb({ hue }: { hue: string }) {
  return <span className="zb-thumb" style={{ ["--hue" as string]: hue }} aria-hidden />;
}

export const cart = define({
  label: () => "Sample shopping cart: a tote bag is added and the subtotal updates.",
  initial: { added: false },
  poster: { added: true },
  script: async (a) => {
    await a.wait(450);
    await a.set({ added: true });
    await a.wait(2400);
  },
  render: (s, { wide }) => {
    const drawer = (
      <Panel className={wide ? "zb-side" : "zb-main"} raised={wide} style={wide ? { left: 512, top: 28, bottom: -20 } : undefined}>
        <Head title="Cart">
          <Badge>
            <Roll>{s.added ? "3 items" : "2 items"}</Roll>
          </Badge>
        </Head>
        <div className="zb-list">
          <Collapse open={s.added} reveal="drop">
            <div className="zb-line-item" data-focus>
              <Thumb hue="#d9c7a7" />
              <div className="zb-item__body">
                <T className="zb-strong">Canvas tote</T>
                <T className="zb-muted">Natural</T>
              </div>
              <T className="zb-strong zb-num">৳2,400</T>
            </div>
          </Collapse>
          <div className="zb-line-item">
            <Thumb hue="#c9d3dc" />
            <div className="zb-item__body">
              <T className="zb-strong">Linen shirt</T>
              <T className="zb-muted">Size M</T>
            </div>
            <T className="zb-strong zb-num">৳4,800</T>
          </div>
          <div className="zb-line-item">
            <Thumb hue="#e6d2cf" />
            <div className="zb-item__body">
              <T className="zb-strong">Clay mug</T>
              <T className="zb-muted">Set of 2</T>
            </div>
            <T className="zb-strong zb-num">৳1,450</T>
          </div>
        </div>
        <div className="zb-total">
          <T className="zb-muted">Subtotal</T>
          <Count value={s.added ? 86.5 : 62.5} format={(n) => money(n)} className="zb-strong zb-num" />
        </div>
        <Button variant="primary" size="large" className="zb-wide-btn">
          Checkout
        </Button>
      </Panel>
    );
    if (!wide) return drawer;
    return (
      <>
        <div className="zb-grid-products">
          {["#d9c7a7", "#c9d3dc", "#e6d2cf", "#d4dccb", "#e2dccf", "#cfd0dc"].map((h, i) => (
            <div key={h} className="zb-product" data-on={i === 0 || undefined}>
              <span className="zb-product__img" style={{ ["--hue" as string]: h }} />
              {i === 0 ? (
                <div className="zb-product__meta">
                  <T className="zb-strong">Canvas tote</T>
                  <Button size="small" variant={s.added ? "secondary" : "primary"}>
                    <States value={s.added ? "b" : "a"} states={{ a: "Add to cart", b: "Added" }} />
                  </Button>
                </div>
              ) : (
                <div className="zb-product__meta">
                  <Bar w={70 + ((i * 13) % 30)} tone={3} />
                  <Bar w={34} tone={2} />
                </div>
              )}
            </div>
          ))}
        </div>
        {drawer}
      </>
    );
  },
});

/* ------------------------------------------------------------------ */
/* checkout: wallet to card, then paid (or gateways connected)          */
/* ------------------------------------------------------------------ */

export const checkout = define({
  label: (v) =>
    v === "gateway" ? "Sample payment settings: a third payment method is connected." : "Sample checkout: the card option is chosen and the payment goes through.",
  initial: { pick: 0, paid: 0 },
  poster: { pick: 1, paid: 2 },
  script: async (a) => {
    await a.wait(400);
    await a.set({ pick: 1 });
    await a.wait(500);
    await a.set({ paid: 1 });
    await a.wait(800);
    await a.set({ paid: 2 });
    await a.wait(2400);
  },
  render: (s, { wide, variant }) => {
    if (variant === "gateway") {
      const methods: [string, ReactNode, boolean][] = [
        ["Cards", <span key="c" className="zb-marks"><BrandMark brand="visa" size={16} /><BrandMark brand="mastercard" size={16} /></span>, true],
        ["Mobile wallet", null, true],
        ["Bank transfer", null, false],
      ];
      return (
        <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 560, left: 150 } : undefined}>
          <Head title="Payment methods" />
          <div className="zb-list">
            {methods.map(([name, marks, live], i) => {
              const on = live || s.paid === 2;
              const pending = !live && s.paid === 1;
              return (
                <div key={name} className="zb-method" data-focus={i === 2 || undefined}>
                  <T className="zb-strong">{name}</T>
                  {marks}
                  <span className="zb-line__end">
                    {pending ? <Spinner size={14} /> : null}
                    <Badge tone={on ? "success" : "warning"} dot>
                      <Roll>{on ? "Connected" : "Not set up"}</Roll>
                    </Badge>
                  </span>
                </div>
              );
            })}
            <div className="zb-method">
              <Bar w={96} tone={3} />
              <span className="zb-line__end">
                <Bar w={64} h={18} r={9} tone={1} />
              </span>
            </div>
          </div>
          <T className="zb-muted zb-note">Webhooks verified for every method</T>
        </Panel>
      );
    }
    const opts = ["Mobile wallet", "Card", "Cash on delivery"];
    return (
      <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 460, left: 200 } : undefined}>
        <Head title="Pay" sub="Order 1043" />
        <div className="zb-options">
          {opts.map((o, i) => (
            <div key={o} className="zb-option" data-on={i === s.pick || undefined}>
              <span className="zb-radio" data-on={i === s.pick || undefined} aria-hidden />
              <T className="zb-strong">{o}</T>
              {i === 1 ? (
                <span className="zb-line__end zb-marks">
                  <BrandMark brand="visa" size={16} />
                  <BrandMark brand="mastercard" size={16} />
                </span>
              ) : null}
            </div>
          ))}
        </div>
        <div className="zb-total">
          <T className="zb-muted">Total</T>
          <T className="zb-strong zb-num">৳8,650</T>
        </div>
        <Button variant="primary" size="large" className="zb-wide-btn">
          <States
            value={s.paid === 2 ? "c" : s.paid === 1 ? "b" : "a"}
            states={{
              a: "Pay ৳8,650",
              b: (
                <span className="zb-inline">
                  <Spinner size={14} /> Paying
                </span>
              ),
              c: (
                <span className="zb-inline">
                  <Check on size={14} /> Paid
                </span>
              ),
            }}
          />
        </Button>
      </Panel>
    );
  },
});

/* ------------------------------------------------------------------ */
/* order-timeline: out for delivery to delivered                        */
/* ------------------------------------------------------------------ */

const STEPS: [string, string][] = [
  ["Placed", "10:12"],
  ["Packed", "13:40"],
  ["Out for delivery", "16:05"],
  ["Delivered", "18:20"],
];

export const orderTimeline = define({
  label: () => "Sample order status timeline: the order moves from out for delivery to delivered.",
  initial: { at: 2 },
  poster: { at: 3 },
  script: async (a) => {
    await a.wait(500);
    await a.set({ at: 3 });
    await a.wait(2400);
  },
  render: (s, { wide }) => (
    <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 520, left: 170 } : undefined}>
      <Head title="Order 1043">
        <Badge tone={s.at === 3 ? "success" : "accent"}>
          <Roll>{s.at === 3 ? "Delivered" : "On the way"}</Roll>
        </Badge>
      </Head>
      <ol className="zb-steps">
        {STEPS.map(([t, time], i) => {
          const done = i < s.at || (i === 3 && s.at === 3);
          const current = i === s.at && s.at < 3;
          return (
            <li key={t} className="zb-step" data-done={done || undefined} data-current={current || undefined}>
              <span className="zb-step__mark">
                <Check on={done} size={18} />
              </span>
              <T className={done || current ? "zb-strong" : "zb-muted"}>{t}</T>
              <span className="zb-line__end">
                {done || current ? <T className="zb-muted zb-num">{i === 3 && !done ? "" : time}</T> : <Bar w={34} tone={2} />}
              </span>
            </li>
          );
        })}
      </ol>
    </Panel>
  ),
});
