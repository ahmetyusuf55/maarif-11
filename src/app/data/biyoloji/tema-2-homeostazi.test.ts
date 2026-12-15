import assert from 'node:assert/strict';
import test from 'node:test';
import { hasTopicContentLoader, loadTopicData } from '../curriculum-index';
import { BIYOLOJI_SUBJECT } from './biyoloji.data';
import {
  BIYO_T2_MATCHING_PAIRS,
  BIYO_T2_PAROLLA_ITEMS,
  BIYO_T2_TOPICS_BY_ID,
  BIYO_T2_TRUE_FALSE_CARDS,
  BIYO_T2_UNIT_EXAM_QUESTIONS,
} from './tema-2-homeostazi.data';

const BIYO_T2_TOPIC_IDS = [
  'biyo-t2-k1',
  'biyo-t2-k2',
  'biyo-t2-k3',
  'biyo-t2-k4',
  'biyo-t2-k5',
  'biyo-t2-k6',
] as const;

test('all 6 Biyoloji 2. Tema (Homeostazi) topics load dynamically via loadTopicData', async () => {
  for (const topicId of BIYO_T2_TOPIC_IDS) {
    assert.equal(hasTopicContentLoader(topicId), true, `${topicId} loader kayıtlı olmalı`);
    const result = await loadTopicData(topicId);
    assert.equal(result.status, 'ready', `${topicId} ready durumunda dönmeli`);
    if (result.status === 'ready') {
      assert.equal(result.data.id, topicId);
      assert.ok(result.data.blocks.length >= 6, `${topicId} zengin içerik bloklarına sahip olmalı`);
      assert.ok(
        (result.data.questions?.length ?? 0) >= 12,
        `${topicId} en az 12 konu sorusu içermeli`,
      );
      assert.ok(
        (result.data.matchingPairs?.length ?? 0) >= 6,
        `${topicId} eşleştirme çiftleri içermeli`,
      );
      assert.ok(
        (result.data.trueFalseCards?.length ?? 0) >= 6,
        `${topicId} doğru/yanlış kartları içermeli`,
      );
    }
  }
});

test('every Biyoloji 2. Tema topic includes misconception warning, daily-life info, table, and XSS-safe SVG visual', () => {
  for (const topicId of BIYO_T2_TOPIC_IDS) {
    const content = BIYO_T2_TOPICS_BY_ID[topicId];
    assert.ok(content, `${topicId} içeriği bulunmalı`);

    const hasWarning = content.blocks.some(
      (b) => b.type === 'note' && b.variant === 'warning' && b.title.includes('Kavram Yanılgısı'),
    );
    const hasDailyLife = content.blocks.some(
      (b) => b.type === 'note' && b.variant === 'info' && b.title.includes('Günlük Hayat'),
    );
    const hasTable = content.blocks.some((b) => b.type === 'table' && b.rows.length >= 3);
    const visualBlock = content.blocks.find((b) => b.type === 'visual');

    assert.equal(hasWarning, true, `${topicId} Kavram Yanılgısı Uyarısı içermeli`);
    assert.equal(hasDailyLife, true, `${topicId} Günlük Hayat Bağlantısı içermeli`);
    assert.equal(hasTable, true, `${topicId} karşılaştırma tablosu içermeli`);
    assert.ok(visualBlock && visualBlock.type === 'visual', `${topicId} görsel bloğu içermeli`);
    assert.ok(
      visualBlock.svgMarkup?.includes('<svg') && visualBlock.svgMarkup.includes('viewBox='),
      `${topicId} geçerli inline SVG diyagramı içermeli`,
    );
    assert.equal(
      /<script|on\w+=/i.test(visualBlock.svgMarkup ?? ''),
      false,
      `${topicId} SVG içeriği XSS-güvenli olmalı`,
    );
  }
});

