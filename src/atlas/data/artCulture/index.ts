// Registry and Progress Record for Indian Art and Culture (16 Chapters, 51 Topics, 63 Diagrams)
import { FullChapterData } from '../earthMotionsChapter';
import { AC_TOPIC_1_1, AC_TOPIC_1_2, AC_TOPIC_1_3 } from './ch01';
import { AC_TOPIC_2_1, AC_TOPIC_2_2, AC_TOPIC_2_3 } from './ch02';
import { AC_TOPIC_3_1, AC_TOPIC_3_2, AC_TOPIC_3_3 } from './ch03';
import { AC_TOPIC_4_1, AC_TOPIC_4_2, AC_TOPIC_4_3 } from './ch04';
import { AC_TOPIC_5_1, AC_TOPIC_5_2, AC_TOPIC_5_3, AC_TOPIC_5_4 } from './ch05';
import { AC_TOPIC_6_1, AC_TOPIC_6_2, AC_TOPIC_6_3 } from './ch06';
import { AC_TOPIC_7_1, AC_TOPIC_7_2, AC_TOPIC_7_3 } from './ch07';
import { AC_TOPIC_8_1, AC_TOPIC_8_2, AC_TOPIC_8_3 } from './ch08';
import { AC_TOPIC_9_1, AC_TOPIC_9_2, AC_TOPIC_9_3 } from './ch09';
import { AC_TOPIC_10_1, AC_TOPIC_10_2, AC_TOPIC_10_3, AC_TOPIC_10_4 } from './ch10';
import { AC_TOPIC_11_1, AC_TOPIC_11_2, AC_TOPIC_11_3 } from './ch11';
import { AC_TOPIC_12_1, AC_TOPIC_12_2, AC_TOPIC_12_3 } from './ch12';
import { AC_TOPIC_13_1, AC_TOPIC_13_2, AC_TOPIC_13_3 } from './ch13';
import { AC_TOPIC_14_1, AC_TOPIC_14_2, AC_TOPIC_14_3 } from './ch14';
import { AC_TOPIC_15_1, AC_TOPIC_15_2, AC_TOPIC_15_3, AC_TOPIC_15_4 } from './ch15';
import { AC_TOPIC_16_1, AC_TOPIC_16_2, AC_TOPIC_16_3 } from './ch16';

export const ART_CULTURE_CHAPTERS: Record<string, FullChapterData> = {
  '1.1': AC_TOPIC_1_1,
  '1.2': AC_TOPIC_1_2,
  '1.3': AC_TOPIC_1_3,
  '2.1': AC_TOPIC_2_1,
  '2.2': AC_TOPIC_2_2,
  '2.3': AC_TOPIC_2_3,
  '3.1': AC_TOPIC_3_1,
  '3.2': AC_TOPIC_3_2,
  '3.3': AC_TOPIC_3_3,
  '4.1': AC_TOPIC_4_1,
  '4.2': AC_TOPIC_4_2,
  '4.3': AC_TOPIC_4_3,
  '5.1': AC_TOPIC_5_1,
  '5.2': AC_TOPIC_5_2,
  '5.3': AC_TOPIC_5_3,
  '5.4': AC_TOPIC_5_4,
  '6.1': AC_TOPIC_6_1,
  '6.2': AC_TOPIC_6_2,
  '6.3': AC_TOPIC_6_3,
  '7.1': AC_TOPIC_7_1,
  '7.2': AC_TOPIC_7_2,
  '7.3': AC_TOPIC_7_3,
  '8.1': AC_TOPIC_8_1,
  '8.2': AC_TOPIC_8_2,
  '8.3': AC_TOPIC_8_3,
  '9.1': AC_TOPIC_9_1,
  '9.2': AC_TOPIC_9_2,
  '9.3': AC_TOPIC_9_3,
  '10.1': AC_TOPIC_10_1,
  '10.2': AC_TOPIC_10_2,
  '10.3': AC_TOPIC_10_3,
  '10.4': AC_TOPIC_10_4,
  '11.1': AC_TOPIC_11_1,
  '11.2': AC_TOPIC_11_2,
  '11.3': AC_TOPIC_11_3,
  '12.1': AC_TOPIC_12_1,
  '12.2': AC_TOPIC_12_2,
  '12.3': AC_TOPIC_12_3,
  '13.1': AC_TOPIC_13_1,
  '13.2': AC_TOPIC_13_2,
  '13.3': AC_TOPIC_13_3,
  '14.1': AC_TOPIC_14_1,
  '14.2': AC_TOPIC_14_2,
  '14.3': AC_TOPIC_14_3,
  '15.1': AC_TOPIC_15_1,
  '15.2': AC_TOPIC_15_2,
  '15.3': AC_TOPIC_15_3,
  '15.4': AC_TOPIC_15_4,
  '16.1': AC_TOPIC_16_1,
  '16.2': AC_TOPIC_16_2,
  '16.3': AC_TOPIC_16_3,
};

