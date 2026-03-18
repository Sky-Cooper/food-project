type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "soft";
};

export default function PillButton({ variant = "primary", className = "", ...props }: Props) {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition active:scale-[0.98]";
  const styles =
    variant === "primary"
      ? "bg-orange-500 text-white shadow-[0_12px_30px_rgba(255,120,60,.35)] hover:bg-orange-600"
      : "bg-white/70 text-zinc-900 ring-1 ring-black/5 hover:bg-white";

  return <button {...props} className={`${base} ${styles} ${className}`} />;
}
