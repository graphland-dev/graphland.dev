import { Badge, Bar } from "@/components/stage";

import { beats, define, Panel, T } from "../shared";

const PARTS = ["The short answer", "What moves the price", "How to read a quote", "Questions people ask"];
const RANGES: [string, number, number][] = [
  ["Do it yourself", 2, 7],
  ["Freelancer", 10, 24],
  ["Agency", 33, 67],
];

/** article: a guide being read. The contents list keeps up with the reader. */
export const article = define({
  label: () => "Sample journal guide being read, with its contents list marking each part as finished.",
  initial: { part: 0 },
  poster: { part: 3 },
  script: beats([700, { part: 1 }], [1300, { part: 2 }], [1300, { part: 3 }]),
  render: (s) => (
    <>
      <Panel className="zb-main zb-doc">
        <div className="zb-doc__bar">
          <T className="zb-muted">Journal / </T>
          <T className="zb-strong">Guides</T>
          <span className="zb-line__end">
            <Badge tone="neutral">15 min read</Badge>
          </span>
          <span className="zb-read" aria-hidden style={{ transform: `scaleX(${0.16 + s.part * 0.28})` }} />
        </div>
        <div className="zb-doc__body">
          <T className="zb-doc__title" wrap>
            How much does a website cost?
          </T>
          <Bar w={318} h={7} tone={3} />
          <Bar w={288} h={7} tone={3} />
          <div className="zb-ranges">
            {RANGES.map(([name, from, width]) => (
              <div key={name} className="zb-ranges__row">
                <T className="zb-muted">{name}</T>
                <span className="zb-ranges__track">
                  <span style={{ left: `${from}%`, width: `${width}%` }} />
                </span>
              </div>
            ))}
          </div>
          <Bar w={308} h={7} tone={3} />
          <Bar w={246} h={7} tone={3} />
        </div>
      </Panel>
      <Panel className="zb-sat" raised style={{ right: 8, bottom: 14, width: 212 }}>
        <T className="zb-strong">In this guide</T>
        {PARTS.map((part, i) => (
          <div key={part} className="zb-part" data-state={i < s.part ? "done" : i === s.part ? "now" : undefined}>
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden>
              <circle cx="8" cy="8" r="7" />
              <path d="M4.8 8.2l2.2 2.3 4.2-4.8" />
            </svg>
            <T>{part}</T>
          </div>
        ))}
      </Panel>
    </>
  ),
});
