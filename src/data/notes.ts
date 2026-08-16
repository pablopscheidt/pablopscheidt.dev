/**
 * Engineering notes.
 * Intentionally empty until there is a real article to publish.
 * Future route: /notes
 */
export type Note = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
};

export const notes: Note[] = [];

export function getPublishedNotes(): Note[] {
  return notes;
}
