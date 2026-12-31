type FlowScreen = { kind: "card"; section: string } | { kind: "task"; section: string; question: { slug: string }; spares: { slug: string }[] };

export const flowScreens = (kinds: string, section: string, spares: string[] = []): FlowScreen[] =>
  [...kinds].map((k, i) => (k === "c" ? { kind: "card", section } : { kind: "task", section, question: { slug: `${section}${i}` }, spares: spares.map((slug) => ({ slug })) }));
