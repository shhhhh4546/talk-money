import { useEffect, useRef, useState } from "react";

export function PasscodeModal({
  title,
  subtitle,
  mode,
  expected,
  onSuccess,
  onCancel,
}: {
  title: string;
  subtitle?: string;
  mode: "set" | "verify";
  expected?: string;
  onSuccess: (code: string) => void;
  onCancel: () => void;
}) {
  const [code, setCode] = useState("");
  const [confirm, setConfirm] = useState("");
  const [stage, setStage] = useState<"first" | "confirm">("first");
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [stage]);

  const active = stage === "first" ? code : confirm;

  const press = (n: string) => {
    setError(null);
    if (active.length >= 4) return;
    const next = active + n;
    if (stage === "first") setCode(next);
    else setConfirm(next);
    if (next.length === 4) tryComplete(next);
  };

  const back = () => {
    setError(null);
    if (stage === "first") setCode((c) => c.slice(0, -1));
    else setConfirm((c) => c.slice(0, -1));
  };

  const tryComplete = (val: string) => {
    if (mode === "verify") {
      if (val === expected) onSuccess(val);
      else {
        setError("Wrong passcode. Try again.");
        setTimeout(() => setCode(""), 400);
      }
      return;
    }
    // set mode
    if (stage === "first") {
      setTimeout(() => setStage("confirm"), 150);
    } else {
      if (val === code) onSuccess(val);
      else {
        setError("Codes don't match. Start over.");
        setTimeout(() => {
          setCode("");
          setConfirm("");
          setStage("first");
        }, 600);
      }
    }
  };

  const heading =
    mode === "set"
      ? stage === "first"
        ? "Choose a 4-digit passcode"
        : "Re-enter to confirm"
      : title;

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur grid place-items-center px-6">
      <div className="w-full max-w-sm text-center space-y-6">
        <div>
          <h2 className="text-2xl font-extrabold">{heading}</h2>
          {subtitle && stage === "first" && (
            <p className="text-sm text-muted-foreground mt-2">{subtitle}</p>
          )}
        </div>

        <div className="flex justify-center gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-5 w-5 rounded-full border-2 ${
                active.length > i
                  ? "bg-primary border-primary"
                  : "border-muted-foreground"
              }`}
            />
          ))}
        </div>

        {error && (
          <p className="text-sm font-semibold text-destructive">{error}</p>
        )}

        <div className="grid grid-cols-3 gap-3">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((n) => (
            <button
              key={n}
              onClick={() => press(n)}
              className="h-16 rounded-2xl bg-card border-2 border-border text-3xl font-bold active:scale-95"
            >
              {n}
            </button>
          ))}
          <button
            onClick={onCancel}
            className="h-16 rounded-2xl text-sm font-semibold text-muted-foreground"
          >
            Cancel
          </button>
          <button
            onClick={() => press("0")}
            className="h-16 rounded-2xl bg-card border-2 border-border text-3xl font-bold active:scale-95"
          >
            0
          </button>
          <button
            onClick={back}
            className="h-16 rounded-2xl text-sm font-semibold text-muted-foreground"
          >
            ⌫
          </button>
        </div>

        <input ref={inputRef} className="sr-only" />
      </div>
    </div>
  );
}
