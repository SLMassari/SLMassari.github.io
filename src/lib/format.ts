import { format, parseISO } from "date-fns";

/** `2026-12-18` → `18 December 2026`. Post dates are stored as ISO strings. */
export function formatPostDate(date: string): string {
  return format(parseISO(date), "d MMMM yyyy");
}
