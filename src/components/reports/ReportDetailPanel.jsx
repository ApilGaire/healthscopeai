import { Activity, AlertCircle, ClipboardList, HeartPulse, Lightbulb, Stethoscope } from 'lucide-react';
import Badge from '../ui/Badge';
import Card from '../ui/Card';
import { getRiskTone, formatLongDate } from '../../utils/healthMetrics';

const sectionMeta = [
  {
    key: 'symptomsSummary',
    label: 'Symptoms summary',
    icon: HeartPulse,
  },
  {
    key: 'patternAnalysis',
    label: 'Pattern analysis',
    icon: Activity,
  },
  {
    key: 'riskFactors',
    label: 'Risk factors',
    icon: AlertCircle,
  },
  {
    key: 'recommendations',
    label: 'Recommendations',
    icon: Lightbulb,
  },
  {
    key: 'followUpNote',
    label: 'Follow-up note',
    icon: Stethoscope,
  },
];

export default function ReportDetailPanel({ report }) {
  const riskTone = getRiskTone(report.riskLevel);

  return (
    <div className="space-y-5">
      <Card className="bg-white">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm font-medium text-brand-700">Generated report</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">{report.title}</h2>
            <p className="mt-2 text-sm text-slate-500">{formatLongDate(report.date)}</p>
          </div>

          <Badge className={riskTone.classes}>{riskTone.label} risk</Badge>
        </div>

        <div className="mt-5 rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-800">
            <ClipboardList className="h-4 w-4 text-brand-700" />
            Executive summary
          </div>
          <p className="text-sm leading-7 text-slate-600">{report.summary}</p>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        {sectionMeta.map((section) => {
          const value = report.sections[section.key];
          const Icon = section.icon;

          return (
            <Card key={section.key} className="bg-white">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">{section.label}</h3>
              </div>

              {Array.isArray(value) ? (
                <ul className="space-y-3 text-sm leading-7 text-slate-600">
                  {value.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm leading-7 text-slate-600">{value}</p>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
