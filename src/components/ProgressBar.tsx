type Variant = "default" | "danger" | "success";

const fillStyles: Record<Variant, string> = {
  default: "bg-linear-to-r from-[#F008ED] to-[#ff66f5]",
  danger: "bg-linear-to-r from-[#ef4444] to-[#f87171]",
  success: "bg-linear-to-r from-[#10b981] to-[#34d399]",
};

interface ProgressBarProps {
  percent: number;
  variant?: Variant;
}

export default function ProgressBar({
  percent,
  variant = "default",
}: ProgressBarProps) {
  return (
    <div className="w-full h-2 bg-[rgba(255,255,255,0.05)] rounded overflow-hidden mt-2">
      <div
        className={`h-full rounded transition-all duration-300 ${fillStyles[variant]}`}
        style={{ width: `${Math.min(percent, 100)}%` }}
      />
    </div>
  );
}
