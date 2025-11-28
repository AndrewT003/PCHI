// src/features/reports/components/DashboardLayout.tsx
import type { User } from '../../../types';
import { ReportTemplatesList } from './ReportTemplateList';
import { ReportForm } from './ReportForm';
import { RecentReports } from './RecentReports';
import { ReportDetailsModal } from './ReportDetailsModal';
import { Header } from '../../../components/ui/Header';
import { useState, useEffect } from 'react';
import { reportsAPI } from '../../../services/api';

interface Props {
  user: User;
}

export const DashboardLayout = ({ user }: Props) => {
  const [templates, setTemplates] = useState<any[]>([]);
  const [myReports, setMyReports] = useState<any[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
  const [selectedReport, setSelectedReport] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      console.log('📥 Завантажуємо дані для користувача:', user.email, 'Роль:', user.role);
      const [tempRes, repRes] = await Promise.all([
        user.role === 'admin' ? reportsAPI.getAllTemplates() : reportsAPI.getTemplates(),
        user.role === 'admin' ? reportsAPI.getAllReports() : reportsAPI.getMyReports(),
      ]);
      console.log('✅ Шаблони:', tempRes.data.data.length);
      console.log('✅ Звіти:', repRes.data.data.length);
      setTemplates(tempRes.data.data);
      setMyReports(repRes.data.data);
    } catch (err) {
      console.error('❌ Помилка завантаження даних', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user.role]);

  const handleSuccess = () => {
    setSelectedTemplate(null);
    loadData();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header user={user} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {loading ? (
          <div className="h-96 flex flex-col items-center justify-center">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mb-4"></div>
            <p className="text-gray-600 text-lg">Завантаження доповідей...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Лівий сайдбар — список доповідей */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-bold text-gray-800">Доступні доповіді</h2>
                </div>
                <ReportTemplatesList
                  templates={templates}
                  selectedId={selectedTemplate?._id}
                  onSelect={setSelectedTemplate}
                />
              </div>
            </div>

            {/* Центральна колонка — форма або привітання */}
            <div className="lg:col-span-5">
              {selectedTemplate ? (
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <ReportForm
                    template={selectedTemplate}
                    onBack={() => setSelectedTemplate(null)}
                    onSuccess={handleSuccess}
                  />
                </div>
              ) : (
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-lg p-12 text-center border-2 border-blue-100">
                  <div className="mx-auto w-24 h-24 bg-gradient-to-br from-blue-200 to-indigo-200 rounded-full flex items-center justify-center mb-6 shadow-lg">
                    <span className="text-3xl font-bold text-blue-700">П</span>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800 mb-3">
                    Ласкаво просимо!
                  </h3>
                  <p className="text-gray-600 text-base mb-2">
                    Ви зареєстровані як <span className="font-semibold text-blue-600">{user.position}</span>
                  </p>
                  <p className="text-gray-500 text-sm">
                    Виберіть доповідь зліва, щоб почати заповнення
                  </p>
                </div>
              )}
            </div>

            {/* Правий сайдбар — останні доповіді */}
            <div className="lg:col-span-3">
              <div className="sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto">
                <RecentReports
                  reports={myReports}
                  templates={templates}
                  onReportSelect={setSelectedReport}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      <ReportDetailsModal
        report={selectedReport}
        templates={templates}
        onClose={() => setSelectedReport(null)}
      />
    </div>
  );
};