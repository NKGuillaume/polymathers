const MONO = "font-[ui-monospace,Consolas,monospace]";

export function CodeLine({ text }: { text: string }) {
  const start = text.length - text.trimStart().length;
  const comment = text.indexOf("#");
  const code = comment < 0 ? text.trimStart() : text.slice(start, comment);
  return (
    <span className={`code-line ${MONO} text-label`} style={{ "--in": start } as React.CSSProperties}>
      {code}
      {comment >= 0 && <span className="text-text-2">{text.slice(comment)}</span>}
    </span>
  );
}
