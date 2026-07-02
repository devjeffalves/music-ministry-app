import React from "react";

interface AnnouncementModalProps {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
}

const AnnouncementModal: React.FC<AnnouncementModalProps> = ({
    isOpen,
    onClose,
    children,
}) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="glass-effect rounded-xl p-6 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto border border-slate-600/50 shadow-2xl">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-white">Novo Aviso</h3>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-white text-2xl transition-colors"
                    >
                        ×
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
};

export default AnnouncementModal;
