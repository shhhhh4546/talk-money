import { Moon, Sun } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function TopBar({ title }: { title?: string }) {
  const { dark, toggleDark, dyslexic, toggleDyslexic } = useApp();
  return (
    <div className="sticky top-0 z-30 flex items-center justify-between px-5 py-3 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="flex items-center gap-2">
        <span className="text-2xl">🌱</span>
        <span className="font-extrabold tracking-tight text-foreground">
          {title ?? "MoneyTalk"}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <button
          aria-label="Toggle dyslexia-friendly font"
          onClick={toggleDyslexic}
          className={`h-11 w-11 rounded-full grid place-items-center border border-border transition-colors ${
            dyslexic ? "bg-primary text-primary-foreground" : "bg-card text-foreground"
          }`}
        >
          <span className="font-extrabold">Aa</span>
        </button>
        <button
          aria-label="Toggle dark mode"
          onClick={toggleDark}
          className="h-11 w-11 rounded-full grid place-items-center border border-border bg-card text-foreground"
        >
          {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
      </div>
    </div>
  );
}
