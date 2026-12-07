import assert from 'node:assert/strict';
import test from 'node:test';
import type { QuizQuestion } from '../../core/models/curriculum.models';
import {
  evaluateQuizAttempt,
  filterReviewedQuestions,
  formatCountdownSeconds,
  mapKeyToOptionIndex,
  sanitizeSvgMarkup,
  splitInlineLatex,
} from './quiz-engine.utils';

const SAMPLE_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Birim çemberde $\\sin(30^\\circ)$ değeri kaçtır?',
    options: ['$\\frac{1}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$1$', '$0$'],
    correctIndex: 0,
    solutionSteps: ['30° açısının karşı dik kenarı hipotenüsün yarısıdır.'],
    difficulty: 'temel',
    subtopicTag: 'Birim Çember ve Trigonometrik Oranlar',
  },
  {
    id: 'q2',
    question: '$\\cos(60^\\circ)$ değeri kaçtır?',
    options: ['$0$', '$\\frac{1}{2}$', '$1$', '$-1$', '$\\sqrt{3}$'],
    correctIndex: 1,
    solutionSteps: ['Tümler açılarda sinüs ve kosinüs eşittir.'],
    difficulty: 'temel',
    subtopicTag: 'Birim Çember ve Trigonometrik Oranlar',
  },
  {
    id: 'q3',
    question: 'Esas ölçüsü sorulan $-30^\\circ$ açısı kaç derecedir?',
    options: ['$30^\\circ$', '$150^\\circ$', '$210^\\circ$', '$300^\\circ$', '$330^\\circ$'],
    correctIndex: 4,
    solutionSteps: ['$-30^\\circ + 360^\\circ = 330^\\circ$ bulunur.'],
    difficulty: 'orta',
    subtopicTag: 'Esas Ölçü ve Yönlü Açılar',
  },
  {
    id: 'q4',
    question: 'Fonksiyonun periyodu nedir?',
    options: ['$\\pi$', '$2\\pi$', '$\\frac{\\pi}{2}$', '$4\\pi$', '$3\\pi$'],
    correctIndex: 0,
    solutionSteps: ['Periyot formülü uygulanır.'],
    difficulty: 'orta',
    subtopicTag: 'Periyot ve Genlik',
  },
];

test('evaluateQuizAttempt calculates correct, wrong, blank, percentage, and weak subtopics', () => {
  const result = evaluateQuizAttempt(
    SAMPLE_QUESTIONS,
    {
      q1: 0, // correct (Birim Çember)
      q2: 1, // correct (Birim Çember -> 100%)
      q3: 2, // wrong (Esas Ölçü -> 0%)
      // q4 blank (Periyot ve Genlik -> 0%)
    },
    145
  );

  assert.equal(result.totalQuestions, 4);
  assert.equal(result.correctCount, 2);
  assert.equal(result.wrongCount, 1);
  assert.equal(result.blankCount, 1);
  assert.equal(result.percentage, 50);
  assert.equal(result.elapsedSeconds, 145);

  assert.equal(result.subtopicAnalysis.length, 3);
  assert.deepEqual(result.weakSubtopics, [
    'Esas Ölçü ve Yönlü Açılar',
    'Periyot ve Genlik',
  ]);
  const strongSubtopic = result.subtopicAnalysis.find(
    (s) => s.tag === 'Birim Çember ve Trigonometrik Oranlar'
  );
  assert.equal(strongSubtopic?.accuracyPercentage, 100);
  assert.equal(strongSubtopic?.isWeak, false);
});

test('filterReviewedQuestions filters all, wrong-only, and blank-only accurately', () => {
  const answers = { q1: 0, q2: 3, q3: 4 };
  assert.equal(filterReviewedQuestions(SAMPLE_QUESTIONS, answers, 'all').length, 4);
  const wrongOnly = filterReviewedQuestions(SAMPLE_QUESTIONS, answers, 'wrong');
  assert.deepEqual(
    wrongOnly.map((q) => q.id),
    ['q2']
  );
  const blankOnly = filterReviewedQuestions(SAMPLE_QUESTIONS, answers, 'blank');
  assert.deepEqual(
    blankOnly.map((q) => q.id),
    ['q4']
  );
});

test('formatCountdownSeconds formats MM:SS cleanly', () => {
  assert.equal(formatCountdownSeconds(0), '00:00');
  assert.equal(formatCountdownSeconds(65), '01:05');
  assert.equal(formatCountdownSeconds(900), '15:00');
  assert.equal(formatCountdownSeconds(-10), '00:00');
});

test('splitInlineLatex splits inline and display latex tokens cleanly', () => {
  const segments = splitInlineLatex('Eğer $\\sin x = 1$ ise $$x = 90^\\circ$$ olur.');
  assert.deepEqual(segments, [
    { type: 'text', value: 'Eğer ' },
    { type: 'inline-latex', value: '\\sin x = 1' },
    { type: 'text', value: ' ise ' },
    { type: 'block-latex', value: 'x = 90^\\circ' },
    { type: 'text', value: ' olur.' },
  ]);
});

test('sanitizeSvgMarkup strips script tags and inline event handlers while keeping valid svg', () => {
  const dirty =
    '<svg viewBox="0 0 100 100" onload="alert(1)"><script>alert(2)</script><circle cx="50" cy="50" r="20" onclick="evil()"/></svg>';
  const clean = sanitizeSvgMarkup(dirty);
  assert.ok(clean.startsWith('<svg'));
  assert.ok(clean.includes('<circle'));
  assert.equal(clean.includes('<script'), false);
  assert.equal(clean.includes('onload'), false);
  assert.equal(clean.includes('onclick'), false);
  assert.equal(sanitizeSvgMarkup('<div>not svg</div>'), '');
});

test('mapKeyToOptionIndex maps A-E keys case-insensitively and ignores others', () => {
  assert.equal(mapKeyToOptionIndex('a'), 0);
  assert.equal(mapKeyToOptionIndex('C'), 2);
  assert.equal(mapKeyToOptionIndex('e'), 4);
  assert.equal(mapKeyToOptionIndex('F'), null);
  assert.equal(mapKeyToOptionIndex('ArrowRight'), null);
});
