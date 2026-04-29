import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { Shell } from "@/components/Shell";
import { TopBar } from "@/components/TopBar";
import { BottomTabs, TabKey } from "@/components/BottomTabs";
import { HomeScreen } from "@/components/screens/HomeScreen";
import { BudgetScreen } from "@/components/screens/BudgetScreen";
import { GoalsScreen } from "@/components/screens/GoalsScreen";
import { SettingsScreen } from "@/components/screens/SettingsScreen";
import { AssistiveHome } from "@/components/screens/AssistiveHome";
import { BillCalendar } from "@/components/BillCalendar";
import { AddTransactionSheet } from "@/components/AddTransactionSheet";
import { ChevronLeft } from "lucide-react";

export function MainApp() {
  const { data } = useApp();
  const simple = data.simplerUI;
  const [tab, setTab] = useState<TabKey>("home");
  const [bills, setBills] = useState(false);
  const [add, setAdd] = useState(false);
  // In Simpler mode, "home" means the big-button grid; tile taps drill into a screen
  const [simpleScreen, setSimpleScreen] = useState<TabKey | null>(null);

  // ---------- Simpler UI: Assistive Access style ----------
  if (simple) {
    const goHome = () => setSimpleScreen(null);
    return (
      <Shell>
        <TopBar />
        <main className="flex-1 py-4 animate-fade-in-up" key={simpleScreen ?? "grid"}>
          {simpleScreen === null && (
            <AssistiveHome
              onNavigate={(t) => setSimpleScreen(t)}
              onOpenBills={() => setBills(true)}
            />
          )}
          {simpleScreen === "home" && <HomeScreen onCheckBills={() => setBills(true)} />}
          {simpleScreen === "goals" && <GoalsScreen simple />}
          {simpleScreen === "settings" && <SettingsScreen />}
        </main>

        {/* Single big Back button — the only nav in Assistive mode */}
        {simpleScreen !== null && (
          <button
            onClick={goHome}
            className="sticky bottom-0 z-30 m-3 h-20 rounded-3xl bg-primary text-primary-foreground text-2xl font-extrabold flex items-center justify-center gap-3 shadow-xl active:scale-95"
          >
            <ChevronLeft className="h-8 w-8" />
            Back
          </button>
        )}

        {bills && <BillCalendar onClose={() => setBills(false)} />}
      </Shell>
    );
  }

  // ---------- Standard UI ----------
  return (
    <Shell>
      <TopBar />
      <main className="flex-1 py-4 animate-fade-in-up" key={tab}>
        {tab === "home" && <HomeScreen onCheckBills={() => setBills(true)} />}
        {tab === "budget" && <BudgetScreen onAdd={() => setAdd(true)} />}
        {tab === "goals" && <GoalsScreen />}
        {tab === "settings" && <SettingsScreen />}
      </main>

      {tab === "home" && (
        <button
          onClick={() => setAdd(true)}
          className="fixed bottom-24 z-20 right-1/2 translate-x-[210px] h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-2xl shadow-primary/40 grid place-items-center text-2xl font-bold active:scale-95"
          aria-label="Add transaction"
        >
          +
        </button>
      )}

      <BottomTabs active={tab} onChange={setTab} />

      {bills && <BillCalendar onClose={() => setBills(false)} />}
      {add && <AddTransactionSheet onClose={() => setAdd(false)} />}
    </Shell>
  );
}
