import { cn } from '../../utils/cn';

export default function Badge({ children, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold tracking-wide',
        className,
      )}
    >
      {children}
    </span>
  );
}
