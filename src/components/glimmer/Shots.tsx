import { useEffect, useState } from "react";

const BASE = "/glimmer-ui";

type Shot = {
  file: string;
  title: string;
  score?: number | string;
  note?: string;
};

const CSS = `
.gl-shots{margin:1.25rem 0 1.75rem;display:grid;gap:14px 12px;grid-template-columns:repeat(var(--cols),minmax(0,1fr))}
.gl-shots figure{margin:0;display:flex;flex-direction:column;gap:6px;min-width:0}
.gl-shots .thumb{display:block;padding:0;border:1px solid var(--border-color);border-radius:8px;overflow:hidden;cursor:zoom-in;background:var(--surface-2)}
.gl-shots .thumb:focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}
.gl-shots .thumb img{display:block;margin:0;border:0;border-radius:0;width:100%;height:auto;max-width:none}
.gl-shots.screens .thumb img{aspect-ratio:16/10;object-fit:cover;object-position:top}
.gl-shots:not(.screens) .thumb img{aspect-ratio:16/9;object-fit:cover;object-position:left top}
.gl-shots figcaption{display:flex;gap:8px;align-items:baseline;justify-content:space-between;font-size:.8rem;line-height:1.35;color:var(--text-color)}
.gl-shots figcaption b{font-weight:600;color:var(--heading-color)}
.gl-shots figcaption .s{flex:none;font-variant-numeric:tabular-nums;font-weight:600;color:var(--heading-color)}
.gl-shots figcaption .n{display:block;color:var(--muted-color)}
@media (max-width:640px){.gl-shots{grid-template-columns:repeat(var(--cols-sm),minmax(0,1fr))}}
.gl-lb{position:fixed;inset:0;border:0;font:inherit;width:100%;z-index:1000;background:rgba(0,0,0,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;cursor:zoom-out}
.gl-lb img{max-width:100%;max-height:calc(100vh - 80px);border-radius:6px;margin:0}
.gl-lb p{color:#eee;font-size:.85rem;margin:0}
`;

export default function Shots({
  items,
  cols = 2,
  crops = false,
}: {
  items: Shot[];
  cols?: number;
  crops?: boolean;
}) {
  const [open, setOpen] = useState<Shot | null>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <style>{CSS}</style>
      <div
        className={`gl-shots${crops ? "" : " screens"}`}
        style={
          {
            "--cols": cols,
            "--cols-sm": crops ? cols : 1,
          } as React.CSSProperties
        }
      >
        {items.map((s) => (
          <figure key={s.file}>
            <button
              type="button"
              className="thumb"
              onClick={() => setOpen(s)}
              aria-label={`Enlarge: ${s.title}`}
            >
              <img src={`${BASE}/${s.file}`} alt={s.title} loading="lazy" />
            </button>
            <figcaption>
              <span>
                <b>{s.title}</b>
                {s.note && <span className="n">{s.note}</span>}
              </span>
              {s.score !== undefined && <span className="s">{s.score}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
      {open && (
        <button type="button" className="gl-lb" onClick={() => setOpen(null)}>
          <img src={`${BASE}/${open.file}`} alt={open.title} />
          <p>
            {open.title}
            {open.score !== undefined ? ` · ${open.score}/10` : ""} · click or
            press Escape to close
          </p>
        </button>
      )}
    </>
  );
}
