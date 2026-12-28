import { BadgeCheck, CircleX } from "lucide-react";
import { Image } from "./Image";
import type { Employee } from "@/lib/content";
import { Mark, More } from "./ui";

/** The answer to an ID check. `preview` is for the design system. */
export function EmployeeCard({ id, person, preview }: { id: string; person?: Employee; preview?: boolean }) {
  const Title = preview ? "h3" : "h1";
  return (
    <div className="w-full max-w-[28rem] overflow-hidden rounded-[28px] bg-white shadow-[0_40px_80px_-44px_rgb(44_52_12/0.55)] ring-1 ring-lime-700/10">
      <div className="glass-ink on-ink flex items-center justify-between px-7 py-5"><span className="text-[17px] font-medium text-white">Graphland</span><Mark className="size-7 text-lime-400" /></div>
      <div className="p-7">
        {person ? (
          <>
            {person.photo ? <Image src={person.photo} alt={`Portrait of ${person.name}`} width={240} height={288} className="aspect-[5/6] w-44 rounded-2xl object-cover object-top" /> : null}
            <Title className="mt-6 text-[2rem]">{person.name}</Title>
            <p className="mt-1 text-lg">{person.designation}</p>
            <p className="mt-1 text-gray-500">ID {person.id}</p>
            <p className="mt-6 flex items-center gap-3 rounded-2xl bg-lime-400 px-4 py-3 font-medium text-ink"><BadgeCheck aria-hidden />Works at Graphland</p>
          </>
        ) : (
          <>
            <Title className="text-[1.9rem]">We have no one with this ID</Title>
            <p className="mt-3 break-words">You looked for <b className="text-ink">{id}</b>. Check the card and try again. If the person insists, call us before you share anything.</p>
            <p className="mt-6 flex items-center gap-3 rounded-2xl bg-[#fde4df] px-4 py-3 font-medium text-[#7c1610]"><CircleX aria-hidden />Not verified</p>
          </>
        )}
        <More href="/verify" className="mt-7">Check another ID</More>
      </div>
    </div>
  );
}
