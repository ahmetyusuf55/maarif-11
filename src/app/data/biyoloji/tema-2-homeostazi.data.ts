import type { TopicContentData } from '../curriculum-index';
import { BIYO_T2_K1_CONTENT as BIYO_T2_K1_BASE } from './tema-2/k1-homeostazi-feedback';
import { BIYO_T2_K2_CONTENT as BIYO_T2_K2_BASE } from './tema-2/k2-sinir-endokrin';
import { BIYO_T2_K3_CONTENT as BIYO_T2_K3_BASE } from './tema-2/k3-dolasim-starling';
import { BIYO_T2_K4_CONTENT as BIYO_T2_K4_BASE } from './tema-2/k4-solunum-ph';
import { BIYO_T2_K5_CONTENT as BIYO_T2_K5_BASE } from './tema-2/k5-bosaltim-nefron';
import { BIYO_T2_K6_CONTENT as BIYO_T2_K6_BASE } from './tema-2/k6-sistem-orkestrasi';
import {
  BIYO_T2_MATCHING_PAIRS,
  BIYO_T2_PAROLLA_ITEMS,
  BIYO_T2_TRUE_FALSE_CARDS,
  BIYO_T2_UNIT_EXAM_QUESTIONS as BIYO_T2_UNIT_EXAM_BASE,
} from './tema-2/unite-degerlendirme';
import {
  BIYO_T2_EK_UNIT_EXAM_QUESTIONS,
  BIYO_T2_K1_EK_BLOCKS,
  BIYO_T2_K1_EK_QUESTIONS,
  BIYO_T2_K2_EK_BLOCKS,
  BIYO_T2_K2_EK_QUESTIONS,
  BIYO_T2_K3_EK_BLOCKS,
  BIYO_T2_K3_EK_QUESTIONS,
  BIYO_T2_K4_EK_BLOCKS,
  BIYO_T2_K4_EK_QUESTIONS,
  BIYO_T2_K5_EK_BLOCKS,
  BIYO_T2_K5_EK_QUESTIONS,
  BIYO_T2_K6_EK_BLOCKS,
  BIYO_T2_K6_EK_QUESTIONS,
} from './tema-2-homeostazi.ek.data';

export const BIYO_T2_K1_CONTENT: TopicContentData = {
  ...BIYO_T2_K1_BASE,
  blocks: [...BIYO_T2_K1_BASE.blocks, ...BIYO_T2_K1_EK_BLOCKS],
  questions: [...(BIYO_T2_K1_BASE.questions ?? []), ...BIYO_T2_K1_EK_QUESTIONS],
};

export const BIYO_T2_K2_CONTENT: TopicContentData = {
  ...BIYO_T2_K2_BASE,
  blocks: [...BIYO_T2_K2_BASE.blocks, ...BIYO_T2_K2_EK_BLOCKS],
  questions: [...(BIYO_T2_K2_BASE.questions ?? []), ...BIYO_T2_K2_EK_QUESTIONS],
};

export const BIYO_T2_K3_CONTENT: TopicContentData = {
  ...BIYO_T2_K3_BASE,
  blocks: [...BIYO_T2_K3_BASE.blocks, ...BIYO_T2_K3_EK_BLOCKS],
  questions: [...(BIYO_T2_K3_BASE.questions ?? []), ...BIYO_T2_K3_EK_QUESTIONS],
};

export const BIYO_T2_K4_CONTENT: TopicContentData = {
  ...BIYO_T2_K4_BASE,
  blocks: [...BIYO_T2_K4_BASE.blocks, ...BIYO_T2_K4_EK_BLOCKS],
  questions: [...(BIYO_T2_K4_BASE.questions ?? []), ...BIYO_T2_K4_EK_QUESTIONS],
};

export const BIYO_T2_K5_CONTENT: TopicContentData = {
  ...BIYO_T2_K5_BASE,
  blocks: [...BIYO_T2_K5_BASE.blocks, ...BIYO_T2_K5_EK_BLOCKS],
  questions: [...(BIYO_T2_K5_BASE.questions ?? []), ...BIYO_T2_K5_EK_QUESTIONS],
};

export const BIYO_T2_K6_CONTENT: TopicContentData = {
  ...BIYO_T2_K6_BASE,
  blocks: [...BIYO_T2_K6_BASE.blocks, ...BIYO_T2_K6_EK_BLOCKS],
  questions: [...(BIYO_T2_K6_BASE.questions ?? []), ...BIYO_T2_K6_EK_QUESTIONS],
};

export const BIYO_T2_UNIT_EXAM_QUESTIONS = [
  ...BIYO_T2_UNIT_EXAM_BASE,
  ...BIYO_T2_EK_UNIT_EXAM_QUESTIONS,
];

export {
  BIYO_T2_PAROLLA_ITEMS,
  BIYO_T2_MATCHING_PAIRS,
  BIYO_T2_TRUE_FALSE_CARDS,
};

export const BIYO_T2_TOPICS_BY_ID: Readonly<Record<string, TopicContentData>> = {
  'biyo-t2-k1': BIYO_T2_K1_CONTENT,
  'biyo-t2-k2': BIYO_T2_K2_CONTENT,
  'biyo-t2-k3': BIYO_T2_K3_CONTENT,
  'biyo-t2-k4': BIYO_T2_K4_CONTENT,
  'biyo-t2-k5': BIYO_T2_K5_CONTENT,
  'biyo-t2-k6': BIYO_T2_K6_CONTENT,
};

export const BIYO_T2_UNIT_CONTENT = {
  unitId: 'biyo-t2',
  topicsById: BIYO_T2_TOPICS_BY_ID,
  unitExamQuestions: BIYO_T2_UNIT_EXAM_QUESTIONS,
  parollaItems: BIYO_T2_PAROLLA_ITEMS,
  matchingPairs: BIYO_T2_MATCHING_PAIRS,
  trueFalseCards: BIYO_T2_TRUE_FALSE_CARDS,
} as const;
