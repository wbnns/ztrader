type Variant = "paper" | "live" | "active" | "warning" | "danger";

const variantStyles: Record<Variant, string> = {
  paper:
    "bg-[rgba(240,8,237,0.1)] text-[#F008ED] border border-[rgba(240,8,237,0.2)]",
  live: "bg-[rgba(239,68,68,0.15)] text-[#ff4444] border border-[rgba(239,68,68,0.3)]",
  active:
    "bg-[rgba(16,185,129,0.1)] text-[#10b981] border border-[rgba(16,185,129,0.2)]",
  warning:
    "bg-[rgba(245,158,11,0.1)] text-[#f59e0b] border border-[rgba(245,158,11,0.2)]",
  danger:
    "bg-[rgba(239,68,68,0.1)] text-[#ef4444] border border-[rgba(239,68,68,0.2)]",
};

interface StatusBadgeProps {
  variant: Variant;
  children: React.ReactNode;
}

export default function StatusBadge({ variant, children }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold tracking-wide ${variantStyles[variant]}`}
    >
      {children}
    </span>
  );
}
