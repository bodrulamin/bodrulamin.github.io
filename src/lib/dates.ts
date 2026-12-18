import { isTodo, type Maybe } from "@/lib/todo";

/** "May 2022 – Present", or just "Present" while the start date is unknown. */
export function period(start: Maybe<string>, end: string | null) {
  const to = end ?? "Present";
  return isTodo(start) ? to : `${start} – ${to}`;
}
