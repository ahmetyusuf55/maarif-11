import assert from 'node:assert/strict';
import test from 'node:test';
import { CURRICULUM_CATALOG } from '../../data/curriculum.registry';
import {
  calculateOverallProgress,
  calculateSubjectProgress,
  computeNextStreak,
  createInitialProgressState,
  pickQuickReviewRecommendation,
} from './progress.service';

test('computeNextStreak initializes, increments consecutively, and resets on gap', () => {
  const initial = { currentDays: 0, longestDays: 0, lastActiveDate: null };
  const day1 = computeNextStreak(initial, '2026-12-01');
  assert.deepEqual(day1, {
    currentDays: 1,
    longestDays: 1,
    lastActiveDate: '2026-12-01',
  });

  const sameDay = computeNextStreak(day1, '2026-12-01');
  assert.deepEqual(sameDay, day1);

  const day2 = computeNextStreak(day1, '2026-12-02');
  assert.deepEqual(day2, {
    currentDays: 2,
    longestDays: 2,
    lastActiveDate: '2026-12-02',
  });

  const afterGap = computeNextStreak(day2, '2026-12-05');
  assert.deepEqual(afterGap, {
    currentDays: 1,
    longestDays: 2,
    lastActiveDate: '2026-12-05',
  });
});

test('curriculum catalog totals match 4 subjects, 13 units, and 49 topics', () => {
  assert.equal(CURRICULUM_CATALOG.subjects.length, 4);
  const unitCount = CURRICULUM_CATALOG.subjects.reduce((acc, s) => acc + s.units.length, 0);
  const topicCount = CURRICULUM_CATALOG.subjects.reduce(
    (acc, s) => acc + s.units.reduce((uAcc, u) => uAcc + u.topics.length, 0),
    0
  );
  assert.equal(unitCount, 13);
  assert.equal(topicCount, 49);
});

test('progress calculations compute exact percentages and quick review recommendation', () => {
  const matematik = CURRICULUM_CATALOG.subjects[0];
  const mathProgress = calculateSubjectProgress(matematik, ['mat-t1-k1', 'mat-t1-k2']);
  assert.equal(mathProgress.completedCount, 2);
  assert.equal(mathProgress.totalCount, 12);
  assert.equal(mathProgress.percentage, 17);

  const overall = calculateOverallProgress(CURRICULUM_CATALOG.subjects, [
    'mat-t1-k1',
    'fiz-u1-k1',
  ]);
  assert.equal(overall.completedCount, 2);
  assert.equal(overall.totalCount, 49);
  assert.equal(overall.percentage, 4);

  const state = createInitialProgressState();
  state.completedTopicIds = ['mat-t1-k1'];
  const recommendation = pickQuickReviewRecommendation(CURRICULUM_CATALOG.subjects, state);
  assert.ok(recommendation);
  assert.equal(recommendation.topic.id, 'mat-t1-k2');
  assert.equal(recommendation.reason, 'Başladığın üniteyi tamamla');
});
