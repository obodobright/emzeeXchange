import type { HTMLAttributes, ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function Card({ children, className = "", ...props }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-surface-border bg-surface-elevated/60 p-6 shadow-card backdrop-blur-sm transition-all duration-300 hover:border-slate-600/40 hover:shadow-[0_8px_40px_-12px_rgba(0,0,0,0.5)] ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
