import type { Account } from "@/types/dashboard";
import { formatUSD } from "@/lib/formatters";
import Card from "./Card";
import StatusBadge from "./StatusBadge";

interface AccountStatusProps {
  account: Account;
  mode: "paper" | "live";
  visible: boolean;
}

export default function AccountStatus({
  account,
  mode,
  visible,
}: AccountStatusProps) {
  if (!visible) return null;

  return (
    <section className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base font-semibold text-white tracking-tight">
          Account Status
        </h2>
      </div>
      <p className="text-xs text-[#666] -mt-3 mb-4">
        Available balance and capital allocation
      </p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
        <Card>
          <div className="text-xs font-medium text-[#888] mb-1.5 uppercase tracking-wider">
            Trading Mode
          </div>
          <div className="text-[26px] font-semibold text-white mb-1.5">
            <StatusBadge variant={mode === "live" ? "live" : "paper"}>
              {mode === "live" ? "LIVE MODE" : "Paper Mode"}
            </StatusBadge>
          </div>
          <div
            className={`text-xs ${mode === "live" ? "text-[#ff4444]" : "text-[#666]"}`}
          >
            {mode === "live"
              ? "Real money at risk"
              : "Simulation \u2022 No real funds at risk"}
          </div>
        </Card>

        <Card>
          <div className="text-xs font-medium text-[#888] mb-1.5 uppercase tracking-wider">
            USDC Reserve
          </div>
          <div className="text-[26px] font-semibold text-white mb-1.5">
            {formatUSD(account.usdc_reserve)}
          </div>
          <div className="text-xs text-[#666]">Available for trading</div>
        </Card>

        <Card>
          <div className="text-xs font-medium text-[#888] mb-1.5 uppercase tracking-wider">
            In Positions
          </div>
          <div className="text-[26px] font-semibold text-white mb-1.5">
            {formatUSD(account.in_positions_usdc)}
          </div>
          <div className="text-xs text-[#666]">Currently invested</div>
        </Card>

        <Card>
          <div className="text-xs font-medium text-[#888] mb-1.5 uppercase tracking-wider">
            Total Capital
          </div>
          <div className="text-[26px] font-semibold text-white mb-1.5">
            {formatUSD(account.total_capital_usd)}
          </div>
          <div className="text-xs text-[#666]">
            <span>ETH: {account.eth_balance.toFixed(4)}</span>
            <span className="ml-2 opacity-60">
              ZORA: ${account.zora_price.toFixed(4)}
            </span>
          </div>
        </Card>
      </div>
    </section>
  );
}