test('all Biyoloji 2. Tema topic quizzes and unit exam questions satisfy integrity and coverage rules', () => {
  for (const topicId of BIYO_T2_TOPIC_IDS) {
    const questions = BIYO_T2_TOPICS_BY_ID[topicId].questions ?? [];
    assert.ok(questions.length >= 12, `${topicId} en az 12 soruya sahip olmalı`);

    const difficulties = new Set(questions.map((q) => q.difficulty));
    assert.equal(difficulties.has('temel'), true, `${topicId} temel soru içermeli`);
    assert.equal(difficulties.has('orta'), true, `${topicId} orta soru içermeli`);
    assert.equal(difficulties.has('ileri'), true, `${topicId} ileri soru içermeli`);

    for (const q of questions) {
      assert.equal(q.options.length, 5);
      assert.equal(new Set(q.options).size, 5, `${q.id} şıkları benzersiz olmalı`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex <= 4);
      assert.ok(q.solutionSteps.length >= 2, `${q.id} adım adım çözüm içermeli`);
      if (q.svgVisual) {
        assert.ok(q.svgVisual.includes('<svg') && !/<script|on\w+=/i.test(q.svgVisual));
      }
    }
  }

  assert.ok(BIYO_T2_UNIT_EXAM_QUESTIONS.length >= 20, 'Ünite değerlendirmesi en az 20 soru olmalı');
  const coveredTopics = new Set(BIYO_T2_UNIT_EXAM_QUESTIONS.map((q) => q.topicId));
  assert.equal(coveredTopics.size, 6, 'Ünite sınavı 2. Temanın tüm 6 konusunu kapsamalı');

  for (const q of BIYO_T2_UNIT_EXAM_QUESTIONS) {
    assert.equal(q.options.length, 5);
    assert.equal(new Set(q.options).size, 5);
    assert.ok(q.solutionSteps.length >= 2);
  }
});

test('Biyoloji 2. Tema Parolla, matching pairs, and subject catalog wiring are complete while other subjects remain untouched', () => {
  assert.ok(
    BIYO_T2_PAROLLA_ITEMS.length >= 18 && BIYO_T2_PAROLLA_ITEMS.length <= 24,
    'Parolla veri seti 18-24 harf aralığında olmalı',
  );
  const letters = new Set(BIYO_T2_PAROLLA_ITEMS.map((item) => item.letter));
  assert.equal(letters.size, BIYO_T2_PAROLLA_ITEMS.length, 'Parolla harfleri benzersiz olmalı');
  assert.equal(letters.has('Ğ'), false, 'Parolla setinde Ğ bulunmamalı');

  assert.ok(BIYO_T2_MATCHING_PAIRS.length >= 12, 'En az 12 eşleştirme çifti olmalı');
  assert.ok(BIYO_T2_TRUE_FALSE_CARDS.length >= 10, 'Ünite D/Y kartları bulunmalı');

  const tema2 = BIYOLOJI_SUBJECT.units.find((u) => u.id === 'biyo-t2');
  assert.ok(tema2);
  assert.equal(tema2.unitExamQuestions.length, BIYO_T2_UNIT_EXAM_QUESTIONS.length);
  assert.equal(tema2.parollaItems.length, BIYO_T2_PAROLLA_ITEMS.length);
  assert.equal(tema2.matchingPairs.length, BIYO_T2_MATCHING_PAIRS.length);
  assert.equal(tema2.topics.every((t) => t.isContentReady), true);

  assert.equal(hasTopicContentLoader('olmayan-konu-id'), false);
});

test('Biyoloji 2. Tema content contains no raw Markdown bold (**) or unrendered $ tokens in plain-text blocks', () => {
  const serialized = JSON.stringify({
    topics: BIYO_T2_TOPICS_BY_ID,
    unitExam: BIYO_T2_UNIT_EXAM_QUESTIONS,
    parolla: BIYO_T2_PAROLLA_ITEMS,
    matching: BIYO_T2_MATCHING_PAIRS,
    trueFalse: BIYO_T2_TRUE_FALSE_CARDS,
  });
  assert.equal(
    serialized.includes('**'),
    false,
    'İçerik metinlerinde ham Markdown ** işaretleri bulunmamalıdır',
  );

  for (const topicId of BIYO_T2_TOPIC_IDS) {
    for (const block of BIYO_T2_TOPICS_BY_ID[topicId].blocks) {
      if (block.type === 'note') {
        assert.equal(block.content.includes('$'), false, `${block.id} note içeriğinde ham $ bulunmamalı`);
      } else if (block.type === 'table') {
        const tableText = JSON.stringify([block.headers, block.rows, block.caption ?? '']);
        assert.equal(tableText.includes('$'), false, `${block.id} tablosunda ham $ bulunmamalı`);
      } else if (block.type === 'visual') {
        assert.equal(
          (block.description ?? '').includes('$') || (block.caption ?? '').includes('$'),
          false,
          `${block.id} görsel açıklamasında ham $ bulunmamalı`,
        );
      }
    }
  }
});

