import type { SignalCandidate } from "@/types/dashboard";
import { formatUSD } from "@/lib/formatters";

interface CandidatesTableProps {
  candidates: SignalCandidate[];
}

export default function CandidatesTable({ candidates }: CandidatesTableProps) {
  return (
    <section className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base font-semibold text-white tracking-tight">
          Signal Candidates
        </h2>
      </div>
      <p className="text-xs text-[#666] -mt-3 mb-4">
        Real-time signals tracked every 5 minutes (5min, 15min, 1hr intervals)
      </p>
      <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-xl overflow-hidden">
        <table className="w-full border-collapse">
          <thead className="bg-[rgba(255,255,255,0.03)]">
            <tr>
              {["Token", "Price", "Volume (24h)", "Holders", "Signals", "Score"].map(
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
            {candidates.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="text-center text-[#666] py-8 text-[13px]"
                >
                  No signal candidates
                </td>
              </tr>
            ) : (
              candidates.map((c) => (
                <tr
                  key={c.token}
                  className="hover:bg-[rgba(255,255,255,0.02)]"
                >
                  <td className="px-[18px] py-3.5 text-[13px] border-b border-[rgba(255,255,255,0.04)]">
                    <strong className="text-[#F008ED]">{c.token}</strong>
                  </td>
                  <td className="px-[18px] py-3.5 text-[13px] border-b border-[rgba(255,255,255,0.04)]">
                    ${c.price_usd.toFixed(6)}
                  </td>
                  <td className="px-[18px] py-3.5 text-[13px] border-b border-[rgba(255,255,255,0.04)]">
                    {formatUSD(c.volume_24h)}
                  </td>
                  <td className="px-[18px] py-3.5 text-[13px] border-b border-[rgba(255,255,255,0.04)]">
                    {c.holders > 0 ? c.holders.toLocaleString() : "N/A"}
                  </td>
                  <td className="px-[18px] py-3.5 text-[11px] text-[#888] border-b border-[rgba(255,255,255,0.04)]">
                    {c.signals.join(", ")}
                  </td>
                  <td className="px-[18px] py-3.5 text-[13px] border-b border-[rgba(255,255,255,0.04)]">
                    <span className="inline-block w-10 bg-[rgba(240,8,237,0.15)] rounded-md py-1 px-2 text-center font-semibold text-xs">
                      {c.signal_count}/3
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
