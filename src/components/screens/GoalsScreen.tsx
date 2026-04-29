import { useState } from "react";
import { GOALS_DATA, BADGES, Goal } from "@/data/mock";
import { Plus, X } from "lucide-react";

const GOAL_EMOJIS = ["🎯", "🏠", "🎓", "💻", "🚗", "✈️"];

export function GoalsScreen({ simple }: { simple?: boolean }) {
  const [goals, setGoals] = useState<Goal[]>(GOALS_DATA.map((g) => ({ ...g })));
  const [addingId, setAddingId] = useState<string | null>(null);
  const [addAmount, setAddAmount] = useState("");
  const [newGoalOpen, setNewGoalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newTarget, setNewTarget] = useState("");
  const [newEmoji, setNewEmoji] = useState("🎯");

  const handleAddToGoal = (id: string) => {
    const n = Number(addAmount);
    if (!n || n <= 0) return;
    setGoals((prev) =>
      prev.map((g) => g.id === id ? { ...g, current: Math.min(g.target, g.current + n) } : g)
    );
    setAddingId(null);
    setAddAmount("");
  };

  const handleCreateGoal = () => {
    const target = Number(newTarget);
    if (!newName || !target || target <= 0) return;
    setGoals((prev) => [
      ...prev,
      {
        id: `g${Date.now()}`,
        emoji: newEmoji,
        name: newName,
        target,
        current: 0,
        pace: "TBD",
        cheer: "Let's do this! 🌟",
      },
    ]);
    setNewGoalOpen(false);
    setNewName("");
    setNewTarget("");
    setNewEmoji("🎯");
  };

  return (
    <div className="px-5 pb-6 space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold">Your Goals</h1>
        <p className="text-sm text-muted-foreground">Small steps add up. 🌱</p>
      </div>

      <div className="space-y-3">
        {goals.map((g) => {
          const pct = Math.round((g.current / g.target) * 100);
          const isAdding = addingId === g.id;
          return (
            <div key={g.id} className="rounded-2xl p-4 bg-card border border-border">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{g.emoji}</span>
                <div className="flex-1">
                  <div className="font-bold">{g.name}</div>
                  <div className="text-xs text-muted-foreground">
                    ${g.current.toLocaleString()} / ${g.target.toLocaleString()} • Est. {g.pace}
                  </div>
                </div>
                <div className="font-extrabold text-primary">{pct}%</div>
              </div>
              <div className="h-3 rounded-full bg-muted overflow-hidden mb-3">
                <div
                  className="h-full bg-gradient-to-r from-primary to-success"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">{g.cheer}</span>
                {!isAdding ? (
                  <button
                    onClick={() => { setAddingId(g.id); setAddAmount(""); }}
                    className="px-3 h-9 rounded-full bg-primary text-primary-foreground text-sm font-semibold"
                  >
                    + Add
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
                      <input
                        type="number"
                        value={addAmount}
                        onChange={(e) => setAddAmount(e.target.value)}
                        className="w-24 h-9 pl-6 pr-2 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                        placeholder="0"
                        autoFocus
                      />
                    </div>
                    <button
                      onClick={() => handleAddToGoal(g.id)}
                      disabled={!addAmount || Number(addAmount) <= 0}
                      className="px-3 h-9 rounded-full bg-success text-success-foreground text-sm font-semibold disabled:opacity-40"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setAddingId(null)}
                      className="h-9 w-9 grid place-items-center rounded-full bg-muted"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {!simple && (
        <div className="rounded-2xl p-4 bg-secondary/40 border border-border">
          <div className="font-bold mb-2">🔥 Streak: 12 days of logging transactions</div>
          <div className="text-sm font-semibold mb-2">🏆 Badges earned</div>
          <div className="flex gap-2">
            {BADGES.map((b) => (
              <div key={b.id} className="flex-1 p-3 rounded-xl bg-card border border-border text-center">
                <div className="text-2xl">{b.emoji}</div>
                <div className="text-[11px] font-semibold mt-1">{b.name}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={() => setNewGoalOpen(true)}
        className="w-full h-14 rounded-2xl bg-primary text-primary-foreground font-bold flex items-center justify-center gap-2"
      >
        <Plus className="h-5 w-5" /> Add new goal
      </button>

      {newGoalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 animate-fade-in-up">
          <div className="w-full max-w-[460px] bg-card rounded-t-3xl p-5 border-t border-border max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold">New goal</h2>
              <button
                onClick={() => setNewGoalOpen(false)}
                className="h-9 w-9 grid place-items-center rounded-full bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <label className="block mb-3">
              <span className="text-sm font-semibold block mb-1">Goal name</span>
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full h-12 px-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="e.g. New Laptop"
                autoFocus
              />
            </label>
            <label className="block mb-4">
              <span className="text-sm font-semibold block mb-1">Target amount</span>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <input
                  type="number"
                  value={newTarget}
                  onChange={(e) => setNewTarget(e.target.value)}
                  className="w-full h-12 pl-7 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="0"
                />
              </div>
            </label>
            <div className="mb-5">
              <span className="text-sm font-semibold block mb-2">Pick an emoji</span>
              <div className="flex gap-2">
                {GOAL_EMOJIS.map((e) => (
                  <button
                    key={e}
                    onClick={() => setNewEmoji(e)}
                    className={`h-11 w-11 rounded-xl text-xl grid place-items-center border-2 transition ${
                      newEmoji === e ? "border-primary bg-primary/10" : "border-border bg-background"
                    }`}
                  >
                    {e}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={handleCreateGoal}
              disabled={!newName || !newTarget || Number(newTarget) <= 0}
              className="w-full h-14 rounded-2xl bg-primary text-primary-foreground font-bold disabled:opacity-40"
            >
              Create goal
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
