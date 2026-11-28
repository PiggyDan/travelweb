/** Fill `{name}` placeholders: format("{count} days", { count: 8 }) → "8 days". */
export function format(template: string, values: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

/** "1 day" / "8 days" from a dictionary's singular and plural templates. */
export function plural(count: number, one: string, many: string): string {
  return format(count === 1 ? one : many, { count });
}
