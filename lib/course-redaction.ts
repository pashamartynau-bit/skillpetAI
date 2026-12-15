import type { CourseRecord } from "@/lib/strapi-courses";

export function omitLockedLessonContent(
  course: CourseRecord,
  unlockedChapterIds: ReadonlySet<string>,
): CourseRecord {
  return {
    ...course,
    chapters: course.chapters.map((chapter) =>
      unlockedChapterIds.has(chapter.id) ? chapter : { ...chapter, contentBlocks: [] },
    ),
  };
}

export function omitAllLessonContent(course: CourseRecord): CourseRecord {
  return omitLockedLessonContent(course, new Set());
}
