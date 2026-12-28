"use client";
import { getCalApi } from "@calcom/embed-react";
import { CalendarDays } from "lucide-react";
import { useEffect } from "react";
import { Roll } from "../site/Mark";

export function CallButton({ link }: { link: string }) {
  useEffect(() => { void getCalApi().then((cal) => cal("ui", { hideEventTypeDetails: false, layout: "month_view" })); }, []);
  return <button type="button" data-cal-link={link} data-cal-config='{"layout":"month_view"}' className="btn"><Roll>Pick a time</Roll><i aria-hidden data-still><CalendarDays size={16} /></i></button>;
}
