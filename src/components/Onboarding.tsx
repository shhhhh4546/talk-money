import { ReactNode, useEffect, useState } from "react";
import { ChevronLeft } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Shell } from "@/components/Shell";
import { TopBar } from "@/components/TopBar";

const TOTAL = 10;

export function Onboarding() {
  const { data, updateData, setOnboarded } = useApp();
  const [step, setStep] = useState(1);

  // Skip step 7 (ally info) if user didn't choose "yes, invite"
  const skipAllyInfo = step === 7 && data.allyChoice !== "yes";
  useEffect(() => {
    if (skipAllyInfo) setStep((s) => (s === 7 ? 8 : s));
  }, [skipAllyInfo]);

  const next = () => {
    if (step >= TOTAL) {
      setOnboarded(true);
      return;
    }
    let n = step + 1;
    if (n === 7 && data.allyChoice !== "yes") n = 8;
    setStep(n);
  };
  const back = () => {
    let n = step - 1;
    if (n === 7 && data.allyChoice !== "yes") n = 6;
    if (n < 1) n = 1;
    setStep(n);
  };

  const pct = (step / TOTAL) * 100;

  return (
    <Shell>
      <TopBar />
      <div className="px-5 pt-4">
        <div className="flex items-center justify-between mb-2">
          <button
            onClick={back}
            disabled={step === 1}
            className="h-9 w-9 grid place-items-center rounded-full disabled:opacity-30"
            aria-label="Back"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="text-xs font-semibold text-muted-foreground">
            Step {step} of {TOTAL}
          </span>
          <span className="w-9" />
        </div>
        <div className="h-2 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div key={step} className="flex-1 px-5 py-6 animate-fade-in-up">
        {step === 1 && <Welcome onNext={next} />}
        {step === 2 && <UserInfo data={data} update={updateData} />}
        {step === 3 && <Problems data={data} update={updateData} />}
        {step === 4 && <Household data={data} update={updateData} />}
        {step === 5 && <Goals data={data} update={updateData} />}
        {step === 6 && <Ally data={data} update={updateData} />}
        {step === 7 && <AllyInfo data={data} update={updateData} />}
        {step === 8 && <Motivation />}
        {step === 9 && <Friction data={data} update={updateData} />}
        {step === 10 && <Alerts data={data} update={updateData} />}
      </div>

      {step !== 1 && (
        <div className="sticky bottom-0 px-5 py-4 bg-background/90 backdrop-blur border-t border-border">
          <button
            onClick={next}
            className="w-full h-14 rounded-2xl bg-primary text-primary-foreground font-bold text-lg shadow-lg shadow-primary/20 active:scale-[0.99] transition"
          >
            {step === TOTAL ? "Finish — let's go!" : "Next →"}
          </button>
        </div>
      )}
    </Shell>
  );
}

/* ---------- Reusable bits ---------- */
function H({ children }: { children: ReactNode }) {
  return <h1 className="text-2xl font-extrabold mb-2 leading-tight">{children}</h1>;
}
function Sub({ children }: { children: ReactNode }) {
  return <p className="text-sm text-muted-foreground mb-5">{children}</p>;
}
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block mb-4">
      <span className="block text-sm font-semibold mb-2">{label}</span>
      {children}
    </label>
  );
}
const inputCls =
  "w-full h-12 px-4 rounded-xl bg-card border border-border focus:outline-none focus:ring-2 focus:ring-ring text-base";

