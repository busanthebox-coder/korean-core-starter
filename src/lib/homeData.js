// The part of the core data the Learn home needs to draw itself: about 30 KB
// gzipped instead of 1.2 MB. vite.config.js puts it inside index.html.
const pick = (item, keys) => Object.fromEntries(keys.filter((key) => key in item).map((key) => [key, item[key]]));

const CHAPTER_KEYS = [
  'id', 'number', 'title', 'goal', 'level', 'curriculumOrder', 'curriculumTrack',
  'coreVocabularyIds', 'linkedEntryIds', 'patternIds',
];
const READER_KEYS = ['id', 'level', 'title', 'titleEn', 'genre', 'body'];

export function homeDataFrom(core) {
  return {
    chapters: core.course.chapters.map((chapter) => pick(chapter, CHAPTER_KEYS)),
    readers: core.readers.map((reader) => pick(reader, READER_KEYS)),
    vocabPacks: core.vocabPacks,
  };
}
