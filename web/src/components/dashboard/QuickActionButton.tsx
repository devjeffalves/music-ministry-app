import React, { ReactNode } from "react";

interface QuickActionButtonProps {
    icon: ReactNode;
    label: string;
    gradient: string;
    onClick: () => void;
}

const QuickActionButton: React.FC<QuickActionButtonProps> = ({
    icon,
    label,
    gradient,
    onClick,
}) => (
    <button
        onClick={onClick}
        className={`${gradient} text-white p-2 rounded-xl hover:opacity-90 transition-all shadow-lg flex flex-col items-center gap-2`}
    >
        <div className="text-2xl">{icon}</div>
        <div className="font-medium">{label}</div>
    </button>
);

export default QuickActionButton;

