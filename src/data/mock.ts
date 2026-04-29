export interface Tx {
  id: string;
  emoji: string;
  merchant: string;
  amount: number; // negative = spend, positive = income
  date: string;
  category: string;
  flagged?: boolean;
}

export const TRANSACTIONS: Tx[] = [
  { id: "t1", emoji: "☕", merchant: "Starbucks", amount: -6.5, date: "Apr 27", category: "Food & Dining" },
  { id: "t2", emoji: "🛒", merchant: "Target", amount: -84.2, date: "Apr 26", category: "Shopping", flagged: true },
  { id: "t3", emoji: "💰", merchant: "Paycheck", amount: 2400, date: "Apr 25", category: "Income" },
  { id: "t4", emoji: "🍕", merchant: "Joe's Pizza", amount: -22.0, date: "Apr 24", category: "Food & Dining" },
  { id: "t5", emoji: "⛽", merchant: "Shell", amount: -42.3, date: "Apr 23", category: "Transportation" },
  { id: "t6", emoji: "🎬", merchant: "Netflix", amount: -15.99, date: "Apr 22", category: "Subscriptions" },
];

export interface BudgetCat {
  id: string;
  emoji: string;
  name: string;
  budgeted: number;
  spent: number;
}

export const BUDGET: BudgetCat[] = [
  { id: "housing", emoji: "🏠", name: "Housing", budgeted: 1200, spent: 1200 },
  { id: "food", emoji: "🍕", name: "Food & Dining", budgeted: 400, spent: 327 },
  { id: "transport", emoji: "🚗", name: "Transportation", budgeted: 200, spent: 189 },
  { id: "shopping", emoji: "🛍️", name: "Shopping", budgeted: 300, spent: 342 },
  { id: "entertainment", emoji: "🎮", name: "Entertainment", budgeted: 150, spent: 98 },
  { id: "health", emoji: "💊", name: "Health", budgeted: 100, spent: 45 },
  { id: "savings", emoji: "🎯", name: "Savings Goal", budgeted: 500, spent: 420 },
  { id: "subs", emoji: "📦", name: "Subscriptions", budgeted: 130, spent: 130 },
];

export interface Goal {
  id: string;
  emoji: string;
  name: string;
  target: number;
  current: number;
  pace: string;
  cheer: string;
}

export const GOALS_DATA: Goal[] = [
  { id: "g1", emoji: "🌱", name: "Emergency Fund", target: 3000, current: 1240, pace: "Aug 2026", cheer: "Keep going! 🌱" },
  { id: "g2", emoji: "🔥", name: "Pay Off Credit Card", target: 2500, current: 1800, pace: "Jun 2026", cheer: "Almost there! 🔥" },
  { id: "g3", emoji: "✈️", name: "Vacation Fund", target: 1500, current: 300, pace: "Dec 2026", cheer: "Just getting started! ✈️" },
];

export interface Bill {
  id: string;
  name: string;
  amount: number;
  day: number; // day of month
  status: "paid" | "upcoming" | "overdue";
  emoji: string;
}

export const BILLS: Bill[] = [
  { id: "b1", name: "Rent", amount: 1200, day: 1, status: "paid", emoji: "🏠" },
  { id: "b2", name: "Internet", amount: 60, day: 5, status: "paid", emoji: "🌐" },
  { id: "b3", name: "Electric", amount: 85, day: 15, status: "paid", emoji: "💡" },
  { id: "b4", name: "Phone", amount: 45, day: 28, status: "upcoming", emoji: "📱" },
  { id: "b5", name: "Gym", amount: 30, day: 30, status: "upcoming", emoji: "🏋️" },
  { id: "b6", name: "Credit Card", amount: 200, day: 22, status: "overdue", emoji: "💳" },
];

export interface Subscription {
  id: string;
  name: string;
  cost: number;
  emoji: string;
}
export const SUBS: Subscription[] = [
  { id: "s1", name: "Netflix", cost: 15.99, emoji: "🎬" },
  { id: "s2", name: "Spotify", cost: 10.99, emoji: "🎵" },
  { id: "s3", name: "iCloud", cost: 2.99, emoji: "☁️" },
  { id: "s4", name: "Adobe CC", cost: 54.99, emoji: "🎨" },
  { id: "s5", name: "NYTimes", cost: 4.99, emoji: "📰" },
];

export const BADGES = [
  { id: "bb", emoji: "🌱", name: "Budget Beginner" },
  { id: "ww", emoji: "⚔️", name: "Week Warrior" },
  { id: "ni", emoji: "🛡️", name: "No-Impulse November" },
];
