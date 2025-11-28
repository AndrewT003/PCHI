// src/features/reports/components/RecentReports.tsx
import type { Report, ReportTemplate } from '../../../types';
import { Calendar, AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '../../../lib/utils';

interface Props {
  reports: Report[];
  templates: ReportTemplate[];
  onReportSelect?: (report: Report) => void;
}

export const RecentReports = ({ reports, templates, onReportSelect }: Props) => {
  const getTemplateName = (templateId: number) => {
    const template = templates.find((t) => Number(t._id) === templateId || t._id === templateId);
    return template?.name || `Звіт #${templateId}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-50 border-green-200 text-green-700';
      case 'pending':
        return 'bg-yellow-50 border-yellow-200 text-yellow-700';
      case 'rejected':
        return 'bg-red-50 border-red-200 text-red-700';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 size={20} className="text-green-600" />;
      case 'rejected':
        return <AlertCircle size={20} className="text-red-600" />;
      default:
        return <Calendar size={20} className="text-gray-400" />;
    }
  };

  if (reports.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Останні доповіді</h2>
        <div className="flex flex-col items-center justify-center py-12 text-gray-500">
          <Calendar size={48} className="mb-4 text-gray-300" />
          <p className="text-lg">Немає доповідей</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Останні доповіді</h2>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {reports.slice(0, 10).map((report) => (
          <div
            key={report._id}
            onClick={() => onReportSelect?.(report)}
            className={cn(
              'p-4 rounded-lg border-2 transition-all cursor-pointer hover:shadow-lg',
              getStatusColor(report.status)
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">
                  {getTemplateName(report.templateId)}
                </p>
                <p className="text-xs opacity-75 mt-1 truncate">
                  👤 {report.officerEmail}
                </p>
                <p className="text-xs opacity-75">
                  📅 {new Date(report.createdAt).toLocaleDateString('uk-UA', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
              {getStatusIcon(report.status)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
