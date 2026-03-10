"use client";

interface HeaderProps {
  showPercentageView: boolean;
  onToggleView: () => void;
  hasPositions: boolean;
  onCloseAll: () => void;
}

export default function Header({
  showPercentageView,
  onToggleView,
  hasPositions,
  onCloseAll,
}: HeaderProps) {
  return (
    <div className="fixed top-0 left-0 right-0 bg-[rgba(10,10,10,0.95)] backdrop-blur-[20px] border-b border-[rgba(255,255,255,0.06)] px-8 py-3.5 z-[1000] flex justify-between items-center">
      <div className="text-[30px] font-extrabold bg-linear-to-br from-white/100 via-white/100 to-[#adadad] bg-clip-text text-transparent tracking-tight">
        zTrader
      </div>
      <div className="flex gap-4 items-center">
        {hasPositions && (
          <button
            onClick={onCloseAll}
            className="bg-[rgba(239,68,68,0.1)] border border-[rgba(239,68,68,0.2)] text-[#ef4444] px-[18px] py-2 rounded-lg text-[13px] font-medium cursor-pointer transition-all hover:bg-[rgba(239,68,68,0.15)] hover:border-[rgba(239,68,68,0.3)] h-9 inline-flex items-center"
          >
            Close All Positions
          </button>
        )}
        <button
          onClick={onToggleView}
          title="Toggle percentage view"
          className={`border rounded-lg text-[13px] font-medium cursor-pointer transition-all w-9 h-9 inline-flex items-center justify-center ${
            showPercentageView
              ? "bg-[rgba(240,8,237,0.1)] border-[rgba(240,8,237,0.3)] text-[#F008ED]"
              : "bg-[rgba(255,255,255,0.06)] border-[rgba(255,255,255,0.1)] text-[#e0e0e0] hover:bg-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.15)]"
          }`}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>
        <button
          className="bg-[rgba(240,8,237,0.08)] border border-[rgba(240,8,237,0.2)] text-[#F008ED] px-[18px] py-2 rounded-lg text-[13px] font-medium cursor-pointer transition-all hover:bg-[rgba(240,8,237,0.12)] hover:border-[rgba(240,8,237,0.3)] h-9 inline-flex items-center"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
