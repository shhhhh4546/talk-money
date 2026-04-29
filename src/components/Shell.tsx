import { ReactNode } from "react";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-background text-foreground flex justify-center">
      <div className="w-full max-w-[460px] min-h-screen flex flex-col relative shadow-xl shadow-black/5">
        {children}
      </div>
    </div>
  );
}
