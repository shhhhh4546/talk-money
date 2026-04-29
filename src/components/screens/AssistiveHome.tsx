import { useApp } from "@/context/AppContext";
import { Wallet, Target, Calendar, Settings as SettingsIcon } from "lucide-react";
import { TabKey } from "@/components/BottomTabs";

export function AssistiveHome({
  onNavigate,
  onOpenBills,
}: {
  onNavigate: (t: TabKey) => void;
  onOpenBills: () => void;
}) {
  const { data } = useApp();

  const tiles = [
    {
      label: "Money",
      sub: "$9,385",
      Icon: Wallet,
      bg: "bg-primary text-primary-foreground",
      action: () => onNavigate("home"),
    },
    {
      label: "Bills",
      sub: "3 upcoming",
      Icon: Calendar,
      bg: "bg-warning text-warning-foreground",
      action: onOpenBills,
    },
    {
      label: "Goals",
      sub: "Keep going",
      Icon: Target,
      bg: "bg-success text-success-foreground",
      action: () => onNavigate("goals"),
    },
    {
      label: "Settings",
      sub: "Preferences",
      Icon: SettingsIcon,
      bg: "bg-card text-foreground border-2 border-border",
      action: () => onNavigate("settings"),
    },
  ];

  return (
    <div className="px-5 pb-6 space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold">
          Hi, {data.name || "friend"}
        </h1>
        <p className="text-base text-muted-foreground mt-1">
          Tap a button to begin.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {tiles.map(({ label, sub, Icon, bg, action }) => (
          <button
            key={label}
            onClick={action}
            className={`aspect-square rounded-3xl ${bg} flex flex-col items-center justify-center gap-3 active:scale-95 transition shadow-lg`}
          >
            <Icon className="h-12 w-12" />
            <div className="text-xl font-extrabold">{label}</div>
            <div className="text-sm font-semibold opacity-90">{sub}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
