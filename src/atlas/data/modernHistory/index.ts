// Registry and Progress Record for Modern Indian History (19 Chapters, 66 Topics)
import { FullChapterData } from '../earthMotionsChapter';
import { MODERN_TOPIC_1_1, MODERN_TOPIC_1_2, MODERN_TOPIC_1_3 } from './ch01';
import { MODERN_TOPIC_2_1, MODERN_TOPIC_2_2, MODERN_TOPIC_2_3 } from './ch02';
import { MODERN_TOPIC_3_1, MODERN_TOPIC_3_2, MODERN_TOPIC_3_3, MODERN_TOPIC_3_4 } from './ch03';
import { MODERN_TOPIC_4_1, MODERN_TOPIC_4_2, MODERN_TOPIC_4_3, MODERN_TOPIC_4_4 } from './ch04';
import { MODERN_TOPIC_5_1, MODERN_TOPIC_5_2, MODERN_TOPIC_5_3 } from './ch05';
import { MODERN_TOPIC_6_1, MODERN_TOPIC_6_2, MODERN_TOPIC_6_3 } from './ch06';
import { MODERN_TOPIC_7_1, MODERN_TOPIC_7_2, MODERN_TOPIC_7_3, MODERN_TOPIC_7_4 } from './ch07';
import { MODERN_TOPIC_8_1, MODERN_TOPIC_8_2, MODERN_TOPIC_8_3 } from './ch08';
import { MODERN_TOPIC_9_1, MODERN_TOPIC_9_2, MODERN_TOPIC_9_3 } from './ch09';
import { MODERN_TOPIC_10_1, MODERN_TOPIC_10_2, MODERN_TOPIC_10_3 } from './ch10';
import { MODERN_TOPIC_11_1, MODERN_TOPIC_11_2, MODERN_TOPIC_11_3 } from './ch11';
import { MODERN_TOPIC_12_1, MODERN_TOPIC_12_2, MODERN_TOPIC_12_3 } from './ch12';
import { MODERN_TOPIC_13_1, MODERN_TOPIC_13_2, MODERN_TOPIC_13_3, MODERN_TOPIC_13_4, MODERN_TOPIC_13_5, MODERN_TOPIC_13_6 } from './ch13';
import { MODERN_TOPIC_14_1, MODERN_TOPIC_14_2, MODERN_TOPIC_14_3 } from './ch14';
import { MODERN_TOPIC_15_1, MODERN_TOPIC_15_2, MODERN_TOPIC_15_3, MODERN_TOPIC_15_4 } from './ch15';
import { MODERN_TOPIC_16_1, MODERN_TOPIC_16_2, MODERN_TOPIC_16_3 } from './ch16';
import { MODERN_TOPIC_17_1, MODERN_TOPIC_17_2, MODERN_TOPIC_17_3, MODERN_TOPIC_17_4, MODERN_TOPIC_17_5 } from './ch17';
import { MODERN_TOPIC_18_1, MODERN_TOPIC_18_2, MODERN_TOPIC_18_3, MODERN_TOPIC_18_4 } from './ch18';
import { MODERN_TOPIC_19_1, MODERN_TOPIC_19_2 } from './ch19';

