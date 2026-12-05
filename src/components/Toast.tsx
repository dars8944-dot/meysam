import React from 'react';
import { useApp } from '../context/AppContext';

export const Toast: React.FC = () => {
  const { toast } = useApp();
  if (!toast.visible) return null;

  const iconName =
    toast.type === 'error' ? 'error' : toast.type === 'info' ? 'info' : 'check_circle';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 bg-inverse-surface text-inverse-on-surface px-4 py-3 rounded-xl shadow-lg text-body-sm transition-all duration-200"
    >
      <span className="material-symbols-outlined text-inverse-primary text-[20px]">
        {iconName}
      </span>
      <span>{toast.message}</span>
    </div>
  );
};
