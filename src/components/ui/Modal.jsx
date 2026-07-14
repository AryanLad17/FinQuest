import { useEffect } from "react";

export default function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Panel */}
      <div className="relative z-10 w-full max-w-md bg-vault-surface/95 backdrop-blur-2xl
                      border border-white/10 rounded-3xl rounded-b-none md:rounded-3xl p-6
                      shadow-2xl animate-slide-up">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-white font-adult text-lg">{title}</h2>
          <button
            onClick={onClose}
            className="text-white/40 hover:text-white text-xl transition-colors"
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
