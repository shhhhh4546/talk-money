import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { X } from "lucide-react";

const CATS = [
  "Food & Dining",
  "Shopping",
  "Transportation",
  "Entertainment",
  "Health",
  "Subscriptions",
  "Other",
];

const CAT_EMOJI: Record<string, string> = {
  "Food & Dining": "🍕",
  "Shopping": "🛍️",
  "Transportation": "🚗",
  "Entertainment": "🎮",
  "Health": "💊",
  "Subscriptions": "📦",
  "Other": "💳",
};

type Step = "form" | "intervene" | "logged";

export function AddTransactionSheet({ onClose }: { onClose: () => void }) {
  const { data, addWaiting, addTransaction } = useApp();
  const [step, setStep] = useState<Step>("form");
  const [amount, setAmount] = useState("");
  const [merchant, setMerchant] = useState("");
  const [category, setCategory] = useState("Shopping");

  const num = Number(amount);
  const triggers =
    !isNaN(num) &&
    num > 0 &&
    (data.friction === "moderate" || data.friction === "firm") &&
    num >= data.frictionThreshold;

  const logIt = (flagged = false) => {
    addTransaction({
      emoji: CAT_EMOJI[category] ?? "💳",
      merchant: merchant || "Unknown",
      amount: -num,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      category,
      ...(flagged ? { flagged: true } : {}),
    });
    setStep("logged");
  };

  const submit = () => {
    if (triggers) setStep("intervene");
    else logIt();
  };

  if (step === "intervene") {
    return (
      <Sheet onClose={onClose}>
        <h2 className="text-xl font-extrabold mb-2">
          Hey {data.name || "friend"}, hold on a sec! 🤔
        </h2>
        <p className="text-sm mb-3">
          This purchase (${num.toFixed(2)} at {merchant || "this merchant"}) is above your $
          {data.frictionThreshold} threshold.
        </p>
        <p className="text-sm font-semibold mb-2">Before you decide — here's some context:</p>
        <ul className="text-sm space-y-1 mb-5 pl-5 list-disc text-muted-foreground">
          <li>You have <b>$73 left</b> in Shopping this month</li>
          <li>Your Emergency Fund goal is <b>41% complete</b></li>
        </ul>
        <div className="space-y-2">
          <button
            onClick={() => logIt(true)}
            className="w-full h-12 rounded-xl bg-success/20 text-success font-bold border border-success/30"
          >
            I still want it — log it
          </button>
          <button
            onClick={() => {
              addWaiting({ merchant: merchant || "Unknown", amount: num, category });
              setStep("logged");
            }}
            className="w-full h-14 rounded-xl bg-warning text-warning-foreground font-extrabold shadow-lg shadow-warning/30"
          >
            Add to cart — decide tomorrow ⏳
          </button>
          <button
            onClick={onClose}
            className="w-full h-12 rounded-xl border-2 border-border font-bold"
          >
            Skip it — I don't need it
          </button>
        </div>
      </Sheet>
    );
  }

  if (step === "logged") {
    return (
      <Sheet onClose={onClose}>
        <div className="text-center py-6">
          <div className="text-5xl mb-3 animate-pop">🌿</div>
          <h2 className="text-xl font-extrabold mb-1">Got it!</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Thanks for checking in. Progress, not perfection.
          </p>
          <button
            onClick={onClose}
            className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-bold"
          >
            Done
          </button>
        </div>
      </Sheet>
    );
  }

  return (
    <Sheet onClose={onClose}>
      <h2 className="text-xl font-extrabold mb-4">Add a transaction</h2>
      <label className="block mb-3">
        <span className="text-sm font-semibold block mb-1">Amount</span>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full h-12 pl-7 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-ring"
            autoFocus
          />
        </div>
      </label>
      <label className="block mb-3">
        <span className="text-sm font-semibold block mb-1">Merchant</span>
        <input
          value={merchant}
          onChange={(e) => setMerchant(e.target.value)}
          className="w-full h-12 px-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-ring"
          placeholder="e.g. Target"
        />
      </label>
      <label className="block mb-5">
        <span className="text-sm font-semibold block mb-1">Category</span>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full h-12 px-3 rounded-xl bg-background border border-border"
        >
          {CATS.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <button
        onClick={submit}
        disabled={!amount || !merchant}
        className="w-full h-14 rounded-2xl bg-primary text-primary-foreground font-bold disabled:opacity-40"
      >
        Save transaction
      </button>
    </Sheet>
  );
}

function Sheet({ children, onClose }: { children: any; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 animate-fade-in-up">
      <div className="w-full max-w-[460px] bg-card rounded-t-3xl p-5 border-t border-border max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-3">
          <div className="h-1.5 w-12 rounded-full bg-muted mx-auto" />
          <button
            onClick={onClose}
            className="absolute right-5 h-9 w-9 grid place-items-center rounded-full bg-muted"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
