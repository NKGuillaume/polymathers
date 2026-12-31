const IDEA_NUMBER = /^Idea \d+$/;

export const shownLocator = (locator: string): string | null => (IDEA_NUMBER.test(locator) ? null : locator);
