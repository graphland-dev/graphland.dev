"use client";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

/** A list to choose from. Its value goes with the form under `name`, empty until something is chosen. */
export const Pick = ({ id, name, options, value }: { id: string; name?: string; options: string[]; value?: string }) => (
  <Select name={name} defaultValue={value}>
    <SelectTrigger id={id}><SelectValue placeholder="Choose one" /></SelectTrigger>
    <SelectContent>{options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
  </Select>
);
