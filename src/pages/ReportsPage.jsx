import { Download, Eye, FileText, Loader2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import PageHeader from '../components/common/PageHeader';
import ReportDetailPanel from '../components/reports/ReportDetailPanel';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import { useHealthApp } from '../context/HealthAppContext';
import { downloadReport } from '../utils/download';
import { formatLongDate, getRiskTone } from '../utils/healthMetrics';

export default function ReportsPage() {
  const { user, reports, latestReport, generateNewReport } = useHealthApp();
  const [selectedReport, setSelectedReport] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);

    try {
      const newReport = await generateNewReport();
      setSelectedReport(newReport);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Reports"
        title="AI-generated health reports"
        description="Turn your health logs into concise summaries with pattern analysis, risks, and follow-up recommendations."
        action={
          <Button type="button" onClick={handleGenerate} disabled={isGenerating}>
            {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {isGenerating ? 'Generating...' : 'Generate new report'}
          </Button>
        }
      />

      <DisclaimerBanner compact />

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <Card>
          <p className="text-sm font-medium text-slate-500">Reports created</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{reports.length}</p>
          <p className="mt-2 text-sm text-slate-500">Stored in local demo state for hackathon-friendly persistence.</p>
        </Card>
        <Card>
          <p className="text-sm font-medium text-slate-500">Latest report</p>
          <p className="mt-3 text-xl font-semibold text-slate-900">{latestReport?.title ?? 'No report yet'}</p>
          <p className="mt-2 text-sm text-slate-500">{latestReport ? formatLongDate(latestReport.date) : 'Generate one now.'}</p>
        </Card>
        <Card>
          <p className="text-sm font-medium text-slate-500">Current risk level</p>
          <p className="mt-3 text-xl font-semibold text-slate-900">{latestReport?.riskLevel ?? 'Pending'}</p>
          <p className="mt-2 text-sm text-slate-500">Risk levels are demo estimates and not clinical guidance.</p>
        </Card>
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-2">
        {reports.map((report) => {
          const riskTone = getRiskTone(report.riskLevel);

          return (
            <Card key={report.id}>
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-sm font-medium text-brand-700">{formatLongDate(report.date)}</p>
                  <h3 className="mt-2 text-xl font-semibold text-slate-900">{report.title}</h3>
                </div>
                <Badge className={riskTone.classes}>{riskTone.label} risk</Badge>
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-600">{report.summary}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button type="button" variant="secondary" onClick={() => setSelectedReport(report)}>
                  <Eye className="h-4 w-4" />
                  Open
                </Button>
                <Button type="button" variant="secondary" onClick={() => downloadReport(report, user)}>
                  <Download className="h-4 w-4" />
                  Download
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal
        open={Boolean(selectedReport)}
        onClose={() => setSelectedReport(null)}
        title={selectedReport?.title ?? 'Report details'}
        action={
          selectedReport ? (
            <Button type="button" variant="secondary" onClick={() => downloadReport(selectedReport, user)}>
              <FileText className="h-4 w-4" />
              Download
            </Button>
          ) : null
        }
      >
        {selectedReport ? <ReportDetailPanel report={selectedReport} /> : null}
      </Modal>
    </div>
  );
}
