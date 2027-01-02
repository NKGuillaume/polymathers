const unitPathways = new Set(["data-structures-and-algorithms", "system-design", "thinking-clearly"]);
export const activityName = (pathway: string) => unitPathways.has(pathway) ? "activity" : "lesson";
export const pathwayCount = (total: number, pathway: string) => {
  if (total === 1) return `1 ${activityName(pathway)}`;
  return `${total} ${unitPathways.has(pathway) ? "activities" : "lessons"}`;
};
export const lessonCount = (total: number) => `${total} ${total === 1 ? "lesson" : "lessons"}`;
