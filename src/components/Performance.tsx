import type { Performance as PerformanceType } from "@/types/dashboard";
import { formatUSD, formatPercent } from "@/lib/formatters";
import Card from "./Card";

interface PerformanceProps {
  performance: PerformanceType;
  showPercentageView: boolean;
}

function pnlColor(value: number): string {
  if (value > 0) return "text-[#10b981]";
  if (value < 0) return "text-[#ef4444]";
  return "text-white";
}

export default function Performance({
  performance,
  showPercentageView,
}: PerformanceProps) {
  const p = performance;

  return (
    <section className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base font-semibold text-white tracking-tight">
          Performance
        </h2>
      </div>
      <p className="text-xs text-[#666] -mt-3 mb-4">
        Trading statistics and profitability metrics
      </p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4">
        <Card>
          <div className="text-xs font-medium text-[#888] mb-1.5 uppercase tracking-wider">
            Total P&L
          </div>
          <div className={`text-[32px] font-semibold mb-1.5 ${pnlColor(p.total_pnl_usd)}`}>
            {showPercentageView
              ? formatPercent(p.total_pnl_percent)
              : formatUSD(p.total_pnl_usd)}
          </div>
          <div className={`text-xs ${pnlColor(p.total_pnl_usd)}`}>
            {showPercentageView
              ? "Realized + Unrealized"
              : `${formatPercent(p.total_pnl_percent)} \u2022 Realized + Unrealized`}
          </div>
        </Card>

        <Card>
          <div className="text-xs font-medium text-[#888] mb-1.5 uppercase tracking-wider">
            Realized P&L
          </div>
          <div className={`text-[26px] font-semibold mb-1.5 ${pnlColor(p.realized_pnl_usd)}`}>
            {showPercentageView
              ? formatPercent(p.realized_pnl_percent)
              : formatUSD(p.realized_pnl_usd)}
          </div>
          <div className="text-xs text-[#666]">From closed positions</div>
        </Card>

        <Card>
          <div className="text-xs font-medium text-[#888] mb-1.5 uppercase tracking-wider">
            Unrealized P&L
          </div>
          <div className={`text-[26px] font-semibold mb-1.5 ${pnlColor(p.unrealized_pnl_usd)}`}>
            {showPercentageView
              ? formatPercent(p.unrealized_pnl_percent)
              : formatUSD(p.unrealized_pnl_usd)}
          </div>
          <div className="text-xs text-[#666]">From open positions</div>
        </Card>

        <Card>
          <div className="text-xs font-medium text-[#888] mb-1.5 uppercase tracking-wider">
            Total Trades
          </div>
          <div className="text-[26px] font-semibold text-white mb-1.5">
            {p.total_trades}
          </div>
          <div className="text-xs text-[#666]">
            {p.winning_trades}W &bull; {p.losing_trades}L
          </div>
        </Card>

        <Card>
          <div className="text-xs font-medium text-[#888] mb-1.5 uppercase tracking-wider">
            Win Rate
          </div>
          <div className="text-[26px] font-semibold text-white mb-1.5">
            {p.win_rate.toFixed(1)}%
          </div>
          <div className="text-xs text-[#666]">
            Percentage of profitable trades
          </div>
        </Card>

        <Card>
          <div className="text-xs font-medium text-[#888] mb-1.5 uppercase tracking-wider">
            Profit Factor
          </div>
          <div className="text-[26px] font-semibold text-white mb-1.5">
            {p.profit_factor.toFixed(2)}
          </div>
          <div className="text-xs text-[#666]">Gross profit / Gross loss</div>
        </Card>

        <Card>
          <div className="text-xs font-medium text-[#888] mb-1.5 uppercase tracking-wider">
            Avg Win
          </div>
          <div className="text-[26px] font-semibold text-[#10b981] mb-1.5">
            {showPercentageView
              ? `+${p.avg_win_pct.toFixed(2)}%`
              : formatUSD(p.avg_win)}
          </div>
          <div className="text-xs text-[#666]">
            {showPercentageView
              ? "Per winning trade"
              : `+${p.avg_win_pct.toFixed(2)}% per winner`}
          </div>
        </Card>

        <Card>
          <div className="text-xs font-medium text-[#888] mb-1.5 uppercase tracking-wider">
            Avg Loss
          </div>
          <div className="text-[26px] font-semibold text-[#ef4444] mb-1.5">
            {showPercentageView
              ? `${p.avg_loss_pct.toFixed(2)}%`
              : formatUSD(p.avg_loss)}
          </div>
          <div className="text-xs text-[#666]">
            {showPercentageView
              ? "Per losing trade"
              : `${p.avg_loss_pct.toFixed(2)}% per loser`}
          </div>
        </Card>
      </div>
    </section>
  );
}
