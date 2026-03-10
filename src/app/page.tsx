"use client";

import { useState } from "react";
import { mockData } from "@/data/mockData";
import Header from "@/components/Header";
import PageHeader from "@/components/PageHeader";
import AccountStatus from "@/components/AccountStatus";
import Performance from "@/components/Performance";
import RiskManagement from "@/components/RiskManagement";
import PositionsTable from "@/components/PositionsTable";
import CandidatesTable from "@/components/CandidatesTable";
import Modal from "@/components/Modal";

export default function Dashboard() {
  const [showPercentageView, setShowPercentageView] = useState(false);
  const [closeModal, setCloseModal] = useState<{
    type: "single" | "all";
    tradeId?: number;
    token?: string;
  } | null>(null);

  const data = mockData;

  function handleClosePosition(tradeId: number, token: string) {
    setCloseModal({ type: "single", tradeId, token });
  }

  function handleCloseAll() {
    setCloseModal({ type: "all" });
  }

  function handleConfirmClose() {
    setCloseModal(null);
  }

  return (
    <>
      <Header
        showPercentageView={showPercentageView}
        onToggleView={() => setShowPercentageView(!showPercentageView)}
        hasPositions={data.positions.length > 0}
        onCloseAll={handleCloseAll}
      />

      {closeModal && (
        <Modal
          title={
            closeModal.type === "all"
              ? "Close All Positions?"
              : `Close ${closeModal.token}?`
          }
          onCancel={() => setCloseModal(null)}
          onConfirm={handleConfirmClose}
          confirmLabel={closeModal.type === "all" ? "Close All" : "Close"}
        >
          {closeModal.type === "all" ? (
            <>
              <p className="mb-2">
                This will close all {data.positions.length} open positions at
                current market prices.
              </p>
              <p className="text-[#ef4444] mt-3 font-medium">
                This action cannot be undone.
              </p>
            </>
          ) : (
            <>
              <p className="mb-2">
                Close position for{" "}
                <strong className="text-white">{closeModal.token}</strong> at
                current market price?
              </p>
              <p className="text-[#ef4444] mt-3 font-medium">
                This action cannot be undone.
              </p>
            </>
          )}
        </Modal>
      )}

      <div className="max-w-[1600px] mx-auto px-8 pt-[72px] pb-10">
        <PageHeader />

        <AccountStatus
          account={data.account}
          mode={data.mode}
          visible={!showPercentageView}
        />

        <Performance
          performance={data.performance}
          showPercentageView={showPercentageView}
        />

        <RiskManagement
          risk={data.risk}
          zoraPrice={data.account.zora_price}
          showPercentageView={showPercentageView}
        />

        <PositionsTable
          positions={data.positions}
          onClosePosition={handleClosePosition}
        />

        <CandidatesTable candidates={data.candidates} />
      </div>
    </>
  );
}
