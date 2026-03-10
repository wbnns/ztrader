import type { Risk } from "@/types/dashboard";
import { formatUSD } from "@/lib/formatters";
import Card from "./Card";
import ProgressBar from "./ProgressBar";
import MetricRow from "./MetricRow";

interface RiskManagementProps {
  risk: Risk;
  zoraPrice: number;
  showPercentageView: boolean;
}

export default function RiskManagement({
  risk,
  zoraPrice,
  showPercentageView,
}: RiskManagementProps) {
  return (
    <section className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base font-semibold text-white tracking-tight">
          Risk Management
        </h2>
      </div>
      <p className="text-xs text-[#666] -mt-3 mb-4">
        Position exposure, risk parameters, and trading model
      </p>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4 mb-4">
        <Card>
          <div className="text-xs font-medium text-[#888] mb-1.5 uppercase tracking-wider">
            Total Exposure
          </div>
          <div className="text-[26px] font-semibold text-white mb-1.5">
            {showPercentageView
              ? `${risk.exposure_percent.toFixed(1)}%`
              : formatUSD(risk.total_exposure_usd)}
          </div>
          <div className="text-xs text-[#666]">
            {showPercentageView
              ? "of capital"
              : `${risk.exposure_percent.toFixed(1)}% of capital`}
          </div>
          <ProgressBar percent={risk.exposure_percent} />
        </Card>

        <Card>
          <div className="text-xs font-medium text-[#888] mb-1.5 uppercase tracking-wider">
            Active Positions
          </div>
          <div className="text-[26px] font-semibold text-white mb-1.5">
            {risk.active_positions} / {risk.max_positions}
          </div>
          <div className="text-xs text-[#666]">
            {risk.max_positions - risk.active_positions} positions available
          </div>
          <ProgressBar
            percent={(risk.active_positions / risk.max_positions) * 100}
          />
        </Card>

        <Card>
          <div className="text-xs font-medium text-[#888] mb-1.5 uppercase tracking-wider">
            Trading Model
          </div>
          <div className="text-[26px] font-semibold text-white mb-1.5">
            Delta Neutral
          </div>
          <div className="text-xs text-[#666]">
            USDC &harr; ZORA &harr; Creator Token
          </div>
          <div className="mt-3 text-[13px] text-white/50">
            ZORA used only as routing currency during trades. No exposure to ZORA
            price volatility.
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
        <Card>
          <div className="text-xs font-medium text-[#888] mb-1.5 uppercase tracking-wider">
            Position Risk Parameters
          </div>
          <MetricRow
            label="Stop Loss per Position"
            value={`-${risk.position_stop_loss_pct}%`}
            valueColor="text-[#ef4444]"
          />
          <MetricRow
            label="Min Hold Time"
            value={`${risk.min_hold_hours}h (prevent whipsaws)`}
            valueColor="text-[#10b981]"
          />
          <MetricRow
            label="Trailing Stop"
            value={`Active immediately, -${risk.trailing_stop_distance_pct}% trail`}
          />
          <MetricRow
            label="Max Hold Time"
            value={`${risk.max_hold_hours}h (losers only, winners run)`}
          />
          <MetricRow
            label="Slippage Limits"
            value={`Entry: ${risk.slippage_entry_pct}% \u2022 Stop: ${risk.slippage_stop_pct}% \u2022 Manual: ${risk.slippage_manual_pct}%`}
            valueSize="text-xs"
          />
          <div className="flex justify-between items-center mt-3 pt-3 border-t border-[rgba(255,255,255,0.05)]">
            <span className="text-[11px] text-[#10b981]">
              Strategy Updates Active
            </span>
            <span className="text-[11px] text-[#888] font-semibold">
              3-signals blocked &bull; Vol+Holders preferred
            </span>
          </div>
        </Card>

        <Card>
          <div className="text-xs font-medium text-[#888] mb-1.5 uppercase tracking-wider">
            Routing Currency
          </div>
          <MetricRow
            label="Current ZORA Price"
            value={`$${zoraPrice.toFixed(4)}`}
          />
          <MetricRow label="Network" value="Base" />
          <MetricRow label="DEX" value="Uniswap V4" />
        </Card>
      </div>
    </section>
  );
}
