/** Every component that reads the param needs this. */
export function toList(text?: string): string[] {
  return text ? text.split(',') : [];
}

/** Every link that writes the param needs this. */
export function toParam(list: string[]): string | null {
  return list.join(',') || null;
}
