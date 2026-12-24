// Registry and Progress Record for Ancient Indian History (19 Chapters, 56 Topics)
import { FullChapterData } from '../earthMotionsChapter';
import { ANCIENT_TOPIC_1_1, ANCIENT_TOPIC_1_2, ANCIENT_TOPIC_1_3 } from './ch01';
import { ANCIENT_TOPIC_2_1, ANCIENT_TOPIC_2_2 } from './ch02';
import { ANCIENT_TOPIC_3_1, ANCIENT_TOPIC_3_2, ANCIENT_TOPIC_3_3 } from './ch03';
import { ANCIENT_TOPIC_4_1, ANCIENT_TOPIC_4_2 } from './ch04';
import { ANCIENT_TOPIC_5_1, ANCIENT_TOPIC_5_2, ANCIENT_TOPIC_5_3 } from './ch05';
import { ANCIENT_TOPIC_6_1, ANCIENT_TOPIC_6_2, ANCIENT_TOPIC_6_3 } from './ch06';
import { ANCIENT_TOPIC_7_1, ANCIENT_TOPIC_7_2, ANCIENT_TOPIC_7_3 } from './ch07';
import { ANCIENT_TOPIC_8_1, ANCIENT_TOPIC_8_2, ANCIENT_TOPIC_8_3 } from './ch08';
import { ANCIENT_TOPIC_9_1, ANCIENT_TOPIC_9_2, ANCIENT_TOPIC_9_3, ANCIENT_TOPIC_9_4 } from './ch09';
import { ANCIENT_TOPIC_10_1, ANCIENT_TOPIC_10_2, ANCIENT_TOPIC_10_3 } from './ch10';
import { ANCIENT_TOPIC_11_1, ANCIENT_TOPIC_11_2, ANCIENT_TOPIC_11_3 } from './ch11';
import { ANCIENT_TOPIC_12_1, ANCIENT_TOPIC_12_2, ANCIENT_TOPIC_12_3 } from './ch12';
import { ANCIENT_TOPIC_13_1, ANCIENT_TOPIC_13_2, ANCIENT_TOPIC_13_3 } from './ch13';
import { ANCIENT_TOPIC_14_1, ANCIENT_TOPIC_14_2, ANCIENT_TOPIC_14_3 } from './ch14';
import { ANCIENT_TOPIC_15_1, ANCIENT_TOPIC_15_2, ANCIENT_TOPIC_15_3 } from './ch15';
import { ANCIENT_TOPIC_16_1, ANCIENT_TOPIC_16_2, ANCIENT_TOPIC_16_3 } from './ch16';
import { ANCIENT_TOPIC_17_1, ANCIENT_TOPIC_17_2, ANCIENT_TOPIC_17_3 } from './ch17';
import { ANCIENT_TOPIC_18_1, ANCIENT_TOPIC_18_2, ANCIENT_TOPIC_18_3 } from './ch18';
import { ANCIENT_TOPIC_19_1, ANCIENT_TOPIC_19_2, ANCIENT_TOPIC_19_3 } from './ch19';

