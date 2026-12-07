import type {
  CurriculumCatalog,
  Subject,
  SubjectId,
  Topic,
  Unit,
} from '../core/models/curriculum.models';
import { BIYOLOJI_SUBJECT } from './biyoloji/biyoloji.data';
import { FIZIK_SUBJECT } from './fizik/fizik.data';
import { KIMYA_SUBJECT } from './kimya/kimya.data';
import { MATEMATIK_SUBJECT } from './matematik/matematik.data';

export const CURRICULUM_CATALOG: CurriculumCatalog = {
  schemaVersion: '1.0.0',
  grade: 11,
  curriculum: 'Türkiye Yüzyılı Maarif Modeli - 11. Sınıf Sayısal Çekirdek',
  subjects: [MATEMATIK_SUBJECT, FIZIK_SUBJECT, KIMYA_SUBJECT, BIYOLOJI_SUBJECT],
};

export const SUBJECT_LOADERS: Record<SubjectId, () => Promise<Subject>> = {
  matematik: () => import('./matematik/matematik.data').then((m) => m.MATEMATIK_SUBJECT),
  fizik: () => import('./fizik/fizik.data').then((m) => m.FIZIK_SUBJECT),
  kimya: () => import('./kimya/kimya.data').then((m) => m.KIMYA_SUBJECT),
  biyoloji: () => import('./biyoloji/biyoloji.data').then((m) => m.BIYOLOJI_SUBJECT),
};

export function isValidSubjectId(value: string | undefined): value is SubjectId {
  return (
    value === 'matematik' ||
    value === 'fizik' ||
    value === 'kimya' ||
    value === 'biyoloji'
  );
}

export function getSubjectById(subjectId: string | undefined): Subject | undefined {
  if (!isValidSubjectId(subjectId)) {
    return undefined;
  }
  return CURRICULUM_CATALOG.subjects.find((subject) => subject.id === subjectId);
}

export function getUnitById(
  subjectId: string | undefined,
  unitId: string | undefined
): { subject: Subject; unit: Unit } | undefined {
  const subject = getSubjectById(subjectId);
  if (!subject || !unitId) {
    return undefined;
  }
  const unit = subject.units.find((item) => item.id === unitId);
  if (!unit) {
    return undefined;
  }
  return { subject, unit };
}

export function getTopicById(
  subjectId: string | undefined,
  unitId: string | undefined,
  topicId: string | undefined
): { subject: Subject; unit: Unit; topic: Topic } | undefined {
  const unitResult = getUnitById(subjectId, unitId);
  if (!unitResult || !topicId) {
    return undefined;
  }
  const topic = unitResult.unit.topics.find((item) => item.id === topicId);
  if (!topic) {
    return undefined;
  }
  return { ...unitResult, topic };
}
