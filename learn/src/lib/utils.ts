export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function formatDuration(minutes: number, d: { hours: string; minutes: string }) {
  if (minutes < 60) return `${minutes} ${d.minutes}`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} ${d.hours} ${m} ${d.minutes}` : `${h} ${d.hours}`;
}
