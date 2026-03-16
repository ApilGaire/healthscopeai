import { cn } from '../../utils/cn';

export default function Card({ className, children, ...props }) {
  return (
    <div
      className={cn(
        'rounded-[28px] border border-slate-200/80 bg-white/90 p-5 shadow-soft backdrop-blur-sm',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
