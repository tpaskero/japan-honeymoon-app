/** Splits a stop into a headline and the rest of its text without repeating the headline. */
export function headline(title: string, notes: string | null): { head: string; rest: string } {
  if (!notes) return { head: title, rest: '' };
  if (title.endsWith('…') && notes.startsWith(title.slice(0, -1))) return { head: notes, rest: '' };
  return notes.startsWith(title) ? { head: title, rest: notes.slice(title.length).replace(/^[.;]\s*/, '') } : { head: title, rest: notes };
}
