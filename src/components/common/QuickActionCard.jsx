import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '../ui/Card';

export default function QuickActionCard({ icon: Icon, title, description, to }) {
  return (
    <Link to={to} className="block">
      <Card className="group h-full border-slate-200 hover:border-brand-200 hover:bg-brand-50/40">
        <div className="flex h-full flex-col">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
            <Icon className="h-5 w-5" />
          </div>

          <div className="flex-1">
            <h3 className="text-base font-semibold text-slate-900">{title}</h3>
            <p className="mt-2 text-sm text-slate-500">{description}</p>
          </div>

          <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand-700">
            Open
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </div>
        </div>
      </Card>
    </Link>
  );
}
