import { cn } from '../../utils/cn';

export function buttonClasses({ variant = 'primary', size = 'md', className } = {}) {
  const variants = {
    primary:
      'bg-gradient-to-r from-brand-600 to-sky-600 text-white shadow-soft hover:from-brand-700 hover:to-sky-700',
    secondary:
      'bg-white text-slate-700 border border-slate-200 hover:border-brand-200 hover:bg-brand-50/60',
    ghost: 'bg-transparent text-slate-600 hover:bg-slate-100',
    subtle: 'bg-brand-50 text-brand-700 hover:bg-brand-100',
    danger: 'bg-rose-600 text-white hover:bg-rose-700',
  };

  const sizes = {
    sm: 'h-9 rounded-xl px-3 text-sm',
    md: 'h-11 rounded-2xl px-4 text-sm font-medium',
    lg: 'h-12 rounded-2xl px-5 text-sm font-medium',
    icon: 'h-11 w-11 rounded-2xl',
  };

  return cn(
    'inline-flex items-center justify-center gap-2 transition-all duration-200 disabled:pointer-events-none disabled:opacity-60',
    variants[variant],
    sizes[size],
    className,
  );
}

export default function Button({ className, variant, size, ...props }) {
  return <button className={buttonClasses({ variant, size, className })} {...props} />;
}