export const ANCIENT_HISTORY_CHAPTERS: Record<string, FullChapterData> = {
  '1.1': ANCIENT_TOPIC_1_1,
  '1.2': ANCIENT_TOPIC_1_2,
  '1.3': ANCIENT_TOPIC_1_3,
  '2.1': ANCIENT_TOPIC_2_1,
  '2.2': ANCIENT_TOPIC_2_2,
  '3.1': ANCIENT_TOPIC_3_1,
  '3.2': ANCIENT_TOPIC_3_2,
  '3.3': ANCIENT_TOPIC_3_3,
  '4.1': ANCIENT_TOPIC_4_1,
  '4.2': ANCIENT_TOPIC_4_2,
  '5.1': ANCIENT_TOPIC_5_1,
  '5.2': ANCIENT_TOPIC_5_2,
  '5.3': ANCIENT_TOPIC_5_3,
  '6.1': ANCIENT_TOPIC_6_1,
  '6.2': ANCIENT_TOPIC_6_2,
  '6.3': ANCIENT_TOPIC_6_3,
  '7.1': ANCIENT_TOPIC_7_1,
  '7.2': ANCIENT_TOPIC_7_2,
  '7.3': ANCIENT_TOPIC_7_3,
  '8.1': ANCIENT_TOPIC_8_1,
  '8.2': ANCIENT_TOPIC_8_2,
  '8.3': ANCIENT_TOPIC_8_3,
  '9.1': ANCIENT_TOPIC_9_1,
  '9.2': ANCIENT_TOPIC_9_2,
  '9.3': ANCIENT_TOPIC_9_3,
  '9.4': ANCIENT_TOPIC_9_4,
  '10.1': ANCIENT_TOPIC_10_1,
  '10.2': ANCIENT_TOPIC_10_2,
  '10.3': ANCIENT_TOPIC_10_3,
  '11.1': ANCIENT_TOPIC_11_1,
  '11.2': ANCIENT_TOPIC_11_2,
  '11.3': ANCIENT_TOPIC_11_3,
  '12.1': ANCIENT_TOPIC_12_1,
  '12.2': ANCIENT_TOPIC_12_2,
  '12.3': ANCIENT_TOPIC_12_3,
  '13.1': ANCIENT_TOPIC_13_1,
  '13.2': ANCIENT_TOPIC_13_2,
  '13.3': ANCIENT_TOPIC_13_3,
  '14.1': ANCIENT_TOPIC_14_1,
  '14.2': ANCIENT_TOPIC_14_2,
  '14.3': ANCIENT_TOPIC_14_3,
  '15.1': ANCIENT_TOPIC_15_1,
  '15.2': ANCIENT_TOPIC_15_2,
  '15.3': ANCIENT_TOPIC_15_3,
  '16.1': ANCIENT_TOPIC_16_1,
  '16.2': ANCIENT_TOPIC_16_2,
  '16.3': ANCIENT_TOPIC_16_3,
  '17.1': ANCIENT_TOPIC_17_1,
  '17.2': ANCIENT_TOPIC_17_2,
  '17.3': ANCIENT_TOPIC_17_3,
  '18.1': ANCIENT_TOPIC_18_1,
  '18.2': ANCIENT_TOPIC_18_2,
  '18.3': ANCIENT_TOPIC_18_3,
  '19.1': ANCIENT_TOPIC_19_1,
  '19.2': ANCIENT_TOPIC_19_2,
  '19.3': ANCIENT_TOPIC_19_3,
};

export interface AncientTopicProgressRecord {
  no: string;
  title: string;
  chapterNo: number;
  status: 'done' | 'pending';
}

