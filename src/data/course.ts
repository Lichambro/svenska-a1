import rawCourse from './course.json';
import type { CourseData, LessonDay, WordItem, SentenceItem } from '../types/course';

export const YOUTUBE_PLAYLIST_URL =
  'https://www.youtube.com/playlist?list=PLSxaRTzbXYQ5bWaa66VovMELL4S4f-TSh';

export const FACEBOOK_GROUP_URL =
  'https://www.facebook.com/groups/757665031005225';

export const courseData = rawCourse as unknown as CourseData;

export const allWords: WordItem[] = courseData.days.flatMap((d) => d.words);
export const allSentences: SentenceItem[] = courseData.days.flatMap((d) => d.sentences);

export function getDayByNumber(day: number): LessonDay | undefined {
  return courseData.days.find((d) => d.day === day);
}
