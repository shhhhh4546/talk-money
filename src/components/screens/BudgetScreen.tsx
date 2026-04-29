import { useState } from "react";
import { BUDGET, BudgetCat } from "@/data/mock";
import { ChevronDown, Plus, X } from "lucide-react";

export function BudgetScreen({ onAdd }: { onAdd: () => void }) {
  const [budget, setBudget] = useState<BudgetCat[]>(BUDGET.map((c) => ({ ...c })));
  const [open, setOpen] = useState<string | null>("shopping");
  const [movingFor, setMovingFor] = useState<BudgetCat | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const assigned = budget.reduce((s, c) => s + c.budgeted, 0);
  const available = 4000;
  const pct = Math.min(100, (assigned / available) * 100);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleTransfer = (source: BudgetCat) => {
    if (!movingFor) return;
    const overspend = movingFor.spent - movingFor.budgeted;
    setBudget((prev) =>
      prev.map((c) => {
        if (c.id === movingFor.id) return { ...c, budgeted: c.budgeted + overspend };
        if (c.id === source.id) return { ...c, budgeted: c.budgeted - overspend };
        return c;
      })
    );
    showToast(`✓ Moved $${overspend} from ${source.name} to ${movingFor.name}`);
    setMovingFor(null);
  };

  const currentCat = movingFor ? budget.find((c) => c.id === movingFor.id) ?? movingFor : null;
  const overspend = currentCat ? currentCat.spent - currentCat.budgeted : 0;
  const sources = budget.filter((c) => c.id !== currentCat?.id && c.budgeted - c.spent > 0);

  return (
    <div className="px-5 pb-24 space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold">Your Budget — April 2026</h1>
        <p className="text-sm text-muted-foreground">Zero-based, ADHD-friendly.</p>
      </div>

      <div className="rounded-2xl p-4 bg-card border border-border">
        <div className="flex justify-between text-sm font-semibold mb-2">
          <span>Assigned: ${assigned.toLocaleString()}</span>
          <span className="text-success">${(available - assigned).toLocaleString()} free</span>
        </div>
        <div className="h-3 rounded-full bg-muted overflow-hidden">
          <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
        </div>
        <div className="text-xs text-muted-foreground mt-2">
          ${assigned.toLocaleString()} / ${available.toLocaleString()} available
        </div>
      </div>

      <div className="space-y-2">
        {budget.map((c) => {
          const over = c.spent > c.budgeted;
          const ratio = Math.min(100, (c.spent / c.budgeted) * 100);
          const remaining = c.budgeted - c.spent;
          const isOpen = open === c.id;
          return (
            <div
              key={c.id}
              className={`rounded-2xl bg-card border border-border overflow-hidden${over ? " border-l-4 border-l-warning" : ""}`}
            >
              <button
                onClick={() => setOpen(isOpen ? null : c.id)}
                className="w-full p-4 flex items-center gap-3 text-left"
              >
                <span className="text-2xl">{c.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{c.name}</span>
                    <span className={`text-sm font-bold ${over ? "text-warning" : "text-success"}`}>
                      ${c.spent} / ${c.budgeted}
                    </span>
                  </div>
                  <div className="h-2 mt-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className={`h-full ${over ? "bg-warning" : "bg-success"}`}
                      style={{ width: `${ratio}%` }}
                    />
                  </div>
                  <div className="text-xs mt-1 text-muted-foreground">
                    {over
                      ? `Over by $${Math.abs(remaining)}`
                      : remaining === 0
                      ? "All accounted for ✓"
                      : `$${remaining} left`}
                  </div>
                </div>
                <ChevronDown
                  className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
              {isOpen && (
                <div className="px-4 pb-4 animate-fade-in-up">
                  {over ? (
                    <div className="p-3 rounded-xl bg-warning/15 border border-warning/30 text-sm">
                      Looks like {c.name} went over — no stress! Want to move $
                      {Math.abs(remaining)} from another category to cover it?
                      <button
                        onClick={() => setMovingFor(c)}
                        className="mt-3 w-full h-11 rounded-xl bg-primary text-primary-foreground font-semibold"
                      >
                        Move money
                      </button>
                    </div>
                  ) : (
                    <div className="text-sm text-muted-foreground">
                      You're on pace. Keep going! 🌿
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button
        onClick={onAdd}
        className="fixed bottom-24 right-1/2 translate-x-[210px] z-20 h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-2xl shadow-primary/40 grid place-items-center active:scale-95 transition"
        aria-label="Add transaction"
      >
        <Plus className="h-6 w-6" />
      </button>

      {/* Move Money Sheet */}
      {currentCat && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 animate-fade-in-up">
          <div className="w-full max-w-[460px] bg-card rounded-t-3xl p-5 border-t border-border max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold">
                Cover ${overspend} in {currentCat.name}
              </h2>
              <button
                onClick={() => setMovingFor(null)}
                className="h-9 w-9 grid place-items-center rounded-full bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {sources.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4">
                All categories are fully spent. You might want to adjust your goals for this month.
              </p>
            ) : (
              <div className="space-y-2">
                {sources.map((s) => {
                  const avail = s.budgeted - s.spent;
                  return (
                    <div
                      key={s.id}
                      className="flex items-center gap-3 p-3 rounded-xl bg-background border border-border"
                    >
                      <span className="text-2xl">{s.emoji}</span>
                      <div className="flex-1">
                        <div className="font-semibold">{s.name}</div>
                        <div className="text-xs text-muted-foreground">Available: ${avail}</div>
                      </div>
                      <button
                        onClick={() => handleTransfer(s)}
                        disabled={avail < overspend}
                        className="px-4 h-9 rounded-full bg-primary text-primary-foreground text-sm font-semibold disabled:opacity-40"
                      >
                        Transfer
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-28 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-success text-success-foreground font-semibold shadow-lg text-sm whitespace-nowrap animate-fade-in-up">
          {toast}
        </div>
      )}
    </div>
  );
}
