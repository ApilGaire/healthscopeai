import { cn } from '../../utils/cn';

export default function FormField({
  label,
  hint,
  as = 'input',
  options = [],
  className,
  inputClassName,
  ...props
}) {
  const sharedClasses =
    'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-brand-300 focus:ring-4 focus:ring-brand-100';

  return (
    <label className={cn('block space-y-2', className)}>
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-slate-700">{label}</span>
        {hint ? <span className="text-xs text-slate-400">{hint}</span> : null}
      </div>

      {as === 'textarea' ? (
        <textarea className={cn(sharedClasses, 'min-h-[112px] resize-y', inputClassName)} {...props} />
      ) : null}

      {as === 'select' ? (
        <select className={cn(sharedClasses, inputClassName)} {...props}>
          {options.map((option) => (
            <option key={option.value ?? option.label} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : null}

      {as === 'input' ? <input className={cn(sharedClasses, inputClassName)} {...props} /> : null}
    </label>
  );
}
