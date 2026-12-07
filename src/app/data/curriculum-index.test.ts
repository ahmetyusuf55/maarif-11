import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CURRICULUM_INDEX,
  findTopicMetaById,
  getCurriculumIndexTotals,
  getSubjectMetaById,
  getTopicMetaById,
  getUnitMetaById,
  hasTopicContentLoader,
  loadTopicData,
} from './curriculum-index';

test('CURRICULUM_INDEX contains all 4 TYMM subjects, 13 units, 49 topics, and 620 total hours', () => {
  const totals = getCurriculumIndexTotals();
  assert.equal(totals.subjectCount, 4);
  assert.equal(totals.unitCount, 13);
  assert.equal(totals.topicCount, 49);
  assert.equal(totals.totalHours, 620);

  const ids = CURRICULUM_INDEX.subjects.map((s) => s.id);
  assert.deepEqual(ids, ['matematik', 'fizik', 'kimya', 'biyoloji']);
});

test('every topic in CURRICULUM_INDEX defines required metadata and planned simulations', () => {
  for (const subject of CURRICULUM_INDEX.subjects) {
    assert.ok(subject.units.length > 0);
    for (const unit of subject.units) {
      assert.equal(unit.subjectId, subject.id);
      assert.ok(unit.summary.length > 10);
      assert.ok(unit.topics.length > 0);
      for (const topic of unit.topics) {
        assert.equal(topic.subjectId, subject.id);
        assert.equal(topic.unitId, unit.id);
        assert.ok(topic.title.length > 0);
        assert.ok(topic.summary.length > 10);
        assert.ok(topic.estimatedMinutes > 0);
        assert.ok(topic.keyConcepts.length > 0);
        assert.ok(topic.maarifApproach.bridgeQuestion.length > 10);
        assert.ok(topic.plannedSimulations.length > 0);
      }
    }
  }
});

test('lookup helpers resolve subject, unit, and topic metadata accurately', () => {
  const math = getSubjectMetaById('matematik');
  assert.equal(math?.title, 'Matematik');
  assert.equal(getSubjectMetaById('gecersiz'), undefined);

  const fizU1 = getUnitMetaById('fizik', 'fiz-u1');
  assert.equal(fizU1?.unit.officialName, '1. Ünite: Kuvvet ve Hareket');

  const trigo = getTopicMetaById('matematik', 'mat-t3', 'mat-t3-k1');
  assert.equal(trigo?.topic.plannedSimulations[0]?.id, 'sim-mat-birim-cember-dalga');

  const found = findTopicMetaById('biyo-t2-k5');
  assert.equal(found?.subject.id, 'biyoloji');
  assert.equal(found?.unit.id, 'biyo-t2');
});

test('loadTopicData resolves authored topics as ready and unknown topics safely to preparing state without throwing', async () => {
  assert.equal(hasTopicContentLoader('fiz-u1-k1'), true);
  assert.equal(hasTopicContentLoader('olmayan-konu-id'), false);

  const authored = await loadTopicData('fiz-u1-k1');
  assert.equal(authored.status, 'ready');
  if (authored.status === 'ready') {
    assert.equal(authored.topicId, 'fiz-u1-k1');
    assert.ok(authored.data.blocks.length >= 5);
  }

  const unknown = await loadTopicData('olmayan-konu-id');
  assert.deepEqual(unknown, {
    status: 'preparing',
    topicId: 'olmayan-konu-id',
    reason: 'not-authored',
  });
});
