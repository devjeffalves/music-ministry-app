import React from "react";

export function Input({ label, type = "text", id, required = false, className = "", ...props }) {
    return (
        <div className="mb-4">
            {label && <label htmlFor={id} className="block text-sm font-medium text-slate-300 mb-2">{label}</label>}
            <input
                type={type}
                id={id}
                required={required}
                className={`w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-violet-500 focus:border-transparent ${className}`}
                {...props}
            />
        </div>
    );
}

export function Select({ label, id, required = false, children, className = "", ...props }) {
    return (
        <div className="mb-4">
            {label && <label htmlFor={id} className="block text-sm font-medium text-slate-300 mb-2">{label}</label>}
            <select
                id={id}
                required={required}
                className={`w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-violet-500 focus:border-transparent ${className}`}
                {...props}
            >
                {children}
            </select>
        </div>
    );
}
