import type { ParollaItem, TurkishAlphabetLetter } from '../../core/models/curriculum.models';

export type ParollaSlotStatus = 'pending' | 'passed' | 'correct' | 'wrong';

export const PAROLLA_WHEEL_ALPHABET_ORDER: readonly TurkishAlphabetLetter[] = [
  'A', 'B', 'C', 'Ç', 'D', 'E', 'F', 'G', 'H', 'I', 'İ', 'J', 'K', 'L',
  'M', 'N', 'O', 'Ö', 'P', 'R', 'S', 'Ş', 'T', 'U', 'Ü', 'V', 'Y', 'Z',
];

export function sortParollaItemsAlphabetically(items: readonly ParollaItem[]): ParollaItem[] {
  const orderMap = new Map<TurkishAlphabetLetter, number>(
    PAROLLA_WHEEL_ALPHABET_ORDER.map((letter, idx) => [letter, idx])
  );
  return [...items]
    .filter((item) => item.letter !== 'Ğ')
    .sort((a, b) => (orderMap.get(a.letter) ?? 999) - (orderMap.get(b.letter) ?? 999));
}

export function findNextParollaIndex(
  statuses: readonly ParollaSlotStatus[],
  currentIndex: number
): number | null {
  const total = statuses.length;
  if (total === 0) {
    return null;
  }

  // First pass: look for any 'pending' items after currentIndex, then wrapping from 0
  for (let offset = 1; offset <= total; offset += 1) {
    const idx = (currentIndex + offset) % total;
    if (statuses[idx] === 'pending') {
      return idx;
    }
  }

  // Second pass: all pending items are done; automatically return to 'passed' items
  for (let offset = 1; offset <= total; offset += 1) {
    const idx = (currentIndex + offset) % total;
    if (statuses[idx] === 'passed') {
      return idx;
    }
  }

  // All items are 'correct' or 'wrong'
  return null;
}

export function computeWheelSlotCoordinates(
  index: number,
  total: number,
  radiusPercent = 43
): { leftPercent: number; topPercent: number } {
  if (total <= 0) {
    return { leftPercent: 50, topPercent: 50 };
  }
  const angle = -Math.PI / 2 + (2 * Math.PI * index) / total;
  const leftPercent = Number((50 + radiusPercent * Math.cos(angle)).toFixed(3));
  const topPercent = Number((50 + radiusPercent * Math.sin(angle)).toFixed(3));
  return { leftPercent, topPercent };
}

export function summarizeParollaRound(statuses: readonly ParollaSlotStatus[]): {
  correctCount: number;
  wrongCount: number;
  passedCount: number;
  pendingCount: number;
  totalCount: number;
} {
  let correctCount = 0;
  let wrongCount = 0;
  let passedCount = 0;
  let pendingCount = 0;

  for (const status of statuses) {
    if (status === 'correct') correctCount += 1;
    else if (status === 'wrong') wrongCount += 1;
    else if (status === 'passed') passedCount += 1;
    else pendingCount += 1;
  }

  return {
    correctCount,
    wrongCount,
    passedCount,
    pendingCount,
    totalCount: statuses.length,
  };
}
