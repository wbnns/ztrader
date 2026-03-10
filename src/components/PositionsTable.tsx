"use client";

import type { Position } from "@/types/dashboard";
import { formatUSD } from "@/lib/formatters";
import StatusBadge from "./StatusBadge";

interface PositionsTableProps {
  positions: Position[];
  onClosePosition: (tradeId: number, token: string) => void;
}

export default function PositionsTable({
  positions,
  onClosePosition,
}: PositionsTableProps) {
  return (
    <section className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base font-semibold text-white tracking-tight">
          Active Positions
        </h2>
      </div>
      <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-xl overflow-hidden">
        <table className="w-full border-collapse">
          <thead className="bg-[rgba(255,255,255,0.03)]">
            <tr>
              {["Token", "Size", "Entry", "Current", "P&L", "Duration", "Status", "Actions"].map(
                (h) => (
                  <th
                    key={h}
                    className="text-left px-[18px] py-3.5 text-[11px] font-semibold text-[#888] uppercase tracking-wider border-b border-[rgba(255,255,255,0.06)]"
                  >
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {positions.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="text-center text-[#666] py-8 text-[13px]"
                >
                  No active positions
                </td>
              </tr>
            ) : (
              positions.map((p) => {
                const pnlClass =
                  p.pnl_usd > 0
                    ? "text-[#10b981]"
                    : p.pnl_usd < 0
                      ? "text-[#ef4444]"
                      : "";

                return (
                  <tr
                    key={p.trade_id}
                    className="hover:bg-[rgba(255,255,255,0.02)]"
                  >
                    <td className="px-[18px] py-3.5 text-[13px] border-b border-[rgba(255,255,255,0.04)]">
                      <strong className="text-[#F008ED]">{p.token}</strong>
                    </td>
                    <td className="px-[18px] py-3.5 text-[13px] border-b border-[rgba(255,255,255,0.04)]">
                      {p.size_tokens.toLocaleString()}{" "}
                      <span className="text-[11px] text-[#666]">
                        ({formatUSD(p.current_value_usd)})
                      </span>
                    </td>
                    <td className="px-[18px] py-3.5 text-[13px] border-b border-[rgba(255,255,255,0.04)]">
                      {p.entry_price_zora.toFixed(6)}
                    </td>
                    <td className="px-[18px] py-3.5 text-[13px] border-b border-[rgba(255,255,255,0.04)]">
                      {p.current_price_zora.toFixed(6)}
                    </td>
                    <td
                      className={`px-[18px] py-3.5 text-[13px] border-b border-[rgba(255,255,255,0.04)] ${pnlClass}`}
                    >
                      {formatUSD(p.pnl_usd)} ({p.pnl_percent >= 0 ? "+" : ""}
                      {p.pnl_percent.toFixed(1)}%)
                    </td>
                    <td className="px-[18px] py-3.5 text-[13px] border-b border-[rgba(255,255,255,0.04)]">
                      {p.duration}
                    </td>
                    <td className="px-[18px] py-3.5 text-[13px] border-b border-[rgba(255,255,255,0.04)]">
                      <StatusBadge variant="active">Active</StatusBadge>
                    </td>
                    <td className="px-[18px] py-3.5 text-[13px] border-b border-[rgba(255,255,255,0.04)]">
                      <button
                        onClick={() => onClosePosition(p.trade_id, p.token)}
                        className="px-3 py-1.5 bg-[rgba(239,68,68,0.1)] border border-[rgba(239,68,68,0.2)] text-[#ef4444] rounded-md text-xs font-semibold tracking-wide cursor-pointer transition-all hover:bg-[rgba(239,68,68,0.15)] hover:border-[rgba(239,68,68,0.3)]"
                      >
                        Close
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
