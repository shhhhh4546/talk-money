import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { TRANSACTIONS } from "@/data/mock";
import type { Tx } from "@/data/mock";

export type FrictionLevel = "gentle" | "moderate" | "firm";
export type AdhdStatus = "yes" | "no" | "unsure";

export interface OnboardingData {
  name: string;
  age: string;
  adhd: AdhdStatus | "";
  salary: string;
  problems: string[];
  problemsOther: string;
  household: string[];
  goals: string[];
  goalsOther: string;
  allyChoice: "yes" | "later" | "no" | "";
  allyName: string;
  allyContact: string;
  allyVisibility: string;
  friction: FrictionLevel;
  frictionThreshold: number;
  alertCategories: string[];
  alertOther: string;
  simplerUI: boolean;
}

export interface WaitingItem {
  id: string;
  merchant: string;
  amount: number;
  category: string;
  addedAt: number;
}

export interface RecurringBill {
  id: string;
  name: string;
  amount: number;
}

interface AppCtx {
  // theming
  dark: boolean;
  toggleDark: () => void;
  dyslexic: boolean;
  toggleDyslexic: () => void;
  // onboarding
  onboarded: boolean;
  setOnboarded: (v: boolean) => void;
  data: OnboardingData;
  updateData: (patch: Partial<OnboardingData>) => void;
  // waiting room
  waiting: WaitingItem[];
  addWaiting: (item: Omit<WaitingItem, "id" | "addedAt">) => void;
  removeWaiting: (id: string) => void;
  // mood log
  moods: { emoji: string; at: number }[];
  logMood: (emoji: string) => void;
  // simpler ui passcode
  simplePasscode: string | null;
  setSimplePasscode: (code: string | null) => void;
  // transactions
  transactions: Tx[];
  addTransaction: (tx: Omit<Tx, "id">) => void;
  // home financials
  bankBalance: number;
  setBankBalance: (v: number) => void;
  spentAmount: number;
  setSpentAmount: (v: number) => void;
  recurringBills: RecurringBill[];
  addRecurringBill: (bill: Omit<RecurringBill, "id">) => void;
  removeRecurringBill: (id: string) => void;
}

const defaultData: OnboardingData = {
  name: "",
  age: "",
  adhd: "",
  salary: "",
  problems: [],
  problemsOther: "",
  household: [],
  goals: [],
  goalsOther: "",
  allyChoice: "",
  allyName: "",
  allyContact: "",
  allyVisibility: "Spending alerts only",
  friction: "moderate",
  frictionThreshold: 50,
  alertCategories: [],
  alertOther: "",
  simplerUI: false,
};

const Ctx = createContext<AppCtx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);
  const [dyslexic, setDyslexic] = useState(false);
  const [onboarded, setOnboardedState] = useState(false);
  const [data, setData] = useState<OnboardingData>(defaultData);
  const [waiting, setWaiting] = useState<WaitingItem[]>([]);
  const [moods, setMoods] = useState<{ emoji: string; at: number }[]>([]);
  const [simplePasscode, setSimplePasscodeState] = useState<string | null>(null);
  const [transactions, setTransactions] = useState<Tx[]>(TRANSACTIONS);
  const [bankBalance, setBankBalanceState] = useState(9385.34);
  const [spentAmount, setSpentAmountState] = useState(2147);
  const [recurringBills, setRecurringBills] = useState<RecurringBill[]>([]);

  // hydrate
  useEffect(() => {
    try {
      const raw = localStorage.getItem("moneytalk");
      if (raw) {
        const p = JSON.parse(raw);
        setDark(!!p.dark);
        setDyslexic(!!p.dyslexic);
        setOnboardedState(!!p.onboarded);
        if (p.data) setData({ ...defaultData, ...p.data });
        if (p.waiting) setWaiting(p.waiting);
        if (p.moods) setMoods(p.moods);
        if (p.simplePasscode) setSimplePasscodeState(p.simplePasscode);
        if (p.transactions) setTransactions(p.transactions);
        if (p.bankBalance != null) setBankBalanceState(p.bankBalance);
        if (p.spentAmount != null) setSpentAmountState(p.spentAmount);
        if (p.recurringBills) setRecurringBills(p.recurringBills);
      }
    } catch {}
  }, []);

  // persist
  useEffect(() => {
    localStorage.setItem(
      "moneytalk",
      JSON.stringify({ dark, dyslexic, onboarded, data, waiting, moods, simplePasscode, transactions, bankBalance, spentAmount, recurringBills })
    );
  }, [dark, dyslexic, onboarded, data, waiting, moods, simplePasscode, transactions, bankBalance, spentAmount, recurringBills]);

  // apply theme classes to root
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.classList.toggle("font-dyslexic", dyslexic);
    root.classList.toggle("simple", data.simplerUI);
  }, [dark, dyslexic, data.simplerUI]);

  const value: AppCtx = {
    dark,
    toggleDark: () => setDark((v) => !v),
    dyslexic,
    toggleDyslexic: () => setDyslexic((v) => !v),
    onboarded,
    setOnboarded: setOnboardedState,
    data,
    updateData: (patch) => setData((d) => ({ ...d, ...patch })),
    waiting,
    addWaiting: (item) =>
      setWaiting((w) => [
        ...w,
        { ...item, id: Math.random().toString(36).slice(2), addedAt: Date.now() },
      ]),
    removeWaiting: (id) => setWaiting((w) => w.filter((x) => x.id !== id)),
    moods,
    logMood: (emoji) => setMoods((m) => [{ emoji, at: Date.now() }, ...m].slice(0, 50)),
    simplePasscode,
    setSimplePasscode: setSimplePasscodeState,
    transactions,
    addTransaction: (tx) =>
      setTransactions((arr) => [{ ...tx, id: `t${Date.now()}` }, ...arr]),
    bankBalance,
    setBankBalance: setBankBalanceState,
    spentAmount,
    setSpentAmount: setSpentAmountState,
    recurringBills,
    addRecurringBill: (bill) =>
      setRecurringBills((b) => [...b, { ...bill, id: Math.random().toString(36).slice(2) }]),
    removeRecurringBill: (id) => setRecurringBills((b) => b.filter((x) => x.id !== id)),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useApp must be used inside AppProvider");
  return c;
}
