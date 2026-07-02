import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  text?: string;
  className?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ text = 'Carregando...', className = '' }) => {
  return (
    <div className={`flex flex-col items-center justify-center p-6 gap-3 ${className}`}>
      <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
      <span className="text-sm font-medium text-slate-400 animate-pulse">{text}</span>
    </div>
  );
};

export default LoadingSpinner;
