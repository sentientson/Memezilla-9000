
import React from 'react';

interface RetroButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

const RetroButton: React.FC<RetroButtonProps> = ({ children, onClick, className = "", disabled = false }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        px-4 py-1 
        bg-[#c0c0c0] 
        text-black 
        active:border-inset retro-border
        active:translate-y-[1px]
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      style={{ boxShadow: 'inset 1px 1px #dfdfdf, 1px 1px #000000' }}
    >
      {children}
    </button>
  );
};

export default RetroButton;
