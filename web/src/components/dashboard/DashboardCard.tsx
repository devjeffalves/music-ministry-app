import React, { ReactNode } from "react";
import { useNavigate } from "react-router-dom";

interface DashboardCardProps {
    icon: ReactNode; // Agora aceita componentes React
    value: string;
    label: string;
    color: string;
    border: string;
    route: string;
    subText?: string;
}

const DashboardCard: React.FC<DashboardCardProps> = ({
    icon,
    value,
    label,
    color,
    border,
    route,
    subText,
}) => {
    const navigate = useNavigate();

    return (
        <div
            onClick={() => navigate(route)}
            className={`glass-effect rounded-xl p-4 border ${border} hover:border-opacity-60 transition-all cursor-pointer`}
        >
            <div className="flex items-center justify-between">
                <div className="text-3xl">{icon}</div>
                <div className="text-right">
                    <div className={`text-2xl font-bold ${color}`}>{value}</div>
                    <div className="text-sm text-slate-300">{label}</div>
                </div>
            </div>
            {subText && <div className="text-sm text-slate-300 mt-2">{subText}</div>}
        </div>
    );
};

export default DashboardCard;
