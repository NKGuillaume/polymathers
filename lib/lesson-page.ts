export const ALL_PAGES_SEEN = "end";
export const PAGE_MAX_LENGTH = 200;
const BETWEEN = "/";

export const pageName = (idea: string, own: string) => `${idea}${BETWEEN}${own}`;
export const ideaOfPage = (page: string) => page.split(BETWEEN)[0];