export const MODERN_HISTORY_CHAPTERS: Record<string, FullChapterData> = {
  '1.1': MODERN_TOPIC_1_1,
  '1.2': MODERN_TOPIC_1_2,
  '1.3': MODERN_TOPIC_1_3,
  '2.1': MODERN_TOPIC_2_1,
  '2.2': MODERN_TOPIC_2_2,
  '2.3': MODERN_TOPIC_2_3,
  '3.1': MODERN_TOPIC_3_1,
  '3.2': MODERN_TOPIC_3_2,
  '3.3': MODERN_TOPIC_3_3,
  '3.4': MODERN_TOPIC_3_4,
  '4.1': MODERN_TOPIC_4_1,
  '4.2': MODERN_TOPIC_4_2,
  '4.3': MODERN_TOPIC_4_3,
  '4.4': MODERN_TOPIC_4_4,
  '5.1': MODERN_TOPIC_5_1,
  '5.2': MODERN_TOPIC_5_2,
  '5.3': MODERN_TOPIC_5_3,
  '6.1': MODERN_TOPIC_6_1,
  '6.2': MODERN_TOPIC_6_2,
  '6.3': MODERN_TOPIC_6_3,
  '7.1': MODERN_TOPIC_7_1,
  '7.2': MODERN_TOPIC_7_2,
  '7.3': MODERN_TOPIC_7_3,
  '7.4': MODERN_TOPIC_7_4,
  '8.1': MODERN_TOPIC_8_1,
  '8.2': MODERN_TOPIC_8_2,
  '8.3': MODERN_TOPIC_8_3,
  '9.1': MODERN_TOPIC_9_1,
  '9.2': MODERN_TOPIC_9_2,
  '9.3': MODERN_TOPIC_9_3,
  '10.1': MODERN_TOPIC_10_1,
  '10.2': MODERN_TOPIC_10_2,
  '10.3': MODERN_TOPIC_10_3,
  '11.1': MODERN_TOPIC_11_1,
  '11.2': MODERN_TOPIC_11_2,
  '11.3': MODERN_TOPIC_11_3,
  '12.1': MODERN_TOPIC_12_1,
  '12.2': MODERN_TOPIC_12_2,
  '12.3': MODERN_TOPIC_12_3,
  '13.1': MODERN_TOPIC_13_1,
  '13.2': MODERN_TOPIC_13_2,
  '13.3': MODERN_TOPIC_13_3,
  '13.4': MODERN_TOPIC_13_4,
  '13.5': MODERN_TOPIC_13_5,
  '13.6': MODERN_TOPIC_13_6,
  '14.1': MODERN_TOPIC_14_1,
  '14.2': MODERN_TOPIC_14_2,
  '14.3': MODERN_TOPIC_14_3,
  '15.1': MODERN_TOPIC_15_1,
  '15.2': MODERN_TOPIC_15_2,
  '15.3': MODERN_TOPIC_15_3,
  '15.4': MODERN_TOPIC_15_4,
  '16.1': MODERN_TOPIC_16_1,
  '16.2': MODERN_TOPIC_16_2,
  '16.3': MODERN_TOPIC_16_3,
  '17.1': MODERN_TOPIC_17_1,
  '17.2': MODERN_TOPIC_17_2,
  '17.3': MODERN_TOPIC_17_3,
  '17.4': MODERN_TOPIC_17_4,
  '17.5': MODERN_TOPIC_17_5,
  '18.1': MODERN_TOPIC_18_1,
  '18.2': MODERN_TOPIC_18_2,
  '18.3': MODERN_TOPIC_18_3,
  '18.4': MODERN_TOPIC_18_4,
  '19.1': MODERN_TOPIC_19_1,
  '19.2': MODERN_TOPIC_19_2,
};

