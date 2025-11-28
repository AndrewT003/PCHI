import type { Report, ReportTemplate } from '../../../types';
import { X, Calendar, User, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

interface Props {
  report: Report | null;
  templates: ReportTemplate[];
  onClose: () => void;
}

export const ReportDetailsModal = ({ report, templates, onClose }: Props) => {
  if (!report) return null;

  const template = templates.find((t) => t._id === report.templateId);
  const getTemplateFields = (template?: ReportTemplate) => {
    if (!template?.fields || typeof template.fields !== 'object') return [];
    return Object.entries(template.fields as Record<string, any>);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Завершено';
      case 'pending':
        return 'На розгляді';
      case 'rejected':
        return 'Відхилено';
      default:
        return 'Подано';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 size={20} className="text-green-600" />;
      case 'rejected':
        return <AlertCircle size={20} className="text-red-600" />;
      default:
        return <FileText size={20} className="text-gray-400" />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Заголовок */}
        <div className="sticky top-0 flex items-center justify-between bg-gradient-to-r from-blue-50 to-indigo-50 p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">
            {template?.name || 'Звіт'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-200 rounded-lg transition"
          >
            <X size={24} className="text-gray-600" />
          </button>
        </div>

        {/* Основна інформація */}
        <div className="p-6 space-y-6">
          {/* Статус та інформація */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">
                Статус
              </p>
              <div className={`flex items-center gap-2 px-3 py-2 rounded-lg w-fit ${getStatusColor(report.status)}`}>
                {getStatusIcon(report.status)}
                <span className="font-semibold">
                  {getStatusLabel(report.status)}
                </span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">
                Посада
              </p>
              <p className="font-semibold text-gray-800">{report.position}</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <User size={16} className="text-gray-400" />
                <p className="text-xs font-semibold text-gray-500 uppercase">
                  Офіцер
                </p>
              </div>
              <p className="font-semibold text-gray-800">{report.officerEmail}</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Calendar size={16} className="text-gray-400" />
                <p className="text-xs font-semibold text-gray-500 uppercase">
                  Дата подання
                </p>
              </div>
              <p className="font-semibold text-gray-800">
                {new Date(report.createdAt).toLocaleDateString('uk-UA', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </div>

          {/* Дані звіту */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Дані звіту</h3>
            <div className="space-y-4">
              {report.data && Object.entries(report.data as Record<string, any>).map(([key, value]) => {
                const fieldLabel = getTemplateFields(template).find(([fKey]) => fKey === key)?.[1]?.label || key;
                return (
                  <div key={key} className="bg-gray-50 rounded-lg p-4">
                    <label className="text-sm font-semibold text-gray-600 block mb-2">
                      {fieldLabel}
                    </label>
                    <p className="text-gray-800 font-medium break-words">
                      {String(value)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Кнопка закриття */}
          <div className="flex gap-3 pt-4 border-t">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg transition"
            >
              Закрити
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
