import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CURRICULUM_INDEX,
  hasTopicContentLoader,
  loadTopicData,
} from './curriculum-index';
import { FIZIK_SUBJECT } from './fizik/fizik.data';
import { KIMYA_SUBJECT } from './kimya/kimya.data';
import { MATEMATIK_SUBJECT } from './matematik/matematik.data';

const SAYISAL_SUBJECTS = [MATEMATIK_SUBJECT, FIZIK_SUBJECT, KIMYA_SUBJECT] as const;

test('Matematik (5 tema), Fizik (3 ünite) ve Kimya (3 tema) tüm 38 alt konu lazy loader ile yüklenir', async () => {
  assert.equal(MATEMATIK_SUBJECT.units.length, 5);
  assert.equal(FIZIK_SUBJECT.units.length, 3);
  assert.equal(KIMYA_SUBJECT.units.length, 3);

  let totalTopics = 0;

  for (const subject of SAYISAL_SUBJECTS) {
    const indexSubject = CURRICULUM_INDEX.subjects.find((s) => s.id === subject.id);
    assert.ok(indexSubject, `${subject.id} CURRICULUM_INDEX içinde bulunmalı`);

    for (const unit of subject.units) {
      assert.equal(
        unit.unitExamQuestions.length,
        6,
        `${unit.id} ünite sınavında tam 6 soru olmalı`,
      );
      assert.equal(unit.unitExamQuestionCount, 6);

      assert.equal(
        unit.parollaItems.length,
        10,
        `${unit.id} Parolla setinde tam 10 kelime olmalı`,
      );
      assert.equal(unit.parollaWordCount, 10);

      const letters = new Set(unit.parollaItems.map((p) => p.letter));
      assert.equal(
        letters.size,
        10,
        `${unit.id} Parolla harfleri benzersiz olmalı`,
      );
      assert.equal(letters.has('Ğ'), false, `${unit.id} Parolla setinde Ğ bulunmamalı`);

      assert.equal(
        unit.matchingPairs.length,
        6,
        `${unit.id} kavram eşleştirme setinde 6 çift olmalı`,
      );
      assert.equal(
        unit.trueFalseCards?.length,
        6,
        `${unit.id} doğru/yanlış setinde 6 kart olmalı`,
      );

      for (const q of unit.unitExamQuestions) {
        assert.equal(q.options.length, 5, `${q.id} 5 şıklı olmalı`);
        assert.equal(new Set(q.options).size, 5, `${q.id} şıkları benzersiz olmalı`);
        assert.ok(q.correctIndex >= 0 && q.correctIndex < 5, `${q.id} doğru şık geçerli olmalı`);
        assert.ok(q.solutionSteps.length >= 2, `${q.id} adım adım çözümlü olmalı`);
      }

      for (const topic of unit.topics) {
        totalTopics += 1;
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
          `${topic.id} Çözümlü Temel Örnek bloğu içermeli`,
        );
        assert.ok(topic.simulation, `${topic.id} simülasyon tanımı içermeli`);
        assert.ok(
          blocks.some((b) => b.type === 'simulation' && b.simulationId === topic.simulation?.id),
          `${topic.id} kendi simülasyonuna (${topic.simulation.id}) bağlı olmalı`,
        );

        assert.equal(questions?.length, 3, `${topic.id} konu testinde tam 3 soru olmalı`);
        assert.equal(topic.quizCount, 3);
        for (const q of questions ?? []) {
          assert.equal(q.options.length, 5, `${q.id} 5 şıklı olmalı`);
          assert.equal(new Set(q.options).size, 5, `${q.id} şıkları benzersiz olmalı`);
          assert.ok(q.correctIndex >= 0 && q.correctIndex < 5);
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

test('Matematik, Fizik ve Kimya içeriklerinde ham Markdown (**), düz metinde ($) veya bozuk kaçış karakteri bulunmaz', () => {
  // Single-backslash LaTeX typos like \frac (\f), \theta (\t), \beta (\b), \vec (\v), \right (\r) turn into ASCII control chars
  const controlCharPattern = /[\u0007\u0008\u000b\u000c\r\t]/;

  for (const subject of SAYISAL_SUBJECTS) {
    const serialized = JSON.stringify(subject);
    assert.equal(
      serialized.includes('**'),
      false,
      `${subject.id} içinde ham Markdown ** işaretleri bulunmamalı`,
    );

    for (const unit of subject.units) {
      for (const item of unit.parollaItems) {
        assert.equal(item.prompt.includes('$'), false, `${unit.id} Parolla prompt $ içermemeli`);
        assert.equal(item.explanation.includes('$'), false, `${unit.id} Parolla açıklama $ içermemeli`);
        assert.equal(controlCharPattern.test(item.prompt), false);
      }
      for (const pair of unit.matchingPairs) {
        assert.equal(pair.definition.includes('$'), false, `${pair.id} tanımı $ içermemeli`);
        assert.equal(controlCharPattern.test(pair.definition), false);
      }
      for (const card of unit.trueFalseCards ?? []) {
        assert.equal(card.statement.includes('$'), false, `${card.id} ifadesi $ içermemeli`);
        assert.equal(card.correction.includes('$'), false, `${card.id} açıklaması $ içermemeli`);
      }

      for (const topic of unit.topics) {
        for (const block of topic.blocks) {
          if (block.type === 'note') {
            assert.equal(
              block.content.includes('$'),
              false,
              `${block.id} note bloğu düz metindir, $ içermemeli`,
            );
            assert.equal(controlCharPattern.test(block.content), false, `${block.id} kontrol karakteri içermemeli`);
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
});
