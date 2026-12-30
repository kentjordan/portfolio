import type { ReactNode } from "react";

/** The dark panel both demos sit in, where a project's picture would be. */
export default function DemoPanel({ children }: { children: ReactNode }) {
  return (
    <div className='flex flex-col gap-6 rounded-[clamp(20px,2.2cqw,32px)] bg-night-card p-[clamp(24px,4cqw,56px)] text-paper shadow-[0_0_0_1px_#3a3a3c]'>
      {children}
    </div>
  );
}
