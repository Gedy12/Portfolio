import React, { useEffect } from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { ToastMessage } from '../types';

interface ToastProps {
  toast: ToastMessage | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onClose }) => {
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-white dark:bg-[#0D1B2A] text-slate-900 dark:text-[#E2E8F0] border border-slate-200 dark:border-[#1E3347] backdrop-blur-md px-4 py-3 rounded-xl shadow-xl transition-all">
      {toast.type === 'info' ? (
        <Info className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0" />
      ) : (
        <CheckCircle2 className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0" />
      )}
      <div>
        <p className="text-sm font-semibold text-slate-900 dark:text-[#E2E8F0]">{toast.title}</p>
        {toast.message && (
          <p className="text-xs text-slate-600 dark:text-[#94A3B8] mt-0.5">{toast.message}</p>
        )}
      </div>
      <button
        onClick={onClose}
        className="ml-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
