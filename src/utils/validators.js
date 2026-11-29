export const MAX_WORDS = 20;
export const MAX_DESCRIPTION_WORDS = 100;

export function countWords(text) {
  if (!text) return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}
