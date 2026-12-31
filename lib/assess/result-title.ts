type Result = { ideasToPractise: number; nextLessonNeedsThem: boolean; isPathwayFinished: boolean };

export function resultTitle({ ideasToPractise, nextLessonNeedsThem, isPathwayFinished }: Result): string {
  if (nextLessonNeedsThem) return "Practise a little first";
  const finished = isPathwayFinished ? "Pathway" : "Lesson";
  if (ideasToPractise === 0) return `${finished} complete`;
  return `${finished} done, ${ideasToPractise} ${ideasToPractise === 1 ? "idea" : "ideas"} to practise`;
}
