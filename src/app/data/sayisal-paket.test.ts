import assert from 'node:assert/strict';
import test from 'node:test';
import { BIYOLOJI_SUBJECT } from './biyoloji/biyoloji.data';
import {
  CURRICULUM_INDEX,
  type TopicMeta,
  type UnitMeta,
  hasTopicContentLoader,
  loadTopicData,
} from './curriculum-index';
import { FIZIK_SUBJECT } from './fizik/fizik.data';
import { KIMYA_SUBJECT } from './kimya/kimya.data';
import { MATEMATIK_SUBJECT } from './matematik/matematik.data';

const SAYISAL_SUBJECTS = [MATEMATIK_SUBJECT, FIZIK_SUBJECT, KIMYA_SUBJECT] as const;
const ALL_SUBJECTS = [
  MATEMATIK_SUBJECT,
  FIZIK_SUBJECT,
  KIMYA_SUBJECT,
  BIYOLOJI_SUBJECT,
] as const;

test('Matematik (5 tema), Fizik (3 ünite) ve Kimya (3 tema) tüm 38 alt konu genişletilmiş hedefleri sağlar', async () => {
  assert.equal(MATEMATIK_SUBJECT.units.length, 5);
  assert.equal(FIZIK_SUBJECT.units.length, 3);
  assert.equal(KIMYA_SUBJECT.units.length, 3);

  let totalTopics = 0;

  for (const subject of SAYISAL_SUBJECTS) {
    const indexSubject = CURRICULUM_INDEX.subjects.find((s) => s.id === subject.id);
    if (!indexSubject) {
      throw new Error(`${subject.id} CURRICULUM_INDEX içinde bulunmalı`);
    }

    for (const unit of subject.units) {
      const matchedIndexUnit: UnitMeta | undefined = indexSubject.units.find(
        (u) => u.id === unit.id,
      );
      if (!matchedIndexUnit) {
        throw new Error(`${unit.id} CURRICULUM_INDEX içinde bulunmalı`);
      }

      assert.ok(
        unit.unitExamQuestions.length >= 20,
        `${unit.id} ünite sınavında en az 20 soru olmalı (mevcut: ${unit.unitExamQuestions.length})`,
      );
      assert.equal(unit.unitExamQuestionCount, unit.unitExamQuestions.length);
      assert.equal(matchedIndexUnit.unitExamQuestionCount, unit.unitExamQuestions.length);

      assert.ok(
        unit.parollaItems.length >= 20 && unit.parollaItems.length <= 24,
        `${unit.id} Parolla setinde 20-24 kelime olmalı (mevcut: ${unit.parollaItems.length})`,
      );
      assert.equal(unit.parollaWordCount, unit.parollaItems.length);
      assert.equal(matchedIndexUnit.parollaWordCount, unit.parollaItems.length);

      const letters = new Set(unit.parollaItems.map((p) => p.letter));
      assert.equal(
        letters.size,
        unit.parollaItems.length,
        `${unit.id} Parolla harfleri benzersiz olmalı`,
      );
      assert.equal(letters.has('Ğ'), false, `${unit.id} Parolla setinde Ğ bulunmamalı`);

      assert.ok(
        unit.matchingPairs.length >= 15,
        `${unit.id} kavram eşleştirme setinde en az 15 çift olmalı (mevcut: ${unit.matchingPairs.length})`,
      );
      assert.ok(
        (unit.trueFalseCards?.length ?? 0) >= 6,
        `${unit.id} doğru/yanlış setinde en az 6 kart olmalı`,
      );

      for (const q of unit.unitExamQuestions) {
        assert.equal(q.options.length, 5, `${q.id} 5 şıklı olmalı`);
        assert.equal(new Set(q.options).size, 5, `${q.id} şıkları benzersiz olmalı`);
        assert.ok(q.correctIndex >= 0 && q.correctIndex < 5, `${q.id} doğru şık geçerli olmalı`);
        assert.ok((q.subtopicTag ?? '').trim().length > 0, `${q.id} subtopicTag içermeli`);
        assert.ok(q.solutionSteps.length >= 2, `${q.id} adım adım çözümlü olmalı`);
      }

      for (const topic of unit.topics) {
        totalTopics += 1;
        const indexTopic: TopicMeta | undefined = matchedIndexUnit.topics.find(
          (t) => t.id === topic.id,
        );
        if (!indexTopic) {
          throw new Error(`${topic.id} CURRICULUM_INDEX içinde bulunmalı`);
        }

        assert.equal(topic.isContentReady, true, `${topic.id} hazır işaretlenmeli`);
        assert.equal(
          hasTopicContentLoader(topic.id),
          true,
          `${topic.id} TOPIC_DATA_LOADERS kaydında bulunmalı`,
        );

        const loaded = await loadTopicData(topic.id);
        assert.equal(loaded.status, 'ready', `${topic.id} dinamik import ile yüklenmeli`);
        if (loaded.status !== 'ready') continue;

        const { blocks, questions } = loaded.data;

        assert.ok(
          blocks.some(
            (b) => b.type === 'note' && b.variant === 'info' && b.title.includes('Köprü Kurma'),
          ),
          `${topic.id} Köprü Kurma bloğu içermeli`,
        );
        assert.ok(
          blocks.some((b) => b.type === 'formula'),
          `${topic.id} KaTeX formül bloğu içermeli`,
        );
        assert.ok(
          blocks.some(
            (b) =>
              b.type === 'note' &&
              b.variant === 'warning' &&
              b.title.includes('Kavram Yanılgısı'),
          ),
          `${topic.id} Kavram Yanılgısı Uyarısı bloğu içermeli`,
        );
        assert.ok(
          blocks.some(
            (b) => b.type === 'text' && b.title?.includes('Çözümlü Temel Örnek'),
          ),
          `${topic.id} mevcut Çözümlü Temel Örnek bloğunu korumalı`,
        );

        const stepByStepExamples = blocks.filter(
          (b) => b.type === 'text' && b.title?.includes('Adım Adım Çözümlü Örnek'),
        );
        assert.ok(
          stepByStepExamples.length >= 2,
          `${topic.id} en az 2 adet Adım Adım Çözümlü Örnek bloğu içermeli`,
        );

        const quickTfTable = blocks.find(
          (b) =>
            b.type === 'table' &&
            b.title?.includes('Hızlı Doğru / Yanlış Kontrolü') &&
            b.rows.length === 5,
        );
        assert.ok(
          quickTfTable,
          `${topic.id} 5 maddelik Hızlı Doğru / Yanlış Kontrolü tablosu içermeli`,
        );

        assert.ok(topic.simulation, `${topic.id} simülasyon tanımı içermeli`);
        assert.ok(
          blocks.some((b) => b.type === 'simulation' && b.simulationId === topic.simulation?.id),
          `${topic.id} kendi simülasyonuna (${topic.simulation.id}) bağlı olmalı`,
        );

        assert.ok(
          (questions?.length ?? 0) >= 12,
          `${topic.id} konu testinde en az 12 soru olmalı (mevcut: ${questions?.length ?? 0})`,
        );
        assert.equal(topic.quizCount, questions?.length);
        assert.equal(indexTopic.quizCount, questions?.length);

        const difficulties = new Set((questions ?? []).map((q) => q.difficulty));
        assert.equal(difficulties.has('temel'), true, `${topic.id} temel soru içermeli`);
        assert.equal(difficulties.has('orta'), true, `${topic.id} orta soru içermeli`);
        assert.equal(difficulties.has('ileri'), true, `${topic.id} ileri soru içermeli`);

        for (const q of questions ?? []) {
          assert.equal(q.options.length, 5, `${q.id} 5 şıklı olmalı`);
          assert.equal(new Set(q.options).size, 5, `${q.id} şıkları benzersiz olmalı`);
          assert.ok(q.correctIndex >= 0 && q.correctIndex < 5);
          assert.ok((q.subtopicTag ?? '').trim().length > 0, `${q.id} subtopicTag içermeli`);
          assert.ok(q.solutionSteps.length >= 2, `${q.id} çözümlü olmalı`);
        }
      }
    }
  }

  assert.equal(totalTopics, 38);

  const trigoTopic = MATEMATIK_SUBJECT.units
    .find((u) => u.id === 'mat-t3')
    ?.topics.find((t) => t.id === 'mat-t3-k1');
  assert.ok(
    trigoTopic?.blocks.some(
      (b) => b.type === 'simulation' && b.simulationId === 'sim-mat-birim-cember-dalga',
    ),
    'mat-t3-k1 birim çember simülasyonunu korumalı',
  );
});

