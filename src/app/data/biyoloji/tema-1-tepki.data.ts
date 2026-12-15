import type { TopicContentData } from '../curriculum-index';
import { BIYO_T1_K1_CONTENT as BIYO_T1_K1_BASE } from './tema-1/k1-bitki-tepki';
import { BIYO_T1_K2_CONTENT as BIYO_T1_K2_BASE } from './tema-1/k2-duyu-noron';
import { BIYO_T1_K3_CONTENT as BIYO_T1_K3_BASE } from './tema-1/k3-sinir-refleks';
import { BIYO_T1_K4_CONTENT as BIYO_T1_K4_BASE } from './tema-1/k4-destek-hareket';
import { BIYO_T1_K5_CONTENT as BIYO_T1_K5_BASE } from './tema-1/k5-bagisiklik-alerji';
import {
  BIYO_T1_MATCHING_PAIRS,
  BIYO_T1_PAROLLA_ITEMS,
  BIYO_T1_TRUE_FALSE_CARDS,
  BIYO_T1_UNIT_EXAM_QUESTIONS as BIYO_T1_UNIT_EXAM_BASE,
} from './tema-1/unite-degerlendirme';
import {
  BIYO_T1_EK_UNIT_EXAM_QUESTIONS,
  BIYO_T1_K1_EK_BLOCKS,
  BIYO_T1_K1_EK_QUESTIONS,
  BIYO_T1_K2_EK_BLOCKS,
  BIYO_T1_K2_EK_QUESTIONS,
  BIYO_T1_K3_EK_BLOCKS,
  BIYO_T1_K3_EK_QUESTIONS,
  BIYO_T1_K4_EK_BLOCKS,
  BIYO_T1_K4_EK_QUESTIONS,
  BIYO_T1_K5_EK_BLOCKS,
  BIYO_T1_K5_EK_QUESTIONS,
} from './tema-1-tepki.ek.data';

export const BIYO_T1_K1_CONTENT: TopicContentData = {
  ...BIYO_T1_K1_BASE,
  blocks: [...BIYO_T1_K1_BASE.blocks, ...BIYO_T1_K1_EK_BLOCKS],
  questions: [...(BIYO_T1_K1_BASE.questions ?? []), ...BIYO_T1_K1_EK_QUESTIONS],
};

export const BIYO_T1_K2_CONTENT: TopicContentData = {
  ...BIYO_T1_K2_BASE,
  blocks: [...BIYO_T1_K2_BASE.blocks, ...BIYO_T1_K2_EK_BLOCKS],
  questions: [...(BIYO_T1_K2_BASE.questions ?? []), ...BIYO_T1_K2_EK_QUESTIONS],
};

export const BIYO_T1_K3_CONTENT: TopicContentData = {
  ...BIYO_T1_K3_BASE,
  blocks: [...BIYO_T1_K3_BASE.blocks, ...BIYO_T1_K3_EK_BLOCKS],
  questions: [...(BIYO_T1_K3_BASE.questions ?? []), ...BIYO_T1_K3_EK_QUESTIONS],
};

export const BIYO_T1_K4_CONTENT: TopicContentData = {
  ...BIYO_T1_K4_BASE,
  blocks: [...BIYO_T1_K4_BASE.blocks, ...BIYO_T1_K4_EK_BLOCKS],
  questions: [...(BIYO_T1_K4_BASE.questions ?? []), ...BIYO_T1_K4_EK_QUESTIONS],
};

export const BIYO_T1_K5_CONTENT: TopicContentData = {
  ...BIYO_T1_K5_BASE,
  blocks: [...BIYO_T1_K5_BASE.blocks, ...BIYO_T1_K5_EK_BLOCKS],
  questions: [...(BIYO_T1_K5_BASE.questions ?? []), ...BIYO_T1_K5_EK_QUESTIONS],
};

export const BIYO_T1_UNIT_EXAM_QUESTIONS = [
  ...BIYO_T1_UNIT_EXAM_BASE,
  ...BIYO_T1_EK_UNIT_EXAM_QUESTIONS,
];

export {
  BIYO_T1_PAROLLA_ITEMS,
  BIYO_T1_MATCHING_PAIRS,
  BIYO_T1_TRUE_FALSE_CARDS,
};

export const BIYO_T1_TOPICS_BY_ID: Readonly<Record<string, TopicContentData>> = {
  'biyo-t1-k1': BIYO_T1_K1_CONTENT,
  'biyo-t1-k2': BIYO_T1_K2_CONTENT,
  'biyo-t1-k3': BIYO_T1_K3_CONTENT,
  'biyo-t1-k4': BIYO_T1_K4_CONTENT,
  'biyo-t1-k5': BIYO_T1_K5_CONTENT,
};

export const BIYO_T1_UNIT_CONTENT = {
  unitId: 'biyo-t1',
  topicsById: BIYO_T1_TOPICS_BY_ID,
  unitExamQuestions: BIYO_T1_UNIT_EXAM_QUESTIONS,
  parollaItems: BIYO_T1_PAROLLA_ITEMS,
  matchingPairs: BIYO_T1_MATCHING_PAIRS,
  trueFalseCards: BIYO_T1_TRUE_FALSE_CARDS,
} as const;
