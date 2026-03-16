import Card from '../ui/Card';

export default function StatCard({ icon: Icon, title, value, caption, tone = 'brand' }) {
  const tones = {
    brand: 'from-brand-500/15 to-brand-100 text-brand-700',
    sky: 'from-sky-500/15 to-sky-100 text-sky-700',
    amber: 'from-amber-500/15 to-amber-100 text-amber-700',
    emerald: 'from-emerald-500/15 to-emerald-100 text-emerald-700',
  };

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">{value}</p>
          <p className="mt-2 text-sm text-slate-500">{caption}</p>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${tones[tone]} shadow-sm`}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </Card>
  );
}