export const ART_CULTURE_RECORD = {
  totalTopics: 51,
  completedCount: 51,
  pendingCount: 0,
  doneTopics: [{"no": "1.1", "title": "Early architecture and temple styles", "chapterNo": 1}, {"no": "1.2", "title": "Regional temples and Indo-Islamic", "chapterNo": 1}, {"no": "1.3", "title": "Mughal to modern", "chapterNo": 1}, {"no": "2.1", "title": "Harappan to Kushan sculpture", "chapterNo": 2}, {"no": "2.2", "title": "Amaravati, Gupta, Elephanta and Chola", "chapterNo": 2}, {"no": "2.3", "title": "Medieval temple sculpture", "chapterNo": 2}, {"no": "3.1", "title": "Rock art and murals", "chapterNo": 3}, {"no": "3.2", "title": "Miniature traditions", "chapterNo": 3}, {"no": "3.3", "title": "Modern and folk painting", "chapterNo": 3}, {"no": "4.1", "title": "Evolution, vocal forms and gharanas", "chapterNo": 4}, {"no": "4.2", "title": "Carnatic music and instruments", "chapterNo": 4}, {"no": "4.3", "title": "Folk music", "chapterNo": 4}, {"no": "5.1", "title": "Southern classical dances", "chapterNo": 5}, {"no": "5.2", "title": "Kathak, Odissi, Manipuri, Sattriya", "chapterNo": 5}, {"no": "5.3", "title": "Folk dances and state pairs", "chapterNo": 5}, {"no": "5.4", "title": "Martial arts of India", "chapterNo": 5}, {"no": "6.1", "title": "Sanskrit and traditional theatre", "chapterNo": 6}, {"no": "6.2", "title": "Folk theatre and puppetry", "chapterNo": 6}, {"no": "6.3", "title": "Modern Indian theatre", "chapterNo": 6}, {"no": "7.1", "title": "Vedic, Buddhist, Jain and Sangam texts", "chapterNo": 7}, {"no": "7.2", "title": "Sanskrit, Persian and regional literature", "chapterNo": 7}, {"no": "7.3", "title": "Bhakti, Sufi and modern literature", "chapterNo": 7}, {"no": "8.1", "title": "Six schools and Buddhism", "chapterNo": 8}, {"no": "8.2", "title": "Jainism and Sikhism", "chapterNo": 8}, {"no": "8.3", "title": "Bhakti and Sufi", "chapterNo": 8}, {"no": "9.1", "title": "Cultural sites", "chapterNo": 9}, {"no": "9.2", "title": "Natural and mixed sites", "chapterNo": 9}, {"no": "9.3", "title": "Intangible cultural heritage", "chapterNo": 9}, {"no": "10.1", "title": "National, religious and harvest festivals", "chapterNo": 10}, {"no": "10.2", "title": "Tribal and regional festivals", "chapterNo": 10}, {"no": "10.3", "title": "Festivals in UPSC answers", "chapterNo": 10}, {"no": "10.4", "title": "Indian calendars and eras", "chapterNo": 10}, {"no": "11.1", "title": "Kumbh, Pushkar and Sonepur", "chapterNo": 11}, {"no": "11.2", "title": "Hornbill and other fairs", "chapterNo": 11}, {"no": "11.3", "title": "Tribal and western fairs", "chapterNo": 11}, {"no": "12.1", "title": "Classical and scheduled languages", "chapterNo": 12}, {"no": "12.2", "title": "Language families", "chapterNo": 12}, {"no": "12.3", "title": "Scripts of India", "chapterNo": 12}, {"no": "13.1", "title": "Weaves, pottery and metal", "chapterNo": 13}, {"no": "13.2", "title": "Stone, wood and metal", "chapterNo": 13}, {"no": "13.3", "title": "Revision", "chapterNo": 13}, {"no": "14.1", "title": "GI law, farm and craft GIs", "chapterNo": 14}, {"no": "14.2", "title": "Textile GIs", "chapterNo": 14}, {"no": "14.3", "title": "Food GIs", "chapterNo": 14}, {"no": "15.1", "title": "ASI, museums, archives, IGNCA", "chapterNo": 15}, {"no": "15.2", "title": "The three national akademis", "chapterNo": 15}, {"no": "15.3", "title": "Safeguarding heritage", "chapterNo": 15}, {"no": "15.4", "title": "Indian cinema: history and institutions", "chapterNo": 15}, {"no": "16.1", "title": "Painters, musicians, dancers", "chapterNo": 16}, {"no": "16.2", "title": "Sculptors, architects, writers", "chapterNo": 16}, {"no": "16.3", "title": "Reformers", "chapterNo": 16}],
  pendingTopics: [] as Array<{ no: string; title: string; chapterNo: number }>,
};

export function getArtCultureChapter(topicNo: string): FullChapterData | null {
  return ART_CULTURE_CHAPTERS[topicNo] || null;
}
