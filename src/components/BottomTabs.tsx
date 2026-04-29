import { Home, PiggyBank, Target, Settings as SettingsIcon } from "lucide-react";

export type TabKey = "home" | "budget" | "goals" | "settings";

export function BottomTabs({
  active,
  onChange,
  hideBudget,
}: {
  active: TabKey;
  onChange: (t: TabKey) => void;
  hideBudget?: boolean;
}) {
  const tabs: { k: TabKey; label: string; Icon: any }[] = [
    { k: "home", label: "Home", Icon: Home },
    ...(!hideBudget ? [{ k: "budget" as TabKey, label: "Budget", Icon: PiggyBank }] : []),
    { k: "goals", label: "Goals", Icon: Target },
    { k: "settings", label: "Settings", Icon: SettingsIcon },
  ];
  return (
    <nav className="sticky bottom-0 z-30 bg-background/95 backdrop-blur border-t border-border px-2 py-2 grid grid-flow-col auto-cols-fr gap-1">
      {tabs.map(({ k, label, Icon }) => {
        const on = active === k;
        return (
          <button
            key={k}
            onClick={() => onChange(k)}
            className={`flex flex-col items-center gap-1 py-2 rounded-xl min-h-[56px] transition ${
              on ? "text-primary bg-primary/10" : "text-muted-foreground"
            }`}
          >
            <Icon className="h-5 w-5 simple-icon" />
            <span className="text-xs font-semibold simple-tab-label">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
