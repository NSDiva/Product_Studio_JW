import React, { useEffect, useState } from 'react';
import { CheckCircle, AlertTriangle } from 'lucide-react';

export interface ToastProps {
    message: string;
    visible: boolean;
    onHide: () => void;
    type?: 'success' | 'warning';
}

const Toast: React.FC<ToastProps> = ({ message, visible, onHide, type = 'success' }) => {
    const [animating, setAnimating] = useState(false);

    useEffect(() => {
        if (visible) {
            setAnimating(true);
            const timer = setTimeout(() => {
                setAnimating(false);
                setTimeout(onHide, 350);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [visible, onHide]);

    if (!visible && !animating) return null;

    return (
        <div
            className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl backdrop-blur-xl transition-colors duration-300 ${animating && visible ? 'toast-enter' : 'toast-exit'
                } ${type === 'warning'
                    ? 'bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30'
                    : 'bg-cyan-50 dark:bg-[#00f2ff]/10 border border-cyan-200 dark:border-[#00f2ff]/30'
                }`}
            style={{
                boxShadow: type === 'warning' ? '0 8px 32px rgba(239, 68, 68, 0.15)' : '0 8px 32px rgba(0, 242, 255, 0.15)',
            }}>
            {type === 'warning' ? (
                <AlertTriangle size={18} className="text-red-500 dark:text-[#ef4444]" />
            ) : (
                <CheckCircle size={18} className="text-cyan-500 dark:text-[#00f2ff]" />
            )}
            <span className="text-sm font-medium text-gray-900 dark:text-white transition-colors duration-300">{message}</span>
        </div>
    );
};

export default Toast;
