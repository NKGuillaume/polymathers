type FlowScreen = { section: string; page: string } & ({ kind: "card" } | { kind: "task"; question: { slug: string }; spares: { slug: string }[] });

export const flowScreens = (kinds: string, section: string, spares: string[] = []): FlowScreen[] =>
  [...kinds].map((k, i) => {
    const place = { section, page: `${section}/${i}` };
    return k === "c" ? { kind: "card", ...place } : { kind: "task", ...place, question: { slug: `${section}${i}` }, spares: spares.map((slug) => ({ slug })) };
  });
