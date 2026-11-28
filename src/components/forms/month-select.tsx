"use client";

import { usePreferences } from "@/components/providers/preferences-provider";
import { useToday } from "@/lib/use-today";

interface MonthSelectProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  /** Label for the empty choice, e.g. "Any month". */
  anyLabel: string;
  className?: string;
  /** How many months ahead to offer. */
  months?: number;
}

/**
 * Travel month picker: the next 18 months named in the visitor's language.
 * Native `<input type="month">` renders inconsistently (and not at all in
 * some browsers), so a select is clearer for an international audience.
 */
export function MonthSelect({ id, value, onChange, anyLabel, className, months = 18 }: MonthSelectProps) {
  const { intlLocale } = usePreferences();
  const today = useToday();
  const options: { value: string; label: string }[] = [];
  if (today) {
    const [year, month] = today.split("-").map(Number) as [number, number];
    const formatter = new Intl.DateTimeFormat(intlLocale, { month: "long", year: "numeric", timeZone: "UTC" });
    for (let i = 0; i < months; i++) {
      const date = new Date(Date.UTC(year, month - 1 + i, 1));
      options.push({ value: date.toISOString().slice(0, 7), label: formatter.format(date) });
    }
  }
  return (
    <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className={className}>
      <option value="">{anyLabel}</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
