"use client";

import { useSearchParams } from "next/navigation";
import { BookingForm, type BookingFormProps } from "@/components/booking-form";

/** Prefills service and day from ?service=…&date=… (links from service pages and the hero card). */
export function BookingFromQuery(props: Omit<BookingFormProps, "initial">) {
  const q = useSearchParams();
  return <BookingForm key={q.toString()} {...props} initial={{ service: q.get("service") ?? undefined, date: q.get("date") ?? undefined }} />;
}
