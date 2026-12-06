import React from 'react';
import { useApp } from '../context/AppContext';

export const ToastBanner: React.FC = () => {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-20 right-4 sm:right-6 z-50 max-w-[calc(100vw-2rem)] px-4 py-3 rounded-xl glass-dark text-light-on-primary font-label text-label-lg flex items-center gap-2 shadow-xl animate-modal-in"
    >
      <span
        className="material-symbols-outlined text-title-md text-leaf-green"
        aria-hidden="true"
      >
        check_circle
      </span>
      <span>{toastMessage}</span>
    </div>
  );
};
