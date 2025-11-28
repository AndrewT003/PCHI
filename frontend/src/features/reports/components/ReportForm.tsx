// src/features/reports/components/ReportForm.tsx
import { useState, useEffect } from 'react';
import type { ReportTemplate } from '../../../types';
import { Button } from '../../../components/ui/Button';
import { cn } from '../../../lib/utils';
import { Send, Loader2, CheckCircle2, ArrowLeft } from 'lucide-react';
import { reportsAPI } from '../../../services/api';

interface Props {
  template: ReportTemplate;
  onBack: () => void;
  onSuccess: () => void;
}

export const ReportForm = ({ template, onBack, onSuccess }: Props) => {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [progress, setProgress] = useState(0);

  // Підрахунок заповненості форми
  useEffect(() => {
    const required = template.fields.filter(f => f.required).length;
    const filled = template.fields.filter(f => f.required && formData[f.name]?.trim()).length;
    setProgress(required ? Math.round((filled / required) * 100) : 100);
  }, [formData, template.fields]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    template.fields.forEach(field => {
      if (field.required && !formData[field.name]?.trim()) {
        newErrors[field.name] = 'Це поле обов’язкове';
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await reportsAPI.submitReport(template._id, formData);
      onSuccess();
      alert('Доповідь успішно подано!');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Помилка при відправці');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Заголовок форми */}
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4 font-medium transition"
        >
          <ArrowLeft size={20} /> Повернутися до списку
        </button>
        <h2 className="text-3xl font-bold text-gray-800">{template.name}</h2>
        <p className="text-gray-600 mt-2">{template.position} • {template.code}</p>
      </div>

      {/* Шкала прогресу */}
      <div className="mb-8">
        <div className="flex justify-between text-sm mb-2">
          <span className="font-medium">Заповнено</span>
          <span className="text-blue-600 font-bold">{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500 rounded-full relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 bg-white/30 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Форма для заповнення */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {template.fields.map((field) => (
          <div key={field.name} className="group">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>

            {field.type === 'select' ? (
              <select
                value={formData[field.name] || ''}
                onChange={(e) => handleChange(field.name, e.target.value)}
                className={cn(
                  'w-full px-5 py-4 rounded-xl border-2 transition-all text-lg',
                  errors[field.name]
                    ? 'border-red-500 focus:border-red-600'
                    : 'border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20'
                )}
                required={field.required}
              >
                <option value="">— Оберіть варіант —</option>
                {field.options?.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            ) : field.type === 'textarea' ? (
              <textarea
                rows={5}
                value={formData[field.name] || ''}
                onChange={(e) => handleChange(field.name, e.target.value)}
                className={cn(
                  'w-full px-5 py-4 rounded-xl border-2 resize-none transition-all text-lg',
                  errors[field.name]
                    ? 'border-red-500 focus:border-red-600'
                    : 'border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20'
                )}
                placeholder="Впишіть детальну інформацію..."
                required={field.required}
              />
            ) : field.type === 'time' ? (
              <input
                type="time"
                value={formData[field.name] || ''}
                onChange={(e) => handleChange(field.name, e.target.value)}
                className={cn(
                  'w-full px-5 py-4 rounded-xl border-2 transition-all text-lg',
                  errors[field.name]
                    ? 'border-red-500 focus:border-red-600'
                    : 'border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20'
                )}
                required={field.required}
              />
            ) : (
              <input
                type={field.type || 'text'}
                value={formData[field.name] || ''}
                onChange={(e) => handleChange(field.name, e.target.value)}
                className={cn(
                  'w-full px-5 py-4 rounded-xl border-2 transition-all text-lg',
                  errors[field.name]
                    ? 'border-red-500 focus:border-red-600'
                    : 'border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20'
                )}
                placeholder={field.label}
                required={field.required}
              />
            )}

            {errors[field.name] && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                <AlertCircle size={16} /> {errors[field.name]}
              </p>
            )}
          </div>
        ))}

        {/* Кнопка відправки */}
        <div className="pt-6">
          <Button
            type="submit"
            className="w-full text-xl py-5"
            variant="success"
            disabled={submitting || progress < 100}
          >
            {submitting ? (
              <>
                <Loader2 className="animate-spin" size={28} />
                Відправляється...
              </>
            ) : (
              <>
                <Send size={28} />
                Подати доповідь
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};