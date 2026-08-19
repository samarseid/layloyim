import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Reveal } from "./Reveal";

export type Shot = { url: string; caption: string };

export function Gallery({ shots }: { shots: Shot[] }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const active = open === null ? null : shots[open];

  return (
    <>
      <div className="columns-2 gap-3 sm:gap-4 lg:columns-3">
        {shots.map((shot, i) => (
          <Reveal key={shot.url} delay={i * 70} className="mb-3 sm:mb-4">
            <button
              onClick={() => setOpen(i)}
              className="group block w-full overflow-hidden rounded-2xl border border-gold/20 text-left"
            >
              <img
                src={shot.url}
                alt={shot.caption}
                loading="lazy"
                className="w-full transition-transform duration-[400ms] group-hover:scale-[1.03]"
              />
              <span className="block bg-ink/70 px-3 py-2 text-xs text-mist">
                {shot.caption}
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-night/95 p-4 backdrop-blur"
          onClick={() => setOpen(null)}
        >
          <button
            aria-label="Yopish"
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-gold"
            onClick={() => setOpen(null)}
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={active.url}
            alt={active.caption}
            className="max-h-[80vh] max-w-full rounded-2xl border border-gold/30 object-contain"
          />
          <p className="mt-4 text-center text-sm text-mist">{active.caption}</p>
        </div>
      )}
    </>
  );
}
