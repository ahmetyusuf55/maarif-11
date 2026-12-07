export interface ComboStepResult {
  nextCombo: number;
  nextMaxCombo: number;
  pointsAwarded: number;
  nextScore: number;
}

export function applyMatchComboScore(
  currentScore: number,
  currentCombo: number,
  currentMaxCombo: number,
  isCorrect: boolean,
  basePoints = 100
): ComboStepResult {
  if (!isCorrect) {
    return {
      nextCombo: 0,
      nextMaxCombo: currentMaxCombo,
      pointsAwarded: 0,
      nextScore: currentScore,
    };
  }

  const nextCombo = currentCombo + 1;
  const pointsAwarded = basePoints * nextCombo;
  return {
    nextCombo,
    nextMaxCombo: Math.max(currentMaxCombo, nextCombo),
    pointsAwarded,
    nextScore: currentScore + pointsAwarded,
  };
}

export function computeAccuracyPercent(correct: number, totalAttempts: number): number {
  if (totalAttempts <= 0) {
    return 0;
  }
  return Math.round((correct / totalAttempts) * 100);
}
