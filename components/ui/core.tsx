'use client';

import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Button
export function Button({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  loading = false,
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { 
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  loading?: boolean;
}) {
  const variants = {
    primary: 'bg-cyan-600 text-white hover:bg-cyan-700 active:bg-cyan-800',
    secondary: 'bg-zinc-800 text-zinc-100 hover:bg-zinc-700 active:bg-zinc-650',
    outline: 'border border-zinc-700 text-zinc-300 hover:bg-zinc-800',
    danger: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800',
    ghost: 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50',
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-xs font-medium',
    md: 'px-4 py-2 text-sm font-medium',
    lg: 'px-6 py-3 text-base font-semibold',
    icon: 'p-2',
  };

  return (
    <button 
      className={cn(
        'inline-flex items-center justify-center rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed gap-2',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading && <LoadingSpinner size="sm" />}
      {props.children}
    </button>
  );
}

// Input
export function Input({ className, label, error, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string }) {
  return (
    <div className="w-full space-y-1.5">
      {label && <label className="text-xs font-medium text-zinc-400">{label}</label>}
      <input 
        className={cn(
          'w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all',
          error && 'border-red-500 focus:ring-red-500/50 focus:border-red-500/50',
          className
        )}
        {...props}
      />
      {error && <p className="text-[10px] text-red-500 font-medium">{error}</p>}
    </div>
  );
}

// Select
export function Select({ className, label, error, options, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { label?: string; error?: string; options: { label: string; value: string }[] }) {
  return (
    <div className="w-full space-y-1.5">
      {label && <label className="text-xs font-medium text-zinc-400">{label}</label>}
      <select 
        className={cn(
          'w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all appearance-none',
          error && 'border-red-500 focus:ring-red-500/50 focus:border-red-500/50',
          className
        )}
        {...props}
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value} className="bg-zinc-900 border-none">{opt.label}</option>
        ))}
      </select>
      {error && <p className="text-[10px] text-red-500 font-medium">{error}</p>}
    </div>
  );
}

// Textarea
export function Textarea({ className, label, error, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; error?: string }) {
  return (
    <div className="w-full space-y-1.5">
      {label && <label className="text-xs font-medium text-zinc-400">{label}</label>}
      <textarea 
        className={cn(
          'w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all min-h-[100px]',
          error && 'border-red-500 focus:ring-red-500/50 focus:border-red-500/50',
          className
        )}
        {...props}
      />
      {error && <p className="text-[10px] text-red-500 font-medium">{error}</p>}
    </div>
  );
}

// Card
export function Card({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div 
      className={cn(
        'bg-zinc-900/50 border border-zinc-800/50 rounded-xl overflow-hidden backdrop-blur-sm',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

// Badge
export function Badge({ children, variant = 'gray', className }: { children: React.ReactNode; variant?: 'cyan' | 'green' | 'yellow' | 'red' | 'gray' | 'purple'; className?: string }) {
  const variants = {
    cyan: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20',
    green: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    yellow: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    red: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
    gray: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
    purple: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
  };
  
  return (
    <span className={cn('px-2 py-0.5 text-[10px] font-semibold border rounded-full uppercase tracking-wider', variants[variant], className)}>
      {children}
    </span>
  );
}

// Loading Spinner
export function LoadingSpinner({ size = 'md', className }: { size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
  };
  return (
    <div className={cn(
      'rounded-full border-zinc-700 border-t-cyan-500 animate-spin',
      sizes[size],
      className
    )} />
  );
}

// Modal
export function Modal({ isOpen, onClose, title, children }: { isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
      <Card className="relative w-full max-w-lg z-10 p-6 flex flex-col gap-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-zinc-100">{title}</h3>
          <button onClick={onClose} className="p-1 text-zinc-400 hover:text-zinc-100">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        {children}
      </Card>
    </div>
  );
}

// Toast System (Simplified)
export function Toast({ message, type = 'success' }: { message: string; type?: 'success' | 'error' }) {
  return (
    <div className={cn(
      'fixed bottom-4 right-4 z-[100] px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-5',
      type === 'success' ? 'bg-zinc-900 border border-emerald-500/30 text-emerald-400' : 'bg-zinc-900 border border-rose-500/30 text-rose-400'
    )}>
      {type === 'success' ? (
        <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
      ) : (
        <svg className="w-5 h-5 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      )}
      <span className="text-sm font-medium">{message}</span>
    </div>
  );
}

// Empty State
export function EmptyState({ icon: Icon, title, description }: { icon: any; title: string; description: string }) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-zinc-800/50 rounded-2xl bg-zinc-900/20">
      <div className="p-4 bg-zinc-800/50 rounded-full mb-4 text-zinc-500">
        <Icon size={40} />
      </div>
      <h3 className="text-lg font-semibold text-zinc-300">{title}</h3>
      <p className="text-sm text-zinc-500 max-w-xs mt-1">{description}</p>
    </div>
  );
}

// Confirm Dialog
export function ConfirmDialog({ isOpen, onClose, onConfirm, title, message, loading }: { isOpen: boolean; onClose: () => void; onConfirm: () => void; title: string; message: string; loading?: boolean }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <Card className="relative w-full max-w-sm z-10 p-6 flex flex-col gap-6">
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-zinc-100">{title}</h3>
          <p className="text-sm text-zinc-400">{message}</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="flex-1" onClick={onClose}>Cancelar</Button>
          <Button variant="danger" className="flex-1" onClick={onConfirm} loading={loading}>Confirmar</Button>
        </div>
      </Card>
    </div>
  );
}
