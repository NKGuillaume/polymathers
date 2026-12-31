export const signInPath = (returnTo: string) => `/sign-in?${new URLSearchParams({ next: returnTo })}`;
