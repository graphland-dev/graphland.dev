/**
 * Draws the share images and icons into public/. Run it after adding a post or a case study:
 *   bun run og
 */
import { mkdir, writeFile } from "node:fs/promises";
import { ImageResponse } from "next/og";
import { renderToStaticMarkup } from "react-dom/server";
import { Mark } from "../src/components/site/Mark";
import { GlassArt } from "../src/components/glass/illustrations";
import { caseStudies, posts } from "../src/lib/content";
import { postArt } from "../src/lib/art";

const root = new URL("../", import.meta.url).pathname;
const css = await (await fetch("https://fonts.googleapis.com/css2?family=Inter:wght@500", { headers: { "User-Agent": "Mozilla/4.0" } })).text();
const font = await (await fetch(css.match(/url\((.+?)\)/)![1]!)).arrayBuffer();

/** A drawing as a stand-alone picture, with the default colours written in. */
const uri = (node: React.ReactElement, colour: string) => {
  const svg = renderToStaticMarkup(node).replace(/var\(--[\w-]+, ([^()]+)\)/g, "$1").replace(/currentColor/g, colour);
  return `data:image/svg+xml;base64,${Buffer.from(svg.includes("xmlns=") ? svg : svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"')).toString("base64")}`;
};
const mark = uri(<Mark />, "#161a0e");

async function card(file: string, title: string, art: string) {
  const image = new ImageResponse(
    (
      <div style={{ display: "flex", width: 1200, height: 630, backgroundColor: "#ffffff", fontFamily: "Inter", color: "#161a0e", position: "relative" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 730, padding: "60px 0 60px 64px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 32 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 64, height: 64, borderRadius: 32, background: "#dff948" }}><img src={mark} width={30} height={30} alt="" /></div>Graphland
          </div>
          <div style={{ display: "flex", fontSize: title.length > 62 ? 52 : 60, lineHeight: 1.1, letterSpacing: "-0.035em" }}>{title}</div>
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 350, height: 350, borderRadius: 48, background: "rgba(255,255,255,0.88)", boxShadow: "0 30px 60px rgba(22,26,14,0.16)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={art} width={280} height={280} alt="" />
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Inter", data: font, weight: 500 }] },
  );
  await writeFile(`${root}public/${file}`, Buffer.from(await image.arrayBuffer()));
}

const WORK_ART: Record<string, string> = { "marco-polo-hms": "hospitality", storeos: "ecommerce", dinebd: "logistics", banik: "retail" };
const draw = (name: string) => uri(<GlassArt name={name} />, "#161a0e");

await mkdir(`${root}public/og`, { recursive: true });
await Promise.all([
  card("og.png", "Software your business can run on", draw("web-app")),
  ...posts.map((p) => card(`og/blog-${p.slug}.png`, p.title, draw(postArt(p.slug, p.category)))),
  ...caseStudies.map((s) => card(`og/work-${s.slug}.png`, s.title, draw(WORK_ART[s.slug] ?? "organization"))),
]);

async function icon(file: string, size: number, radius = 0) {
  const image = new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element
    <div style={{ display: "flex", width: size, height: size, background: "#dff948", borderRadius: radius, alignItems: "center", justifyContent: "center" }}><img src={mark} width={size * 0.52} height={size * 0.52} alt="" /></div>,
    { width: size, height: size },
  );
  const png = Buffer.from(await image.arrayBuffer());
  if (!file.endsWith(".ico")) return writeFile(root + file, png);
  // An .ico file may simply hold a PNG after a 22 byte header.
  const head = Buffer.alloc(22);
  head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4); head.writeUInt8(size, 6); head.writeUInt8(size, 7);
  head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);
  return writeFile(root + file, Buffer.concat([head, png]));
}
await icon("public/icon.png", 512, 256);
await icon("src/app/apple-icon.png", 180);
await icon("src/app/favicon.ico", 48, 24);
console.log("og: done");
