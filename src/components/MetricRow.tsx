interface MetricRowProps {
  label: string;
  value: string;
  valueColor?: string;
  labelSize?: string;
  valueSize?: string;
}

export default function MetricRow({
  label,
  value,
  valueColor = "text-white",
  labelSize = "text-[13px]",
  valueSize = "text-[13px]",
}: MetricRowProps) {
  return (
    <div className="flex justify-between items-center py-2.5 border-b border-[rgba(255,255,255,0.04)] last:border-b-0">
      <span className={`${labelSize} text-[#888]`}>{label}</span>
      <span className={`${valueSize} font-semibold ${valueColor}`}>
        {value}
      </span>
    </div>
  );
}
