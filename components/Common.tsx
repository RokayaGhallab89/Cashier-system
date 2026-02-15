import React, { useEffect } from 'react';
import { X, AlertTriangle, CheckCircle, Info, AlertCircle } from 'lucide-react';
import { Toast } from '../types';

// --- Empty State ---
interface EmptyStateProps {
  icon: any;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export const EmptyState = ({ icon: Icon, title, description, action }: EmptyStateProps) => (
  <div className="h-full flex flex-col items-center justify-center text-center p-8 animate-in fade-in zoom-in duration-300">
    <div className="w-20 h-20 bg-gray-50 dark:bg-dark-bg rounded-full flex items-center justify-center mb-6">
      <Icon size={40} className="text-gray-400 dark:text-gray-500" />
    </div>
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
    <p className="text-gray-500 dark:text-gray-400 max-w-sm mb-6">{description}</p>
    {action && (
      <button 
        onClick={action.onClick}
        className="px-6 py-2.5 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/20"
      >
        {action.label}
      </button>
    )}
  </div>
);

// --- Skeleton Loader ---
export const LoadingSkeleton = ({ count = 1, height = "h-16", className = "" }: { count?: number, height?: string, className?: string }) => (
  <div className={`space-y-4 ${className}`}>
    {[...Array(count)].map((_, i) => (
      <div key={i} className={`bg-gray-100 dark:bg-dark-surface rounded-xl animate-pulse ${height}`} />
    ))}
  </div>
);

// --- Confirmation Modal ---
interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  isDestructive?: boolean;
}

export const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message, confirmText = "Confirm", isDestructive = false }: ConfirmModalProps) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-dark-surface w-full max-w-sm rounded-2xl p-6 shadow-2xl scale-100 animate-in zoom-in-95 duration-200">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${isDestructive ? 'bg-red-100 text-red-600' : 'bg-primary-100 text-primary-600'}`}>
          <AlertTriangle size={24} />
        </div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
        <p className="text-gray-500 dark:text-gray-400 mb-6">{message}</p>
        <div className="flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 py-2.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={() => { onConfirm(); onClose(); }}
            className={`flex-1 py-2.5 text-white rounded-xl font-medium transition-colors ${isDestructive ? 'bg-red-600 hover:bg-red-700' : 'bg-primary-600 hover:bg-primary-700'}`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Toast Notification ---
export const ToastItem = ({ toast, onClose }: { toast: Toast; onClose: (id: string) => void }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(toast.id);
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast.id, onClose]);

  const icons = {
    success: <CheckCircle size={20} className="text-green-500" />,
    error: <AlertCircle size={20} className="text-red-500" />,
    warning: <AlertTriangle size={20} className="text-orange-500" />,
    info: <Info size={20} className="text-blue-500" />,
  };

  const borders = {
    success: 'border-l-4 border-l-green-500',
    error: 'border-l-4 border-l-red-500',
    warning: 'border-l-4 border-l-orange-500',
    info: 'border-l-4 border-l-blue-500',
  };

  return (
    <div className={`flex items-center gap-3 p-4 bg-white dark:bg-dark-surface shadow-lg rounded-r-xl rounded-l-sm border border-gray-100 dark:border-dark-border ${borders[toast.type]} min-w-[300px] animate-in slide-in-from-right duration-300`}>
      {icons[toast.type]}
      <p className="flex-1 text-sm font-medium text-gray-800 dark:text-white">{toast.message}</p>
      <button onClick={() => onClose(toast.id)} className="text-gray-400 hover:text-gray-600">
        <X size={16} />
      </button>
    </div>
  );
};