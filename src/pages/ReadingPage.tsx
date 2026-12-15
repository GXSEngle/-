import { ChapterReadingPage } from './ChapterReadingPage';

/** Backwards-compatible wrapper: chapter 1 stays at "/" (and "/chapter/1"). */
export function ReadingPage() {
  return <ChapterReadingPage chapterId={1} />;
}
