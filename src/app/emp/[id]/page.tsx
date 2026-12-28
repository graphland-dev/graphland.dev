import { EmployeeCard } from "@/components/site/EmployeeCard";
import { team } from "@/lib/content";

type Props = { params: Promise<{ id: string }> };
export const generateStaticParams = () => team.map(({ id }) => ({ id }));
export const metadata = { title: "Employee verification", robots: { index: false } };

export default async function Employee({ params }: Props) {
  const id = decodeURIComponent((await params).id).trim().slice(0, 40);
  const person = team.find((t) => t.id.toUpperCase() === id.toUpperCase());
  return <div className="glass-rise pt-(--header)"><div className="wrap grid min-h-[80vh] place-items-center py-14"><EmployeeCard id={id} person={person} /></div></div>;
}
