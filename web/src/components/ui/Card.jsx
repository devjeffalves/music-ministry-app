import React from "react";

export default function Card({ title, value, icon, gradient = "from-violet-600 to-purple-600", onClick }) {
    return (
        <div
            onClick={onClick}
            className={`glass-effect rounded-xl p-6 border border-slate-600/50 shadow-2xl cursor-pointer hover:shadow-glow transition-all`}
            style={{ background: "rgba(255,255,255,0.1)" }}
        >
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-slate-300">{title}</p>
                    <p className="text-2xl font-bold text-white">{value}</p>
                </div>
                <div className={`text-3xl`} style={{ background: `linear-gradient(to right, ${gradient})`, WebkitBackgroundClip: "text", color: "transparent" }}>
                    {icon}
                </div>
            </div>
        </div>
    );
}
