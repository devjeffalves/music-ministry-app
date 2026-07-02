// src/components/ui/Button.tsx
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  gradient?: string; // Tailwind gradient classes, ex: "from-violet-600 to-purple-600"
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ gradient, children, className = "", ...props }) => {
  const gradientClass = gradient
    ? `bg-gradient-to-r ${gradient} text-white`
    : "bg-slate-700 text-white";

  return (
    <button
      {...props}
      className={`${gradientClass} ${className} transition-all duration-300 focus:outline-none`}
    >
      {children}
    </button>
  );
};

export default Button;