test('Tüm 4 derste (13 ünite, 49 konu) ID benzersizliği, biçimlendirme ve kaçış bütünlüğü eksiksizdir', () => {
  // Single-backslash LaTeX typos like \frac (\f), \theta (\t), \beta (\b), \vec (\v), \right (\r) turn into ASCII control chars
  const controlCharPattern = /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/;
  const draftingAsidePattern = /(Bekle:|yerine\s+"|->\s*')/;

  const seenBlockIds = new Set<string>();
  const seenQuestionIds = new Set<string>();
  const seenParollaIds = new Set<string>();
  const seenMatchIds = new Set<string>();

  let totalUnits = 0;
  let totalTopics = 0;

  for (const subject of ALL_SUBJECTS) {
    const serialized = JSON.stringify(subject);
    assert.equal(
      serialized.includes('**'),
      false,
      `${subject.id} içinde ham Markdown ** işaretleri bulunmamalı`,
    );
    assert.equal(
      draftingAsidePattern.test(serialized),
      false,
      `${subject.id} içinde taslak notu/kontrol ifadesi kalmamalı`,
    );

    for (const unit of subject.units) {
      totalUnits += 1;
      assert.ok(unit.unitExamQuestions.length >= 20, `${unit.id} >= 20 ünite sorusu olmalı`);
      assert.ok(
        unit.parollaItems.length >= 20 && unit.parollaItems.length <= 24,
        `${unit.id} 20-24 Parolla maddesi olmalı`,
      );
      assert.ok(unit.matchingPairs.length >= 15, `${unit.id} >= 15 eşleştirme çifti olmalı`);

      for (const item of unit.parollaItems) {
        assert.equal(seenParollaIds.has(item.id), false, `Yinelenen Parolla ID: ${item.id}`);
        seenParollaIds.add(item.id);
        assert.equal(item.prompt.includes('$'), false, `${item.id} Parolla prompt $ içermemeli`);
        assert.equal(item.explanation.includes('$'), false, `${item.id} Parolla açıklama $ içermemeli`);
        assert.equal(controlCharPattern.test(item.prompt), false, `${item.id} kontrol karakteri`);
      }

      for (const pair of unit.matchingPairs) {
        assert.equal(seenMatchIds.has(pair.id), false, `Yinelenen eşleştirme ID: ${pair.id}`);
        seenMatchIds.add(pair.id);
        assert.equal(pair.concept.includes('$'), false, `${pair.id} kavram $ içermemeli`);
        assert.equal(pair.definition.includes('$'), false, `${pair.id} tanımı $ içermemeli`);
        assert.equal(controlCharPattern.test(pair.definition), false, `${pair.id} kontrol karakteri`);
      }

      for (const card of unit.trueFalseCards ?? []) {
        assert.equal(card.statement.includes('$'), false, `${card.id} ifadesi $ içermemeli`);
        assert.equal(card.correction.includes('$'), false, `${card.id} açıklaması $ içermemeli`);
      }

      for (const topic of unit.topics) {
        totalTopics += 1;
        assert.ok(topic.questions.length >= 12, `${topic.id} >= 12 konu sorusu olmalı`);

        const stepByStepExamples = topic.blocks.filter(
          (b) => b.type === 'text' && b.title?.includes('Adım Adım Çözümlü Örnek'),
        );
        assert.ok(
          stepByStepExamples.length >= 2,
          `${topic.id} en az 2 Adım Adım Çözümlü Örnek bloğu içermeli`,
        );

        const quickTfTable = topic.blocks.find(
          (b) =>
            b.type === 'table' &&
            b.title?.includes('Hızlı Doğru / Yanlış Kontrolü') &&
            b.rows.length === 5,
        );
        assert.ok(quickTfTable, `${topic.id} 5 maddelik Hızlı D/Y tablosu içermeli`);

        for (const block of topic.blocks) {
          assert.equal(seenBlockIds.has(block.id), false, `Yinelenen blok ID: ${block.id}`);
          seenBlockIds.add(block.id);

          if (block.type === 'note') {
            assert.equal(
              block.content.includes('$'),
              false,
              `${block.id} note bloğu düz metindir, $ içermemeli`,
            );
            assert.equal(controlCharPattern.test(block.content), false, `${block.id} kontrol karakteri`);
          }
          if (block.type === 'table') {
            const tableText = JSON.stringify([block.headers, block.rows, block.caption ?? '']);
            assert.equal(tableText.includes('$'), false, `${block.id} tablosu $ içermemeli`);
            assert.equal(controlCharPattern.test(tableText), false, `${block.id} kontrol karakteri`);
          }
          if (block.type === 'formula') {
            assert.equal(
              controlCharPattern.test(block.latex),
              false,
              `${block.id} formülünde tek ters eğik çizgi kaçış hatası var`,
            );
            if (block.description) {
              assert.equal(
                block.description.includes('$'),
                false,
                `${block.id} formül açıklaması $ içermemeli`,
              );
            }
          }
          if (block.type === 'text') {
            for (const p of block.paragraphs) {
              assert.equal(
                controlCharPattern.test(p),
                false,
                `${block.id} paragrafında tek ters eğik çizgi kaçış hatası var: ${p.slice(0, 60)}`,
              );
            }
          }
        }

        for (const q of topic.questions) {
          assert.equal(seenQuestionIds.has(q.id), false, `Yinelenen soru ID: ${q.id}`);
          seenQuestionIds.add(q.id);
          assert.equal(controlCharPattern.test(q.question), false, `${q.id} soru metninde kaçış hatası`);
          for (const opt of q.options) {
            assert.equal(controlCharPattern.test(opt), false, `${q.id} şık metninde kaçış hatası`);
          }
          for (const step of q.solutionSteps) {
            assert.equal(controlCharPattern.test(step), false, `${q.id} çözüm adımında kaçış hatası`);
          }
        }
      }

      for (const q of unit.unitExamQuestions) {
        assert.equal(seenQuestionIds.has(q.id), false, `Yinelenen ünite soru ID: ${q.id}`);
        seenQuestionIds.add(q.id);
        assert.equal(controlCharPattern.test(q.question), false, `${q.id} soru metninde kaçış hatası`);
        for (const opt of q.options) {
          assert.equal(controlCharPattern.test(opt), false, `${q.id} şık metninde kaçış hatası`);
        }
        for (const step of q.solutionSteps) {
          assert.equal(controlCharPattern.test(step), false, `${q.id} çözüm adımında kaçış hatası`);
        }
      }
    }
  }

  assert.equal(totalUnits, 13);
  assert.equal(totalTopics, 49);
});
