import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { BILLS } from "@/data/mock";
import { Calendar, ChevronDown, ChevronUp, Sparkles, Plus, X, Pencil, Check } from "lucide-react";

const MOODS = [
  { e: "😊", l: "Great" },
  { e: "😐", l: "Okay" },
  { e: "😟", l: "Worried" },
  { e: "😰", l: "Anxious" },
  { e: "🤷", l: "Unsure" },
];

export function HomeScreen({ onCheckBills }: { onCheckBills: () => void }) {
  const {
    data, logMood, moods, waiting, removeWaiting, transactions,
    bankBalance, setBankBalance, spentAmount, setSpentAmount,
    recurringBills, addRecurringBill, removeRecurringBill,
  } = useApp();

  const [moodMsg, setMoodMsg] = useState<string | null>(null);
  const [weekOpen, setWeekOpen] = useState(true);
  const [afford, setAfford] = useState("");

  // bank balance editing
  const [editingBalance, setEditingBalance] = useState(false);
  const [balanceDraft, setBalanceDraft] = useState("");

  // spent editing
  const [editingSpent, setEditingSpent] = useState(false);
  const [spentDraft, setSpentDraft] = useState("");

  // recurring bills
  const [billName, setBillName] = useState("");
  const [billAmount, setBillAmount] = useState("");
  const [addingBill, setAddingBill] = useState(false);

  const totalRecurring = recurringBills.reduce((s, b) => s + b.amount, 0);
  const remaining = bankBalance - spentAmount;
  const saved = Math.max(0, remaining - totalRecurring);
  const affordNum = Number(afford);

  const upcomingBills = BILLS.filter((b) => b.status !== "paid").length;

  const tap = (e: string) => {
    logMood(e);
    setMoodMsg("Thanks for checking in! Remember — progress, not perfection. 💚");
    setTimeout(() => setMoodMsg(null), 3500);
  };

  const commitBalance = () => {
    const n = parseFloat(balanceDraft);
    if (!isNaN(n) && n >= 0) setBankBalance(n);
    setEditingBalance(false);
  };

  const commitSpent = () => {
    const n = parseFloat(spentDraft);
    if (!isNaN(n) && n >= 0) setSpentAmount(n);
    setEditingSpent(false);
  };

  const handleAddBill = () => {
    const amt = parseFloat(billAmount);
    if (!billName.trim() || isNaN(amt) || amt <= 0) return;
    addRecurringBill({ name: billName.trim(), amount: amt });
    setBillName("");
    setBillAmount("");
    setAddingBill(false);
  };

  return (
    <div className="px-5 pb-6 space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold">
          Hi, {data.name || "friend"}! 👋
        </h1>
        <p className="text-sm text-muted-foreground">
          Here's a quick look at where you stand today.
        </p>
      </div>

      {/* Account card */}
      <div className="rounded-3xl p-5 bg-gradient-to-br from-primary to-success text-primary-foreground shadow-lg">
        <div className="flex items-center justify-between text-xs opacity-90">
          <span>Finance Bank</span>
          <span>Checking</span>
        </div>
        <div className="mt-3 flex items-center gap-2">
          {editingBalance ? (
            <div className="flex items-center gap-2 flex-1">
              <span className="text-2xl font-extrabold">$</span>
              <input
                type="number"
                value={balanceDraft}
                onChange={(e) => setBalanceDraft(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") commitBalance(); if (e.key === "Escape") setEditingBalance(false); }}
                autoFocus
                className="flex-1 bg-white/20 text-primary-foreground placeholder-white/60 text-2xl font-extrabold rounded-xl px-3 h-10 focus:outline-none focus:ring-2 focus:ring-white/50 min-w-0"
              />
              <button onClick={commitBalance} className="h-9 w-9 grid place-items-center rounded-full bg-white/20 active:scale-95">
                <Check className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => { setBalanceDraft(bankBalance.toString()); setEditingBalance(true); }}
              className="flex items-center gap-2 group"
            >
              <span className="text-3xl font-extrabold tracking-tight">
                ${bankBalance.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <Pencil className="h-4 w-4 opacity-60 group-hover:opacity-100" />
            </button>
          )}
        </div>
        <div className="mt-1 tracking-widest text-sm opacity-90">
          •••• •••• •••• 1234
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-2" data-simple-hide>
        {/* Spent — editable */}
        <div className="rounded-2xl p-3 bg-card border border-border text-center">
          {editingSpent ? (
            <div className="flex flex-col items-center gap-1">
              <input
                type="number"
                value={spentDraft}
                onChange={(e) => setSpentDraft(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") commitSpent(); if (e.key === "Escape") setEditingSpent(false); }}
                autoFocus
                className="w-full text-center text-base font-extrabold bg-background border border-border rounded-lg h-8 focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <button onClick={commitSpent} className="text-[10px] text-primary font-semibold">Done</button>
            </div>
          ) : (
            <button onClick={() => { setSpentDraft(spentAmount.toString()); setEditingSpent(true); }} className="w-full group">
              <div className="font-extrabold text-lg text-foreground flex items-center justify-center gap-1">
                ${spentAmount.toLocaleString()}
                <Pencil className="h-3 w-3 opacity-40 group-hover:opacity-80" />
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">Spent</div>
            </button>
          )}
        </div>

        {/* Remaining — auto */}
        <div className="rounded-2xl p-3 bg-card border border-border text-center">
          <div className={`font-extrabold text-lg ${remaining >= 0 ? "text-success" : "text-destructive"}`}>
            ${Math.abs(remaining).toLocaleString()}
          </div>
          <div className="text-[11px] text-muted-foreground mt-0.5">Remaining</div>
        </div>

        {/* Saved — auto */}
        <div className="rounded-2xl p-3 bg-card border border-border text-center">
          <div className="font-extrabold text-lg text-primary">${saved.toLocaleString()}</div>
          <div className="text-[11px] text-muted-foreground mt-0.5">Saved</div>
        </div>
      </div>

      {/* Recurring bills */}
      <div data-simple-hide className="rounded-2xl p-4 bg-card border border-border">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-bold">Recurring Bills</h3>
            {recurringBills.length > 0 && (
              <p className="text-xs text-muted-foreground">
                Total: <span className="font-semibold text-foreground">${totalRecurring.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>/mo · Saved after bills: <span className="font-semibold text-primary">${saved.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </p>
            )}
          </div>
          <button
            onClick={() => setAddingBill((v) => !v)}
            className="h-8 w-8 grid place-items-center rounded-full bg-primary text-primary-foreground"
          >
            {addingBill ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          </button>
        </div>

        {addingBill && (
          <div className="flex gap-2 mb-3">
            <input
              value={billName}
              onChange={(e) => setBillName(e.target.value)}
              placeholder="Bill name"
              className="flex-1 h-10 px-3 rounded-xl bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <div className="relative">
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
              <input
                type="number"
                value={billAmount}
                onChange={(e) => setBillAmount(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddBill()}
                placeholder="0"
                className="w-24 h-10 pl-6 pr-2 rounded-xl bg-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <button
              onClick={handleAddBill}
              disabled={!billName.trim() || !billAmount || parseFloat(billAmount) <= 0}
              className="h-10 px-3 rounded-xl bg-success text-success-foreground text-sm font-semibold disabled:opacity-40"
            >
              Add
            </button>
          </div>
        )}

        {recurringBills.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No recurring bills yet. Tap + to add rent, subscriptions, utilities, etc.
          </p>
        ) : (
          <div className="space-y-1.5">
            {recurringBills.map((b) => (
              <div key={b.id} className="flex items-center justify-between py-1.5 border-b border-border last:border-0">
                <span className="text-sm font-medium">{b.name}</span>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold">${b.amount.toFixed(2)}/mo</span>
                  <button
                    onClick={() => removeRecurringBill(b.id)}
                    className="h-6 w-6 grid place-items-center rounded-full bg-muted hover:bg-destructive/20"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Can I afford this */}
      <div data-simple-hide className="rounded-2xl p-4 bg-card border border-border">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <h3 className="font-bold">Can I afford this?</h3>
        </div>
        <p className="text-xs text-muted-foreground mb-3">
          Quick check before you tap "buy."
        </p>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
            <input
              value={afford}
              onChange={(e) => setAfford(e.target.value)}
              type="number"
              placeholder="Amount"
              className="w-full h-11 pl-7 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>
        {afford && !isNaN(affordNum) && affordNum > 0 && (
          <div className="mt-3 p-3 rounded-xl bg-secondary/40 text-sm">
            {affordNum <= saved ? (
              <>✅ Yep — you've got <b>${saved.toLocaleString()}</b> saved. Go for it.</>
            ) : affordNum <= remaining ? (
              <>🤔 Possible, but it would eat into your savings buffer.</>
            ) : (
              <>⏸️ This would put you over your remaining budget. Maybe sleep on it?</>
            )}
          </div>
        )}
      </div>

      {/* Weekly summary */}
      <div data-simple-hide className="rounded-2xl bg-card border border-border overflow-hidden">
        <button
          onClick={() => setWeekOpen((o) => !o)}
          className="w-full flex items-center justify-between p-4"
        >
          <div className="text-left">
            <div className="font-bold">This week: $312 spent</div>
            <div className="text-xs text-success">$48 less than last week 🎉</div>
          </div>
          {weekOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
        </button>
        {weekOpen && (
          <div className="px-4 pb-4 text-sm text-muted-foreground">
            Top category: Food & Dining ($104). You're trending positively — nice work!
          </div>
        )}
      </div>

      {/* Bills shortcut */}
      <button
        onClick={onCheckBills}
        className="w-full flex items-center justify-between p-4 rounded-2xl bg-card border border-border"
      >
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 grid place-items-center rounded-xl bg-warning/20">
            <Calendar className="h-5 w-5 text-warning" />
          </div>
          <div className="text-left">
            <div className="font-bold">Bill Calendar</div>
            <div className="text-xs text-muted-foreground">
              {upcomingBills} bill{upcomingBills === 1 ? "" : "s"} need attention
            </div>
          </div>
        </div>
        <span className="text-xl">→</span>
      </button>

      {/* Recent transactions */}
      <div>
        <h3 className="font-bold mb-2 px-1">Recent transactions</h3>
        <div className="rounded-2xl bg-card border border-border divide-y divide-border">
          {transactions.map((t) => (
            <div key={t.id} className="flex items-center gap-3 p-3">
              <span className="text-2xl">{t.emoji}</span>
              <div className="flex-1 min-w-0">
                <div className="font-semibold truncate">{t.merchant}</div>
                <div className="text-xs text-muted-foreground">
                  {t.date}
                  {t.flagged && (
                    <span className="ml-2 text-warning font-semibold">⚠️ impulse flag</span>
                  )}
                </div>
              </div>
              <div
                className={`font-bold ${
                  t.amount > 0 ? "text-success" : t.flagged ? "text-warning" : ""
                }`}
              >
                {t.amount > 0 ? "+" : ""}${Math.abs(t.amount).toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mood check-in */}
      <div className="rounded-2xl p-4 bg-card border border-border">
        <h3 className="font-bold mb-1">How are you feeling about money today?</h3>
        <p className="text-xs text-muted-foreground mb-3">
          A quick check-in — no judgment.
        </p>
        <div className="flex justify-between gap-2">
          {MOODS.map((m) => (
            <button
              key={m.e}
              onClick={() => tap(m.e)}
              className="flex-1 h-14 rounded-xl bg-background border border-border text-2xl active:scale-95 transition"
              aria-label={m.l}
            >
              {m.e}
            </button>
          ))}
        </div>
        {moodMsg && (
          <div className="mt-3 p-3 rounded-xl bg-secondary/40 text-sm animate-fade-in-up">
            {moodMsg}
          </div>
        )}
        {moods.length > 0 && (
          <div className="mt-2 text-xs text-muted-foreground">
            Last logged: {moods[0].emoji} ·{" "}
            {new Date(moods[0].at).toLocaleDateString()}
          </div>
        )}
      </div>

      {waiting.length > 0 && (
        <div className="rounded-2xl p-4 bg-warning/15 border border-warning/30">
          <div className="font-bold mb-1">⏳ Waiting Room ({waiting.length})</div>
          <p className="text-xs text-muted-foreground mb-3">
            Purchases you chose to sleep on — no judgment either way.
          </p>
          <div className="space-y-2">
            {waiting.map((w) => {
              const hoursLeft = Math.max(0, 24 - (Date.now() - w.addedAt) / 3.6e6);
              return (
                <div key={w.id} className="flex items-center gap-2 p-3 rounded-xl bg-card border border-border">
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold truncate">{w.merchant} — ${w.amount.toFixed(2)}</div>
                    <div className="text-xs text-muted-foreground">
                      {hoursLeft > 0 ? `⏳ ${hoursLeft.toFixed(1)}h left` : "✅ Ready to decide"}
                    </div>
                  </div>
                  <button
                    onClick={() => removeWaiting(w.id)}
                    className="px-3 h-8 rounded-full bg-primary text-primary-foreground text-xs font-semibold"
                  >
                    Buy
                  </button>
                  <button
                    onClick={() => removeWaiting(w.id)}
                    className="px-3 h-8 rounded-full bg-muted text-foreground text-xs font-semibold"
                  >
                    Remove
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
