interface ModalProps {
  title: string;
  children: React.ReactNode;
  onCancel: () => void;
  onConfirm: () => void;
  confirmLabel?: string;
}

export default function Modal({
  title,
  children,
  onCancel,
  onConfirm,
  confirmLabel = "Confirm",
}: ModalProps) {
  return (
    <div className="fixed inset-0 bg-[rgba(0,0,0,0.85)] backdrop-blur-sm flex items-center justify-center z-[2000]">
      <div className="bg-[#151515] border border-[rgba(255,255,255,0.08)] rounded-2xl p-8 max-w-[420px] w-[90%] shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
        <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
        <div className="text-sm text-[#999] leading-relaxed">{children}</div>
        <div className="flex gap-3 mt-6">
          <button
            onClick={onCancel}
            className="flex-1 py-3 px-6 bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.08)] text-white rounded-lg text-sm font-medium cursor-pointer transition-all hover:bg-[rgba(255,255,255,0.1)]"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 px-6 bg-[#ef4444] text-white rounded-lg text-sm font-semibold cursor-pointer transition-all hover:bg-[#dc2626] hover:-translate-y-px"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
