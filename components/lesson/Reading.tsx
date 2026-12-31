import { shownLocator } from "@/lib/content/locator";
import type { Level, Section } from "@/lib/content/schema";
import { Figure } from "./Figure";
import { LevelSwitch } from "./LevelSwitch";
import { Prose, type Terms } from "./Prose";

export function Reading({ sections, levels = {}, terms }: { sections: Section[]; levels?: Record<string, Level>; terms?: Terms }) {
  return sections.map((s) => (
    <section key={s.key} id={`s-${s.key}`} data-section={s.key} aria-labelledby={`h-${s.key}`} className="mt-12 scroll-mt-20 first:mt-0 md:scroll-mt-4">
      <div className="mb-4 border-t-2 border-text pt-4">
        <h2 id={`h-${s.key}`} tabIndex={-1} className="text-heading">
          {shownLocator(s.locator) && <span className="mb-1 block text-small font-semibold tracking-normal text-text-2">{shownLocator(s.locator)}</span>}
          {s.title}
        </h2>
      </div>
      {s.levels ? (
        <LevelSwitch
          start={levels[s.concept ?? ""] ?? "intermediate"}
          title={s.title}
          versions={{
            beginner: <Prose terms={terms} markdown={s.levels.beginner ?? s.markdown} />,
            intermediate: <Prose terms={terms} markdown={s.markdown} />,
            advanced: <Prose terms={terms} markdown={s.levels.advanced ?? s.markdown} />,
          }}
        />
      ) : (
        <Prose terms={terms} markdown={s.markdown} />
      )}
      {s.figures?.map((f, i) => (
        <div key={i} className="mt-6 max-w-[420px]">
          <Figure figure={f} />
        </div>
      ))}
    </section>
  ));
}
