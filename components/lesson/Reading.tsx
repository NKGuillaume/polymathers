import { ChatCircleTextIcon } from "@phosphor-icons/react/dist/ssr/ChatCircleText";
import type { Level, Section } from "@/lib/content/schema";
import { Figure } from "./Figure";
import { LevelSwitch } from "./LevelSwitch";
import { Prose } from "./Prose";

/** `levels` maps a concept slug to the explanation that fits the learner now. */
export function Reading({ sections, levels = {} }: { sections: Section[]; levels?: Record<string, Level> }) {
  return sections.map((s) => (
    <section key={s.key} id={`s-${s.key}`} data-section={s.key} aria-labelledby={`h-${s.key}`} className="mt-12 scroll-mt-20 first:mt-0 md:scroll-mt-4">
      <div className="mb-4 flex items-start justify-between gap-4 border-t-2 border-text pt-3">
        <h2 id={`h-${s.key}`} tabIndex={-1} className="text-heading">
          <span className="mb-1 block text-small font-semibold tracking-normal text-text-2">{s.locator}</span>
          {s.title}
        </h2>
        <button
          type="button"
          data-ask={s.key}
          className="relative inline-flex min-h-9 shrink-0 items-center gap-2 rounded-ui border-[1.5px] border-line px-3 text-label font-semibold text-text-2 before:absolute before:-inset-1.5 hover:border-field hover:text-text"
        >
          <ChatCircleTextIcon size={16} aria-hidden="true" />
          Ask<span className="sr-only"> about {s.title}</span>
        </button>
      </div>
      {s.levels ? (
        <LevelSwitch
          start={levels[s.concept ?? ""] ?? "intermediate"}
          title={s.title}
          versions={{
            beginner: <Prose markdown={s.levels.beginner ?? s.markdown} />,
            intermediate: <Prose markdown={s.markdown} />,
            advanced: <Prose markdown={s.levels.advanced ?? s.markdown} />,
          }}
        />
      ) : (
        <Prose markdown={s.markdown} />
      )}
      {s.figures?.map((f, i) => (
        <div key={i} className="mt-6">
          <Figure figure={f} />
        </div>
      ))}
    </section>
  ));
}
