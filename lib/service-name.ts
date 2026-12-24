const FEMININE_NOUN_ACCUSATIVE: Record<string, string> = {
  заправка: "заправку",
  пайка: "пайку",
  замена: "замену",
  промывка: "промывку",
  очистка: "очистку",
  установка: "установку",
  диагностика: "диагностику",
  сварка: "сварку",
  покраска: "покраску",
  чистка: "чистку",
  обработка: "обработку",
  полировка: "полировку",
  оклейка: "оклейку",
  тонировка: "тонировку",
  химчистка: "химчистку",
  керамика: "керамику",
};

function preserveCase(original: string, declinedLower: string): string {
  if (!original) return declinedLower;
  if (original === original.toUpperCase()) return declinedLower.toUpperCase();
  if (original[0] === original[0].toUpperCase()) {
    return declinedLower.charAt(0).toUpperCase() + declinedLower.slice(1);
  }
  return declinedLower;
}

function declineFeminineAdjective(word: string): string | null {
  const lower = word.toLowerCase();
  if (lower.endsWith("ая") && lower.length > 2) {
    return preserveCase(word, `${lower.slice(0, -2)}ую`);
  }
  if (lower.endsWith("яя") && lower.length > 2) {
    return preserveCase(word, `${lower.slice(0, -2)}юю`);
  }
  return null;
}

/** Винительный падеж названия услуги: «записаться на …», «гарантия на …». */
export function serviceNameAccusative(name: string): string {
  const parts = name.split(/(\s+)/);
  const wordIndexes = parts
    .map((part, index) => (part.trim() ? index : -1))
    .filter((index) => index >= 0);

  for (let i = 0; i < wordIndexes.length; i++) {
    const index = wordIndexes[i];
    const declinedNoun = FEMININE_NOUN_ACCUSATIVE[parts[index].toLowerCase()];
    if (!declinedNoun) continue;

    parts[index] = preserveCase(parts[index], declinedNoun);

    for (let j = i - 1; j >= 0; j--) {
      const adjectiveIndex = wordIndexes[j];
      const declinedAdjective = declineFeminineAdjective(parts[adjectiveIndex]);
      if (!declinedAdjective) break;
      parts[adjectiveIndex] = declinedAdjective;
    }
  }

  return parts.join("");
}
