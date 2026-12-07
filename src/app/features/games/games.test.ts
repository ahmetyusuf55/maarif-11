import assert from 'node:assert/strict';
import test from 'node:test';
import type { ParollaItem } from '../../core/models/curriculum.models';
import { applyMatchComboScore, computeAccuracyPercent } from './concept-match-game.utils';
import {
  computeWheelSlotCoordinates,
  findNextParollaIndex,
  sortParollaItemsAlphabetically,
  summarizeParollaRound,
} from './parolla-game.utils';

test('sortParollaItemsAlphabetically orders Turkish letters A-Z and excludes Ğ', () => {
  const items: ParollaItem[] = [
    { id: '1', letter: 'Z', prompt: 'p', acceptedAnswers: ['z'], explanation: 'e' },
    { id: '2', letter: 'Ğ', prompt: 'p', acceptedAnswers: ['g'], explanation: 'e' },
    { id: '3', letter: 'İ', prompt: 'p', acceptedAnswers: ['i'], explanation: 'e' },
    { id: '4', letter: 'Ç', prompt: 'p', acceptedAnswers: ['c'], explanation: 'e' },
    { id: '5', letter: 'I', prompt: 'p', acceptedAnswers: ['ı'], explanation: 'e' },
    { id: '6', letter: 'A', prompt: 'p', acceptedAnswers: ['a'], explanation: 'e' },
  ];

  const sorted = sortParollaItemsAlphabetically(items);
  assert.deepEqual(
    sorted.map((item) => item.letter),
    ['A', 'Ç', 'I', 'İ', 'Z']
  );
});

test('findNextParollaIndex prioritizes pending letters, then automatically returns to passed letters', () => {
  // Round 1: index 0 passed, index 1 pending, index 2 pending
  assert.equal(findNextParollaIndex(['passed', 'pending', 'pending'], 0), 1);
  // End of round 1: index 0 passed, index 1 wrong, index 2 passed -> from 1 goes to 2, from 2 wraps to 0
  assert.equal(findNextParollaIndex(['passed', 'wrong', 'passed'], 1), 2);
  assert.equal(findNextParollaIndex(['passed', 'wrong', 'passed'], 2), 0);
  // Completed wheel: all correct or wrong -> returns null
  assert.equal(findNextParollaIndex(['correct', 'wrong', 'correct'], 0), null);
});

test('computeWheelSlotCoordinates places slot 0 at top center (50%, 7%)', () => {
  const topSlot = computeWheelSlotCoordinates(0, 24, 43);
  assert.equal(topSlot.leftPercent, 50);
  assert.equal(topSlot.topPercent, 7);

  const rightSlot = computeWheelSlotCoordinates(6, 24, 43);
  assert.equal(rightSlot.leftPercent, 93);
  assert.equal(rightSlot.topPercent, 50);
});

test('summarizeParollaRound counts each status accurately', () => {
  const summary = summarizeParollaRound(['correct', 'wrong', 'passed', 'pending', 'correct']);
  assert.deepEqual(summary, {
    correctCount: 2,
    wrongCount: 1,
    passedCount: 1,
    pendingCount: 1,
    totalCount: 5,
  });
});

test('applyMatchComboScore increases multiplier on streak and resets on miss', () => {
  const step1 = applyMatchComboScore(0, 0, 0, true);
  assert.deepEqual(step1, { nextCombo: 1, nextMaxCombo: 1, pointsAwarded: 100, nextScore: 100 });

  const step2 = applyMatchComboScore(step1.nextScore, step1.nextCombo, step1.nextMaxCombo, true);
  assert.deepEqual(step2, { nextCombo: 2, nextMaxCombo: 2, pointsAwarded: 200, nextScore: 300 });

  const miss = applyMatchComboScore(step2.nextScore, step2.nextCombo, step2.nextMaxCombo, false);
  assert.deepEqual(miss, { nextCombo: 0, nextMaxCombo: 2, pointsAwarded: 0, nextScore: 300 });

  assert.equal(computeAccuracyPercent(3, 4), 75);
});
