export default function PageHeader() {
  return (
    <div className="mb-8">
      <h1 className="text-[28px] font-semibold text-white mb-1.5 tracking-tight">
        Trading Dashboard
      </h1>
      <p className="text-[#666] text-[13px] font-normal">
        <span className="inline-block w-1.5 h-1.5 bg-[#10b981] rounded-full mr-2 animate-[pulse-dot_2s_ease-in-out_infinite]" />
        Live monitoring
      </p>
    </div>
  );
}
