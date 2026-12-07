import type { TopicContentData } from '../curriculum-index';
import { BIYO_T2_K1_CONTENT } from './tema-2/k1-homeostazi-feedback';
import { BIYO_T2_K2_CONTENT } from './tema-2/k2-sinir-endokrin';
import { BIYO_T2_K3_CONTENT } from './tema-2/k3-dolasim-starling';
import { BIYO_T2_K4_CONTENT } from './tema-2/k4-solunum-ph';
import { BIYO_T2_K5_CONTENT } from './tema-2/k5-bosaltim-nefron';
import { BIYO_T2_K6_CONTENT } from './tema-2/k6-sistem-orkestrasi';
import {
  BIYO_T2_MATCHING_PAIRS,
  BIYO_T2_PAROLLA_ITEMS,
  BIYO_T2_TRUE_FALSE_CARDS,
  BIYO_T2_UNIT_EXAM_QUESTIONS,
} from './tema-2/unite-degerlendirme';

export {
  BIYO_T2_K1_CONTENT,
  BIYO_T2_K2_CONTENT,
  BIYO_T2_K3_CONTENT,
  BIYO_T2_K4_CONTENT,
  BIYO_T2_K5_CONTENT,
  BIYO_T2_K6_CONTENT,
  BIYO_T2_UNIT_EXAM_QUESTIONS,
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
