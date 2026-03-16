import { ShieldAlert } from 'lucide-react';
import Card from '../ui/Card';

export default function DisclaimerBanner({ compact = false }) {
  return (
    <Card className={compact ? 'rounded-2xl border-amber-100 bg-amber-50/80 p-4 shadow-none' : 'border-amber-100 bg-amber-50/80'}>
      <div className="flex gap-3">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-white text-amber-600">
          <ShieldAlert className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-semibold text-amber-800">Medical disclaimer</p>
          <p className="mt-1 text-sm text-amber-700">
            HealthScope AI is for informational support only and is not a replacement for professional medical
            advice, diagnosis, or treatment.
          </p>
        </div>
      </div>
    </Card>
  );
}
