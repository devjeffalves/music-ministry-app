import React, { ReactNode, useEffect } from "react";

interface ScheduleModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children?: ReactNode;
    id?: string;
}

const ScheduleModal: React.FC<ScheduleModalProps> = ({ isOpen, onClose, title, children, id = "escala-modal" }) => {
    // Fecha o modal com ESC
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", handleKey);
        return () => document.removeEventListener("keydown", handleKey);
    }, [onClose]);

    if (!isOpen) return null;

    return (
        <div
            id={id}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
            aria-modal="true"
            role="dialog"
            onMouseDown={(e) => {
                // fechar ao clicar fora do conteúdo
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="glass-effect rounded-xl p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto border border-slate-600/50 shadow-2xl">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-white">{title ?? "Nova Escala"}</h3>
                    <button
                        onClick={onClose}
                        aria-label="Fechar modal"
                        className="text-slate-400 hover:text-white text-2xl transition-colors"
                        type="button"
                    >
                        ×
                    </button>
                </div>

                <div className="pt-1">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default ScheduleModal;