export const MODERN_HISTORY_RECORD = {
  totalTopics: 66,
  completedCount: 66,
  pendingCount: 0,
  doneTopics: [{"no": "1.1", "title": "The sea route and the Portuguese", "chapterNo": 1}, {"no": "1.2", "title": "Dutch, Danes and English", "chapterNo": 1}, {"no": "1.3", "title": "The whole chapter", "chapterNo": 1}, {"no": "2.1", "title": "Background and the First War", "chapterNo": 2}, {"no": "2.2", "title": "The Second and Third Wars", "chapterNo": 2}, {"no": "2.3", "title": "Results and lessons", "chapterNo": 2}, {"no": "3.1", "title": "Plassey, Buxar and dual government", "chapterNo": 3}, {"no": "3.2", "title": "Mysore, Marathas and subsidiary alliance", "chapterNo": 3}, {"no": "3.3", "title": "The whole chapter", "chapterNo": 3}, {"no": "3.4", "title": "Doctrine of Lapse and the Anglo-Sikh wars", "chapterNo": 3}, {"no": "4.1", "title": "Company acts and Crown rule", "chapterNo": 4}, {"no": "4.2", "title": "The Councils Acts, 1909 and 1919", "chapterNo": 4}, {"no": "4.3", "title": "1935 to 1947", "chapterNo": 4}, {"no": "4.4", "title": "Civil Services, Police and Judiciary under the British", "chapterNo": 4}, {"no": "5.1", "title": "Land systems and cash crops", "chapterNo": 5}, {"no": "5.2", "title": "Drain, industry and railways", "chapterNo": 5}, {"no": "5.3", "title": "Famines and the overall impact", "chapterNo": 5}, {"no": "6.1", "title": "Causes and early risings", "chapterNo": 6}, {"no": "6.2", "title": "Santhal and Munda risings", "chapterNo": 6}, {"no": "6.3", "title": "The whole chapter", "chapterNo": 6}, {"no": "7.1", "title": "Indigo, Pabna and Deccan", "chapterNo": 7}, {"no": "7.2", "title": "Champaran and Kheda", "chapterNo": 7}, {"no": "7.3", "title": "The whole chapter", "chapterNo": 7}, {"no": "7.4", "title": "Trade union and Left movement: AITUC, CPI, CSP and Kisan Sabha", "chapterNo": 7}, {"no": "8.1", "title": "Causes of the revolt", "chapterNo": 8}, {"no": "8.2", "title": "Centres, leaders and failure", "chapterNo": 8}, {"no": "8.3", "title": "The whole chapter", "chapterNo": 8}, {"no": "9.1", "title": "Brahmo Samaj, Young Bengal and western", "chapterNo": 9}, {"no": "9.2", "title": "Arya Samaj to Muslim reform", "chapterNo": 9}, {"no": "9.3", "title": "Caste, women and education", "chapterNo": 9}, {"no": "10.1", "title": "Factors, Lytton and the Ilbert Bill", "chapterNo": 10}, {"no": "10.2", "title": "Associations and the press", "chapterNo": 10}, {"no": "10.3", "title": "The whole chapter", "chapterNo": 10}, {"no": "11.1", "title": "Founding, Moderates and Extremists", "chapterNo": 11}, {"no": "11.2", "title": "Partition, Swadeshi and Surat", "chapterNo": 11}, {"no": "11.3", "title": "Home Rule, Lucknow and sessions", "chapterNo": 11}, {"no": "12.1", "title": "Early revolutionaries, abroad and Ghadar", "chapterNo": 12}, {"no": "12.2", "title": "HRA, HSRA and Bhagat Singh", "chapterNo": 12}, {"no": "12.3", "title": "Chittagong and assessment", "chapterNo": 12}, {"no": "13.1", "title": "Early satyagrahas to Non-Cooperation", "chapterNo": 13}, {"no": "13.2", "title": "Swarajists to the Poona Pact", "chapterNo": 13}, {"no": "13.3", "title": "Quit India to independence", "chapterNo": 13}, {"no": "13.4", "title": "Simon Commission, Nehru Report and Round Table Conferences", "chapterNo": 13}, {"no": "13.5", "title": "Subhas Chandra Bose and the Indian National Army", "chapterNo": 13}, {"no": "13.6", "title": "Rowlatt Act and Jallianwala Bagh massacre", "chapterNo": 13}, {"no": "14.1", "title": "Formation and composition", "chapterNo": 14}, {"no": "14.2", "title": "Objectives Resolution and committees", "chapterNo": 14}, {"no": "14.3", "title": "Adoption and enactment", "chapterNo": 14}, {"no": "15.1", "title": "Causes and the Mountbatten Plan", "chapterNo": 15}, {"no": "15.2", "title": "The Act, the Radcliffe Line and the violence", "chapterNo": 15}, {"no": "15.3", "title": "Refugees and rehabilitation", "chapterNo": 15}, {"no": "15.4", "title": "Cripps Mission, Wavell Plan and Cabinet Mission", "chapterNo": 15}, {"no": "16.1", "title": "The problem and the method", "chapterNo": 16}, {"no": "16.2", "title": "Junagadh, Hyderabad and Kashmir", "chapterNo": 16}, {"no": "16.3", "title": "Other states, enclaves and an assessment", "chapterNo": 16}, {"no": "17.1", "title": "Reorganisation and the North-East", "chapterNo": 17}, {"no": "17.2", "title": "Language and planning", "chapterNo": 17}, {"no": "17.3", "title": "Foreign policy: non-alignment to Tashkent", "chapterNo": 17}, {"no": "17.4", "title": "Post-1947 wars and the Simla Agreement 1972", "chapterNo": 17}, {"no": "17.5", "title": "The Emergency 1975–77", "chapterNo": 17}, {"no": "18.1", "title": "Reformers, Moderates and Extremists", "chapterNo": 18}, {"no": "18.2", "title": "Gandhi, Nehru, Patel, Bose, Bhagat Singh", "chapterNo": 18}, {"no": "18.3", "title": "Ambedkar and Maulana Azad", "chapterNo": 18}, {"no": "18.4", "title": "Governor-Generals and Viceroys of India and their policies", "chapterNo": 18}, {"no": "19.1", "title": "Previous Year Themes: Acts, Viceroys, reform and economy", "chapterNo": 19}, {"no": "19.2", "title": "Previous Year Themes: Movements and sessions", "chapterNo": 19}],
  pendingTopics: [] as Array<{ no: string; title: string; chapterNo: number }>,
};

export function getModernHistoryChapter(topicNo: string): FullChapterData | null {
  return MODERN_HISTORY_CHAPTERS[topicNo] || null;
}
