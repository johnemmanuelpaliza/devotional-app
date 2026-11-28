// Union type: TypeScript rejects typos like "NVI" at compile time, before users ever see them.
// We only list versions we're licensed to serve. NIV/MBB get added after license check.
export type BibleVersion = "KJV" | "WEB" | "ADB";

export type Verse = {
  number: number;
  text: string;
};

export type Chapter = {
  version: BibleVersion;
  // USFM code ("JHN"), not "John": language-neutral, so English and Tagalog share one ID.
  book: string;
  chapter: number;
  verses: Verse[];
};