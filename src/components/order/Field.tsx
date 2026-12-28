import type { ReactNode } from "react";
import { Label } from "@/components/ui/label";

export function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <Label htmlFor={id} className="mb-1.5 gap-1.5">{label}{hint ? <span className="font-normal text-gray-500">{hint}</span> : null}</Label>
      {children}
      {error ? <p id={`${id}-error`} className="mt-1.5 text-[14px] font-medium text-[#a11f17]">{error}</p> : null}
    </div>
  );
}
export const invalid = (id: string, error?: string) => (error ? { "aria-invalid": true, "aria-describedby": `${id}-error` } : {});
export const Alert = ({ children }: { children: ReactNode }) => <p role="alert" className="rounded-xl bg-[#fde4df] px-4 py-3 text-[#7c1610]">{children}</p>;
