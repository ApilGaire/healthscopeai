import { cn } from '../../utils/cn';

export default function Tabs({ items, activeTab, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const active = item.value === activeTab;

        return (
          <button
            key={item.value}
            type="button"
            onClick={() => onChange(item.value)}
            className={cn(
              'rounded-2xl px-4 py-2.5 text-sm font-medium transition',
              active
                ? 'bg-gradient-to-r from-brand-600 to-sky-600 text-white shadow-soft'
                : 'border border-slate-200 bg-white text-slate-600 hover:border-brand-200 hover:bg-brand-50/60',
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