function ToggleCard({
  active,
  onClick,
  title,
  desc,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  title: string;
  desc?: string;
  icon?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left p-4 rounded-2xl border-2 transition mb-3 min-h-[56px] flex items-start gap-3 ${
        active
          ? "border-primary bg-primary/10"
          : "border-border bg-card hover:border-secondary"
      }`}
    >
      {icon && <span className="text-2xl">{icon}</span>}
      <span className="flex-1">
        <span className="block font-semibold">{title}</span>
        {desc && <span className="block text-sm text-muted-foreground mt-1">{desc}</span>}
      </span>
      <span
        className={`h-5 w-5 rounded-md border-2 mt-1 grid place-items-center ${
          active ? "bg-primary border-primary text-primary-foreground" : "border-border"
        }`}
      >
        {active && "✓"}
      </span>
    </button>
  );
}

/* ---------- Step components ---------- */
function Welcome({ onNext }: { onNext: () => void }) {
  const [count, setCount] = useState(5);
  useEffect(() => {
    if (count <= 0) return;
    const t = setTimeout(() => setCount((c) => c - 1), 700);
    return () => clearTimeout(t);
  }, [count]);
  return (
    <div className="flex flex-col items-center text-center pt-8">
      <div className="h-24 w-24 rounded-3xl bg-secondary grid place-items-center text-5xl mb-6 animate-pop">
        💵
      </div>
      <h1 className="text-3xl font-extrabold mb-2">Welcome to MoneyTalk!</h1>
      <p className="text-muted-foreground mb-2">
        App for people with ADHD by people with ADHD!
      </p>
      <p className="text-xs text-muted-foreground italic mb-8">
        Your financial stop for people with ADHD, by people with ADHD.
      </p>
      <div
        key={count}
        className="text-7xl font-extrabold text-primary animate-pop mb-10 h-24 grid place-items-center"
      >
        {count > 0 ? count : "🎉"}
      </div>
      <button
        onClick={onNext}
        disabled={count > 0}
        className="w-full h-14 rounded-2xl bg-primary text-primary-foreground font-bold text-lg shadow-lg shadow-primary/20 disabled:opacity-50"
      >
        Let's go
      </button>
    </div>
  );
}

function UserInfo({ data, update }: any) {
  return (
    <div>
      <H>Let's get started</H>
      <Sub>Tell us a bit about you — we'll keep it simple.</Sub>
      <Field label="Enter your name">
        <input
          className={inputCls}
          value={data.name}
          onChange={(e) => update({ name: e.target.value })}
          placeholder="Your name"
        />
      </Field>
      <Field label="Age">
        <input
          type="number"
          className={inputCls}
          value={data.age}
          onChange={(e) => update({ age: e.target.value })}
          placeholder="e.g. 28"
        />
      </Field>
      <div className="mb-4">
        <span className="block text-sm font-semibold mb-2">
          Do you have ADHD? (Okay if self-diagnosed)
        </span>
        <div className="flex gap-2">
          {(["yes", "no", "unsure"] as const).map((o) => (
            <button
              key={o}
              onClick={() => update({ adhd: o })}
              className={`flex-1 h-12 rounded-full border-2 capitalize font-semibold ${
                data.adhd === o
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card border-border"
              }`}
            >
              {o}
            </button>
          ))}
        </div>
      </div>
      <Field label="Monthly Salary">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-muted-foreground">
            $
          </span>
          <input
            type="number"
            className={inputCls + " pl-8"}
            value={data.salary}
            onChange={(e) => update({ salary: e.target.value })}
            placeholder="0"
          />
        </div>
      </Field>
    </div>
  );
}

const PROBLEMS = [
  { icon: "😰", label: "Managing money feels overwhelming" },
  { icon: "😔", label: "I feel anxious or guilty about my finances" },
  { icon: "🤷", label: "I don't really know where my money goes each month" },
  { icon: "📱", label: "I've tried budgeting apps before but couldn't stick with them" },
];
function Problems({ data, update }: any) {
  const toggle = (p: string) => {
    const has = data.problems.includes(p);
    update({ problems: has ? data.problems.filter((x: string) => x !== p) : [...data.problems, p] });
  };
  const otherActive = data.problems.includes("Other");
  return (
    <div>
      <H>What brings you to finance?</H>
      <Sub>Select all that apply — no judgment, just clarity.</Sub>
      {PROBLEMS.map((p) => (
        <ToggleCard key={p.label} active={data.problems.includes(p.label)} onClick={() => toggle(p.label)} title={p.label} icon={p.icon} />
      ))}
      <ToggleCard
        active={otherActive}
        onClick={() => toggle("Other")}
        title="Other"
      />
      {otherActive && (
        <input
          className={inputCls}
          placeholder="Tell us more..."
          value={data.problemsOther}
          onChange={(e) => update({ problemsOther: e.target.value })}
        />
      )}
    </div>
  );
}

const HOUSEHOLD = [
  { label: "Just me", icon: "🧍" },
  { label: "Partner/spouse", icon: "💑" },
  { label: "Children", icon: "🧒" },
  { label: "Roommates", icon: "🏠" },
  { label: "Parents/family", icon: "👨‍👩‍👧" },
  { label: "Other", icon: "✨" },
];
function Household({ data, update }: any) {
  const toggle = (p: string) => {
    const has = data.household.includes(p);
    update({ household: has ? data.household.filter((x: string) => x !== p) : [...data.household, p] });
  };
  return (
    <div>
      <H>Who is in your household?</H>
      <Sub>Select all that apply.</Sub>
      <div className="grid grid-cols-2 gap-3">
        {HOUSEHOLD.map((h) => {
          const active = data.household.includes(h.label);
          return (
            <button
              key={h.label}
              onClick={() => toggle(h.label)}
              className={`p-4 rounded-2xl border-2 text-left min-h-[100px] ${
                active ? "border-primary bg-primary/10" : "border-border bg-card"
              }`}
            >
              <div className="text-3xl mb-2">{h.icon}</div>
              <div className="font-semibold text-sm">{h.label}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const GOALS = [
  { icon: "🏦", label: "Saving for an emergency fund" },
  { icon: "💳", label: "Paying off debts" },
  { icon: "📊", label: "Tracking daily spending" },
  { icon: "🛑", label: "Avoiding impulse spending" },
  { icon: "📈", label: "Building towards a long-term goal" },
];
function Goals({ data, update }: any) {
  const toggle = (p: string) => {
    const has = data.goals.includes(p);
    update({ goals: has ? data.goals.filter((x: string) => x !== p) : [...data.goals, p] });
  };
  const otherActive = data.goals.includes("Other");
  return (
    <div>
      <H>What are your financial goals?</H>
      <Sub>Select all that apply.</Sub>
      {GOALS.map((g) => (
        <ToggleCard key={g.label} active={data.goals.includes(g.label)} onClick={() => toggle(g.label)} title={g.label} icon={g.icon} />
      ))}
      <ToggleCard active={otherActive} onClick={() => toggle("Other")} title="Other" />
      {otherActive && (
        <input
          className={inputCls}
          placeholder="Your own goal..."
          value={data.goalsOther}
          onChange={(e) => update({ goalsOther: e.target.value })}
        />
      )}
    </div>
  );
}

function Ally({ data, update }: any) {
  return (
    <div>
      <H>Would you like to add a financial ally?</H>
      <Sub>An ally is someone you trust who can help you stay on track.</Sub>
      {[
        { v: "yes", t: "Yes, invite", d: "I'd love some support." },
        { v: "later", t: "Maybe later", d: "I want to think about it." },
        { v: "no", t: "No thanks, I'll go solo", d: "I've got this." },
      ].map((o) => (
        <ToggleCard
          key={o.v}
          active={data.allyChoice === o.v}
          onClick={() => update({ allyChoice: o.v })}
          title={o.t}
          desc={o.d}
        />
      ))}
    </div>
  );
}

function AllyInfo({ data, update }: any) {
  return (
    <div>
      <H>Enter Ally's Information</H>
      <Sub>They'll get an invite — you control what they see.</Sub>
      <Field label="Name of the ally">
        <input
          className={inputCls}
          value={data.allyName}
          onChange={(e) => update({ allyName: e.target.value })}
        />
      </Field>
      <Field label="Contact Number of the ally">
        <input
          className={inputCls}
          value={data.allyContact}
          onChange={(e) => update({ allyContact: e.target.value })}
          placeholder="(555) 555-5555"
        />
      </Field>
      <Field label="Pick what will be visible to your ally">
        <select
          className={inputCls}
          value={data.allyVisibility}
          onChange={(e) => update({ allyVisibility: e.target.value })}
        >
          <option>Everything</option>
          <option>Spending alerts only</option>
          <option>Goals progress only</option>
          <option>Nothing — just moral support</option>
        </select>
      </Field>
    </div>
  );
}

function Motivation() {
  return (
    <div className="text-center pt-6">
      <div className="text-6xl mb-4 animate-pop">✅</div>
      <H>ADHD isn't one-size-fits-all</H>
      <p className="text-lg font-semibold text-primary mb-4">
        Control your pre-spending habits!
      </p>
      <p className="text-muted-foreground">Almost done… 🎉</p>
    </div>
  );
}

function Friction({ data, update }: any) {
  const opts = [
    {
      v: "gentle" as const,
      icon: "🌿",
      t: "Gentle nudge",
      d: "You will get a reminder but can still spend freely.",
      thresh: false,
    },
    {
      v: "moderate" as const,
      icon: "⏸️",
      t: "Moderate pause",
      d: "You will see a prompt asking you to wait before buying. For example, anything over your threshold triggers a 24-hour wait.",
      thresh: true,
    },
    {
      v: "firm" as const,
      icon: "🛡️",
      t: "Firm block",
      d: "Hold my purchases over a set amount for 24 hours.",
      thresh: true,
    },
  ];
  return (
    <div>
      <H>How would you like us to help with impulse spending?</H>
      <Sub>Pick what feels right — you can change this anytime.</Sub>
      {opts.map((o) => (
        <div key={o.v}>
          <ToggleCard
            active={data.friction === o.v}
            onClick={() => update({ friction: o.v })}
            title={o.t}
            desc={o.d}
            icon={o.icon}
          />
          {data.friction === o.v && o.thresh && (
            <div className="-mt-1 mb-3 ml-2 p-4 rounded-xl bg-muted">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold">Dollar threshold</span>
                <span className="font-bold text-primary">${data.frictionThreshold}</span>
              </div>
              <input
                type="range"
                min={10}
                max={500}
                step={5}
                value={data.frictionThreshold}
                onChange={(e) => update({ frictionThreshold: Number(e.target.value) })}
                className="w-full accent-primary"
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const ALERT_CATS = [
  "Food & dining",
  "Shopping & retail",
  "Entertainment",
  "Subscriptions",
  "Transportation",
];
function Alerts({ data, update }: any) {
  const toggle = (c: string) => {
    const has = data.alertCategories.includes(c);
    update({
      alertCategories: has
        ? data.alertCategories.filter((x: string) => x !== c)
        : [...data.alertCategories, c],
    });
  };
  const otherOn = data.alertCategories.includes("Other");
  return (
    <div>
      <H>Check in before spending?</H>
      <Sub>We'll gently nudge you in the categories you pick.</Sub>
      <div className="space-y-2 mb-6">
        {ALERT_CATS.map((c) => (
          <Row
            key={c}
            label={c}
            on={data.alertCategories.includes(c)}
            onChange={() => toggle(c)}
          />
        ))}
        <Row label="Other" on={otherOn} onChange={() => toggle("Other")} />
        {otherOn && (
          <input
            className={inputCls}
            placeholder="Your category..."
            value={data.alertOther}
            onChange={(e) => update({ alertOther: e.target.value })}
          />
        )}
      </div>
      <div className="p-4 rounded-2xl bg-secondary/40 border border-border">
        <Row
          label="Opt in for simpler UI"
          on={data.simplerUI}
          onChange={() => update({ simplerUI: !data.simplerUI })}
        />
        <p className="text-xs text-muted-foreground mt-2">
          Simpler UI hides advanced features and shows only what you need day-to-day.
        </p>
      </div>
    </div>
  );
}

function Row({
  label,
  on,
  onChange,
}: {
  label: string;
  on: boolean;
  onChange: () => void;
}) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-card border border-border min-h-[56px]">
      <span className="font-medium">{label}</span>
      <button
        onClick={onChange}
        aria-pressed={on}
        className={`relative h-7 w-12 rounded-full transition-colors ${
          on ? "bg-primary" : "bg-muted"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0 h-6 w-6 rounded-full bg-background shadow transition-all duration-200 ${
            on ? "translate-x-[22px]" : "translate-x-[2px]"
          }`}
        />
      </button>
    </div>
  );
}
