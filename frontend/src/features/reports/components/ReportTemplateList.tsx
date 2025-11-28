// src/features/reports/components/ReportTemplatesList.tsx
import type { ReportTemplate } from '../../../types';
import { Clock, AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '../../../lib/utils';

interface Props {
  templates: ReportTemplate[];
  onSelect: (template: ReportTemplate) => void;
  selectedId?: number;
}

export const ReportTemplatesList = ({ templates, onSelect, selectedId }: Props) => {
  if (templates.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-gray-500">
        <AlertCircle size={48} className="mb-4 text-gray-300" />
        <p className="text-lg">Наразі немає активних доповідей</p>
        <p className="text-sm mt-2">Зверніться до адміністратора</p>
      </div>
    );
  }

  const getIntervalText = (schedule: string) => {
    if (schedule.includes('30')) return { text: 'Кожні 30 хв', color: 'text-orange-600' };
    if (schedule.includes('hour')) return { text: 'Кожні 60 хв', color: 'text-blue-600' };
    return { text: 'За розкладом', color: 'text-gray-600' };
  };

  return (
    <div className="space-y-4">
      {templates.map((template) => {
        const interval = getIntervalText(template.schedule);
        const isSelected = selectedId === template._id;

        return (
          <div
            key={template._id}
            onClick={() => onSelect(template)}
            className={cn(
              'group relative p-6 rounded-2xl border-2 cursor-pointer transition-all duration-200',
              isSelected
                ? 'border-blue-500 bg-blue-50 shadow-lg ring-4 ring-blue-500/20'
                : 'border-gray-200 bg-white hover:border-blue-400 hover:shadow-md hover:-translate-y-1',
              'hover:ring-4 hover:ring-blue-500/10'
            )}
          >
            {/* Индикатор выбранного */}
            {isSelected && (
              <div className="absolute top-3 right-3">
                <CheckCircle2 className="text-blue-600" size={28} fill="currentColor" />
              </div>
            )}

            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-bold text-xl text-gray-800 group-hover:text-blue-700 transition">
                  {template.name}
                </h3>
                <div className="flex items-center gap-4 mt-3 text-sm">
                  <span className="px-3 py-1 bg-gray-100 rounded-full font-medium">
                    {template.position}
                  </span>
                  <span className={cn('flex items-center gap-1.5 font-semibold', interval.color)}>
                    <Clock size={16} />
                    {interval.text}
                  </span>
                </div>
              </div>

              {/* Иконка */}
              <div className={cn(
                'p-3 rounded-xl transition-all',
                isSelected ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-600'
              )}>
                <Clock size={28} />
              </div>
            </div>

            {/* Нижняя полоса при наведении */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        );
      })}
    </div>
  );
};