import React from 'react';
import { X } from 'lucide-react';

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  side?: 'left' | 'right';
}

export function Drawer({ open, onClose, children, side = 'left' }: DrawerProps) {
  if (!open) return null;

  const sideClass = side === 'left' ? 'left-0' : 'right-0';

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm lg:hidden"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div
        className={`fixed top-0 ${sideClass} z-40 h-full w-72 overflow-y-auto bg-slate-950 lg:hidden shadow-xl`}
      >
        <div className="flex items-center justify-between p-4 border-b border-slate-800">
          <span className="text-sm font-semibold text-white">Panel</span>
          <button
            onClick={onClose}
            className="rounded-lg p-1 hover:bg-slate-800 transition"
            aria-label="Cerrar panel"
          >
            <X size={18} className="text-slate-400" />
          </button>
        </div>
        <div className="p-4">
          {children}
        </div>
      </div>
    </>
  );
}
