import { BILLS } from "@/data/mock";
import { X } from "lucide-react";

export function BillCalendar({ onClose }: { onClose: () => void }) {
  // Simple monthly grid for April 2026 (30 days, starts Wed)
  const daysInMonth = 30;
  const startWeekday = 3; // Wed
  const cells: (number | null)[] = [
    ...Array(startWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  const billsByDay = new Map<number, typeof BILLS[0]>();
  BILLS.forEach((b) => billsByDay.set(b.day, b));

  const color = (s: string) =>
    s === "paid"
      ? "bg-success text-success-foreground"
      : s === "upcoming"
      ? "bg-warning text-warning-foreground"
      : "bg-destructive text-destructive-foreground";

  return (
    <div className="fixed inset-0 z-50 bg-background flex justify-center animate-fade-in-up">
      <div className="w-full max-w-[460px] flex flex-col">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h2 className="text-xl font-extrabold">📅 Bill Calendar — April</h2>
          <button onClick={onClose} className="h-10 w-10 grid place-items-center rounded-full bg-muted">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-5 flex-1 overflow-y-auto">
          <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-muted-foreground mb-2">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <div key={i}>{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {cells.map((d, i) => {
              const bill = d ? billsByDay.get(d) : undefined;
              return (
                <div
                  key={i}
                  className={`aspect-square rounded-lg text-xs flex flex-col items-center justify-center border ${
                    d ? "border-border bg-card" : "border-transparent"
                  }`}
                >
                  {d && (
                    <>
                      <span className="font-semibold">{d}</span>
                      {bill && (
                        <span
                          className={`mt-0.5 h-2 w-2 rounded-full ${color(bill.status).split(" ")[0]}`}
                          title={bill.name}
                        />
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 space-y-2">
            <h3 className="font-bold text-sm">All bills</h3>
            {BILLS.map((b) => (
              <div
                key={b.id}
                className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border"
              >
                <span className="text-2xl">{b.emoji}</span>
                <div className="flex-1">
                  <div className="font-semibold">{b.name}</div>
                  <div className="text-xs text-muted-foreground">Apr {b.day}</div>
                </div>
                <span className="font-bold">${b.amount}</span>
                <span
                  className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full ${color(b.status)}`}
                >
                  {b.status}
                </span>
              </div>
            ))}
          </div>
          <div className="flex gap-3 mt-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-success" /> Paid</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-warning" /> Upcoming</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-destructive" /> Overdue</span>
          </div>
        </div>
      </div>
    </div>
  );
}