export const ANCIENT_HISTORY_RECORD = {
  totalTopics: 56,
  completedCount: 56,
  pendingCount: 0,
  doneTopics: [{"no": "1.1", "title": "Literary sources and foreign accounts", "chapterNo": 1}, {"no": "1.2", "title": "Inscriptions and coins", "chapterNo": 1}, {"no": "1.3", "title": "Monuments, excavations and dating", "chapterNo": 1}, {"no": "2.1", "title": "Palaeolithic and Mesolithic", "chapterNo": 2}, {"no": "2.2", "title": "Neolithic, Chalcolithic and megalithic", "chapterNo": 2}, {"no": "3.1", "title": "Sites and town planning", "chapterNo": 3}, {"no": "3.2", "title": "Economy, seals, religion and art", "chapterNo": 3}, {"no": "3.3", "title": "Decline, the Vedic contrast and the legacy", "chapterNo": 3}, {"no": "4.1", "title": "Vedic texts and Rigvedic life", "chapterNo": 4}, {"no": "4.2", "title": "Later Vedic, iron and kingdoms", "chapterNo": 4}, {"no": "5.1", "title": "Jainism and Buddhism: Background and Jainism", "chapterNo": 5}, {"no": "5.2", "title": "Jainism and Buddhism: The Buddha, councils and schools", "chapterNo": 5}, {"no": "5.3", "title": "Jainism and Buddhism: Spread, decline and legacy", "chapterNo": 5}, {"no": "6.1", "title": "The sixteen states, ganas and towns", "chapterNo": 6}, {"no": "6.2", "title": "Rise of Magadha", "chapterNo": 6}, {"no": "6.3", "title": "The Nandas: India’s first empire builders", "chapterNo": 6}, {"no": "7.1", "title": "Persians and Alexander: The Persian (Achaemenid) conquest", "chapterNo": 7}, {"no": "7.2", "title": "Persians and Alexander: Alexander’s campaign (327–325 BCE)", "chapterNo": 7}, {"no": "7.3", "title": "Persians and Alexander: What the invasions left behind", "chapterNo": 7}, {"no": "8.1", "title": "Rulers and dhamma", "chapterNo": 8}, {"no": "8.2", "title": "Edicts, administration and economy", "chapterNo": 8}, {"no": "8.3", "title": "Mauryan art and the decline of the empire", "chapterNo": 8}, {"no": "9.1", "title": "Shungas, Indo-Greeks, Shakas and Kushanas", "chapterNo": 9}, {"no": "9.2", "title": "Satavahanas and art", "chapterNo": 9}, {"no": "9.3", "title": "The Silk Route and the Roman trade", "chapterNo": 9}, {"no": "9.4", "title": "Kalinga and Kharavela", "chapterNo": 9}, {"no": "10.1", "title": "Literature and kingdoms", "chapterNo": 10}, {"no": "10.2", "title": "Society and economy", "chapterNo": 10}, {"no": "10.3", "title": "Ports and overseas trade", "chapterNo": 10}, {"no": "11.1", "title": "The Gupta kings", "chapterNo": 11}, {"no": "11.2", "title": "Administration, economy, society and religion", "chapterNo": 11}, {"no": "11.3", "title": "The whole chapter", "chapterNo": 11}, {"no": "12.1", "title": "Rise and administration", "chapterNo": 12}, {"no": "12.2", "title": "Religion and Hiuen Tsang", "chapterNo": 12}, {"no": "12.3", "title": "After Harsha", "chapterNo": 12}, {"no": "13.1", "title": "Pallavas, Chalukyas and Rashtrakutas", "chapterNo": 13}, {"no": "13.2", "title": "Cholas and their administration", "chapterNo": 13}, {"no": "13.3", "title": "The whole chapter", "chapterNo": 13}, {"no": "14.1", "title": "Vedic texts, Vedangas and Smritis", "chapterNo": 14}, {"no": "14.2", "title": "Epics, Puranas and Sangam", "chapterNo": 14}, {"no": "14.3", "title": "The whole chapter", "chapterNo": 14}, {"no": "15.1", "title": "Numbers and mathematicians", "chapterNo": 15}, {"no": "15.2", "title": "Astronomy and medicine", "chapterNo": 15}, {"no": "15.3", "title": "Metallurgy", "chapterNo": 15}, {"no": "16.1", "title": "Stupas and caves", "chapterNo": 16}, {"no": "16.2", "title": "Temples and sculpture", "chapterNo": 16}, {"no": "16.3", "title": "The whole chapter", "chapterNo": 16}, {"no": "17.1", "title": "Megasthenes and Fa-hien", "chapterNo": 17}, {"no": "17.2", "title": "Hiuen Tsang and I-tsing", "chapterNo": 17}, {"no": "17.3", "title": "Using travellers’ accounts as sources", "chapterNo": 17}, {"no": "18.1", "title": "Land, irrigation and guilds", "chapterNo": 18}, {"no": "18.2", "title": "Coins and inland trade", "chapterNo": 18}, {"no": "18.3", "title": "Overseas trade", "chapterNo": 18}, {"no": "19.1", "title": "Varna, ashrama and marriage", "chapterNo": 19}, {"no": "19.2", "title": "Women and education", "chapterNo": 19}, {"no": "19.3", "title": "Slavery (dasa)", "chapterNo": 19}],
  pendingTopics: [] as Array<{ no: string; title: string; chapterNo: number }>,
};

export function getAncientHistoryChapter(topicNo: string): FullChapterData | null {
  return ANCIENT_HISTORY_CHAPTERS[topicNo] || null;
}
