// Small, safe formatter for admin-written text: "## heading", "- list item", `code`, **bold**.
// It builds React elements, so no HTML from the database is ever injected.
function inline(text: string) {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith("`") && part.length > 2 ? <code key={i} className="rounded bg-surface px-1.5 py-0.5 text-accent-soft">{part.slice(1, -1)}</code>
    : part.startsWith("**") && part.length > 4 ? <strong key={i} className="text-ink">{part.slice(2, -2)}</strong>
    : part);
}

export function Markdown({ text }: { text: string }) {
  return (
    <div className="space-y-4 text-muted leading-8">
      {text.split(/\n\s*\n/).map((block, i) => {
        if (block.startsWith("## ")) return <h2 key={i} className="pt-5 text-2xl font-bold text-ink">{block.slice(3)}</h2>;
        if (block.startsWith("- ")) return <ul key={i} className="list-disc space-y-1 pl-6 marker:text-accent">{block.split("\n").map((l, j) => <li key={j}>{inline(l.replace(/^- /, ""))}</li>)}</ul>;
        return <p key={i}>{inline(block)}</p>;
      })}
    </div>
  );
}
