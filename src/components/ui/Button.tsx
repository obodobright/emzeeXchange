import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
  isLoading?: boolean;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-semibold shadow-glow hover:brightness-110 hover:shadow-[0_0_32px_-4px_rgba(34,211,238,0.35)] active:scale-[0.98]",
  secondary:
    "bg-surface-elevated text-slate-100 border border-surface-border hover:border-cyan-500/40 hover:bg-slate-800/80 active:scale-[0.98]",
  ghost: "text-slate-300 hover:text-white hover:bg-white/5 active:scale-[0.98]",
};

export function Button({
  children,
  variant = "primary",
  isLoading,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
          <span>Please wait</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
