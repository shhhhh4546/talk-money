import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { SUBS } from "@/data/mock";
import { PasscodeModal } from "@/components/PasscodeModal";

export function SettingsScreen() {
  const { data, updateData, dark, toggleDark, dyslexic, toggleDyslexic, waiting, removeWaiting, moods, simplePasscode, setSimplePasscode, setOnboarded } = useApp();
  const totalSubs = SUBS.reduce((s, x) => s + x.cost, 0);
  const [pass, setPass] = useState<null | "set" | "verify">(null);
  const [notifs, setNotifs] = useState({ billReminders: true, budgetCheckins: true, goalMilestones: true, weeklySummary: false });
  const [resetConfirm, setResetConfirm] = useState(false);

  const toggleNotif = (key: keyof typeof notifs) => setNotifs((n) => ({ ...n, [key]: !n[key] }));

  const handleReset = () => {
    localStorage.removeItem("moneytalk");
    setOnboarded(false);
    setResetConfirm(false);
  };

  const onToggleSimple = () => {
    if (!data.simplerUI) {
      // turning ON → require setting a 4-digit exit passcode
      setPass("set");
    } else {
      // turning OFF → require entering existing passcode
      if (simplePasscode) setPass("verify");
      else updateData({ simplerUI: false });
    }
  };

  return (
    <div className="px-5 pb-6 space-y-5">
      <h1 className="text-2xl font-extrabold">Settings</h1>

      <Section title="Profile">
        <Row label="Name">
          <input
            className={inp}
            value={data.name}
            onChange={(e) => updateData({ name: e.target.value })}
          />
        </Row>
        <Row label="Age">
          <input
            type="number"
            className={inp}
            value={data.age}
            onChange={(e) => updateData({ age: e.target.value })}
          />
        </Row>
        <Row label="ADHD status">
          <select
            className={inp}
            value={data.adhd}
            onChange={(e) => updateData({ adhd: e.target.value as any })}
          >
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="unsure">Unsure</option>
          </select>
        </Row>
      </Section>

      <Section title="Ally">
        <Row label="Choice">
          <select
            className={inp}
            value={data.allyChoice || "no"}
            onChange={(e) => updateData({ allyChoice: e.target.value as any })}
          >
            <option value="yes">Yes, invited</option>
            <option value="later">Maybe later</option>
            <option value="no">Solo</option>
          </select>
        </Row>
        {data.allyChoice === "yes" && (
          <>
            <Row label="Ally name">
              <input
                className={inp}
                value={data.allyName}
                onChange={(e) => updateData({ allyName: e.target.value })}
              />
            </Row>
            <Row label="Visibility">
              <select
                className={inp}
                value={data.allyVisibility}
                onChange={(e) => updateData({ allyVisibility: e.target.value })}
              >
                <option>Everything</option>
                <option>Spending alerts only</option>
                <option>Goals progress only</option>
                <option>Nothing — just moral support</option>
              </select>
            </Row>
          </>
        )}
      </Section>

      <Section title="Impulse spending">
        <Row label="Friction level">
          <select
            className={inp}
            value={data.friction}
            onChange={(e) => updateData({ friction: e.target.value as any })}
          >
            <option value="gentle">Gentle nudge</option>
            <option value="moderate">Moderate pause</option>
            <option value="firm">Firm block</option>
          </select>
        </Row>
        <Row label={`Threshold: $${data.frictionThreshold}`}>
          <input
            type="range"
            min={10}
            max={500}
            step={5}
            value={data.frictionThreshold}
            onChange={(e) => updateData({ frictionThreshold: Number(e.target.value) })}
            className="w-full accent-primary"
          />
        </Row>
      </Section>

      <Section title="UI preferences">
        <Toggle label="Dark mode" on={dark} onChange={toggleDark} />
        <Toggle label="Dyslexia-friendly font" on={dyslexic} onChange={toggleDyslexic} />
        <Toggle
          label="Simpler UI (Assistive Access)"
          on={data.simplerUI}
          onChange={onToggleSimple}
        />
        <p className="text-xs text-muted-foreground -mt-1">
          High-contrast big-button layout. A 4-digit passcode is required to exit.
        </p>
      </Section>

      <Section title={`⏳ Waiting Room (${waiting.length})`}>
        {waiting.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Nothing here. When you choose "decide tomorrow" on a purchase, it'll show up here.
          </p>
        ) : (
          waiting.map((w) => {
            const hoursLeft = Math.max(0, 24 - (Date.now() - w.addedAt) / 3.6e6);
            return (
              <div
                key={w.id}
                className="flex items-center gap-3 py-3 border-b border-border last:border-0"
              >
                <div className="flex-1">
                  <div className="font-semibold">{w.merchant} — ${w.amount.toFixed(2)}</div>
                  <div className="text-xs text-muted-foreground">
                    {hoursLeft > 0 ? `${hoursLeft.toFixed(1)}h left` : "Ready to decide"}
                  </div>
                </div>
                <button
                  onClick={() => removeWaiting(w.id)}
                  className="px-3 h-9 rounded-full bg-primary text-primary-foreground text-sm font-semibold"
                >
                  Buy it
                </button>
                <button
                  onClick={() => removeWaiting(w.id)}
                  className="px-3 h-9 rounded-full bg-muted text-foreground text-sm font-semibold"
                >
                  Remove
                </button>
              </div>
            );
          })
        )}
      </Section>

      <Section title="Subscriptions">
        <div className="text-sm font-semibold mb-2">
          Monthly total: <span className="text-primary">${totalSubs.toFixed(2)}</span>
        </div>
        {SUBS.map((s) => (
          <div key={s.id} className="flex items-center gap-3 py-2">
            <span className="text-xl">{s.emoji}</span>
            <div className="flex-1">
              <div className="font-semibold">{s.name}</div>
              <div className="text-xs text-muted-foreground">${s.cost.toFixed(2)}/mo</div>
            </div>
            <div className="flex gap-1">
              <button className="px-2 h-8 rounded-lg bg-success/20 text-xs font-semibold">Keep</button>
              <button className="px-2 h-8 rounded-lg bg-warning/20 text-xs font-semibold">Review</button>
              <button className="px-2 h-8 rounded-lg bg-destructive/20 text-xs font-semibold">Cancel</button>
            </div>
          </div>
        ))}
      </Section>

      <Section title="Notifications">
        <Toggle label="Bill due reminders" on={notifs.billReminders} onChange={() => toggleNotif("billReminders")} />
        <Toggle label="Budget check-ins" on={notifs.budgetCheckins} onChange={() => toggleNotif("budgetCheckins")} />
        <Toggle label="Goal milestones" on={notifs.goalMilestones} onChange={() => toggleNotif("goalMilestones")} />
        <Toggle label="Weekly spending summary" on={notifs.weeklySummary} onChange={() => toggleNotif("weeklySummary")} />
      </Section>

      <Section title={`Mood log (${moods.length})`}>
        {moods.length === 0 ? (
          <p className="text-sm text-muted-foreground">No check-ins yet.</p>
        ) : (
          moods.slice(0, 10).map((m, i) => (
            <div key={i} className="flex justify-between py-1.5 text-sm">
              <span className="text-2xl">{m.emoji}</span>
              <span className="text-muted-foreground">
                {new Date(m.at).toLocaleString()}
              </span>
            </div>
          ))
        )}
      </Section>

      <Section title="Co-design tools">
        <p className="text-xs text-muted-foreground mb-3">
          Use this to reset the prototype between co-design participants.
        </p>
        {!resetConfirm ? (
          <button
            onClick={() => setResetConfirm(true)}
            className="w-full h-11 rounded-xl border-2 border-destructive text-destructive font-semibold text-sm"
          >
            Reset all data &amp; restart onboarding
          </button>
        ) : (
          <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/30 space-y-2">
            <p className="text-sm font-semibold">
              This will clear all data and return to the welcome screen. This is meant for resetting between co-design participants.
            </p>
            <div className="flex gap-2">
              <button onClick={handleReset} className="flex-1 h-10 rounded-xl bg-destructive text-destructive-foreground font-bold text-sm">
                Yes, reset
              </button>
              <button onClick={() => setResetConfirm(false)} className="flex-1 h-10 rounded-xl bg-muted font-semibold text-sm">
                Cancel
              </button>
            </div>
          </div>
        )}
      </Section>

      <Section title="About this prototype">
        <p className="text-sm text-muted-foreground">
          MoneyTalk is a research prototype built as part of an HCI study on ADHD and
          financial management at Tufts University. This is not a real financial app —
          all data is simulated for co-design purposes.
        </p>
      </Section>

      {pass === "set" && (
        <PasscodeModal
          mode="set"
          title="Set exit passcode"
          subtitle="You'll need this 4-digit code to leave Simpler UI."
          onSuccess={(code) => {
            setSimplePasscode(code);
            updateData({ simplerUI: true });
            setPass(null);
          }}
          onCancel={() => setPass(null)}
        />
      )}
      {pass === "verify" && (
        <PasscodeModal
          mode="verify"
          title="Enter passcode to exit"
          expected={simplePasscode ?? ""}
          onSuccess={() => {
            updateData({ simplerUI: false });
            setPass(null);
          }}
          onCancel={() => setPass(null)}
        />
      )}
    </div>
  );
}

const inp =
  "w-full h-11 px-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-ring text-sm";

function Section({ title, children }: { title: string; children: any }) {
  return (
    <div className="rounded-2xl p-4 bg-card border border-border">
      <h2 className="font-bold mb-3">{title}</h2>
      <div className="space-y-3">{children}</div>
    </div>
  );
}
function Row({ label, children }: { label: string; children: any }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-medium">{label}</span>
      <div>{children}</div>
    </div>
  );
}
function Toggle({ label, on, onChange }: { label: string; on: boolean; onChange: () => void }) {
  return (
    <div className="flex items-center justify-between min-h-[48px]">
      <span className="text-sm font-medium">{label}</span>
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
