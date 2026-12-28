
import { Avatar, Badge, Collapse, Roll } from "@/components/stage";

import { define, Head, Panel, T } from "../shared";

/* ------------------------------------------------------------------ */
/* slots: an appointment (or a room) is picked and the booking confirms */
/* ------------------------------------------------------------------ */

const BOOKINGS: Record<string, { title: string; sub: string; slots: string[]; taken: number[]; pick: number; who: string; what: string }> = {
  clinic: {
    title: "Tuesday 12 Dec",
    sub: "Dental check-ups",
    slots: ["9:00", "9:30", "10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00"],
    taken: [0, 2, 5, 7],
    pick: 3,
    who: "Rina Akter",
    what: "Check-up at 10:30",
  },
  rooms: {
    title: "Fri 15 to Sun 17 Dec",
    sub: "Hill view rooms",
    slots: ["101", "102", "103", "104", "201", "202", "203", "204", "301"],
    taken: [0, 1, 4, 6, 8],
    pick: 5,
    who: "Hasan family",
    what: "Room 202, two nights",
  },
};

export const slots = define({
  label: (v) =>
    v === "rooms" ? "Sample room calendar: a free room is reserved and the booking is confirmed." : "Sample appointment slots: a free slot is booked and confirmed.",
  initial: { at: 0 },
  poster: { at: 2 },
  script: async (a) => {
    await a.wait(450);
    await a.set({ at: 1 });
    await a.wait(700);
    await a.set({ at: 2 });
    await a.wait(2400);
  },
  render: (s, { wide, variant }) => {
    const b = BOOKINGS[variant ?? ""] ?? BOOKINGS.clinic;
    return (
      <Panel className="zb-main" data-wide={wide || undefined} style={wide ? { width: 560, left: 150 } : undefined}>
        <Head title={b.title} sub={b.sub}>
          <Badge tone={s.at === 2 ? "success" : "neutral"}>
            <Roll>{s.at === 2 ? "1 new booking" : `${b.slots.length - b.taken.length} free`}</Roll>
          </Badge>
        </Head>
        <div className="zb-slots">
          {b.slots.map((t, i) => {
            const taken = b.taken.includes(i);
            const picked = i === b.pick && s.at >= 1;
            return (
              <span key={t} className="zb-slot" data-taken={taken || undefined} data-on={picked || undefined}>
                <T className="zb-num">{t}</T>
              </span>
            );
          })}
        </div>
        <div className="zb-list zb-divided">
          <Collapse open={s.at === 2} reveal="drop">
            <div className="zb-item" data-focus>
              <Avatar name={b.who} tone="accent" size={24} />
              <div className="zb-item__body">
                <T className="zb-strong">{b.who}</T>
                <T className="zb-muted">{b.what}</T>
              </div>
              <span className="zb-line__end">
                <Badge tone="success">Confirmed</Badge>
              </span>
            </div>
          </Collapse>
        </div>
      </Panel>
    );
  },
});
