import { useState } from "react";
import { StarField } from "./StarField";

const KEY = "14.08.2026";

export function PasswordGate({ onUnlock }: { onUnlock: () => void }) {
  const [value, setValue] = useState("");
  const [shake, setShake] = useState(false);
  const [tries, setTries] = useState(0);
  const [message, setMessage] = useState<string | null>(null);
  const [opening, setOpening] = useState(false);

  const submit = () => {
    const normalized = value.trim().replace(/[/\-\s]/g, ".");
    if (normalized === KEY) {
      setOpening(true);
      window.setTimeout(onUnlock, 1400);
      return;
    }
    const next = tries + 1;
    setTries(next);
    setShake(true);
    window.setTimeout(() => setShake(false), 500);
    setMessage(
      next >= 3 ? "O'sha Juma kuni esingdami?" : "Yo'q... yana bir o'yla 🙂",
    );
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-night px-5">
      <StarField />
      <div className="relative z-10 w-full max-w-sm text-center">
        <h1 className="font-display text-2xl leading-snug text-cream sm:text-3xl">
          Bu sahifaning kaliti bitta odamda bor.
        </h1>
        <p className="mt-3 text-sm text-mist">Kalit — biz bir-birimizni topgan kun</p>

        <div className={`mt-8 ${shake ? "animate-shake" : ""}`}>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") submit();
            }}
            inputMode="numeric"
            autoComplete="off"
            placeholder="DD.MM.YYYY"
            aria-label="Kalit sana"
            className="h-12 w-full rounded-full border border-gold/30 bg-ink/60 px-5 text-center font-body text-base tracking-wide text-cream outline-none placeholder:text-mist/60 focus:border-gold/70"
          />
          <button
            type="button"
            onClick={submit}
            className="glow-gold mt-4 h-12 w-full rounded-full bg-gold px-6 font-body text-base font-semibold text-night"
          >
            Ochish
          </button>
        </div>

        {message && <p className="mt-5 text-sm text-rose">{message}</p>}
      </div>

      {opening && (
        <div className="animate-flash pointer-events-none fixed inset-0 z-50 bg-cream" />
      )}
    </div>
  );
}
