import type { BibleVersion, Chapter } from "./types";

// Contract every Bible source must follow (API.Bible, a local JSON file, a mock in tests).
// The UI depends on this interface, never on a specific vendor.
export interface BibleProvider {
  // Promise because it's network I/O. Throws if the chapter doesn't exist.
  getChapter(version: BibleVersion, book: string, chapter: number): Promise<Chapter>;
}