// src/services/api.ts
import api from '../lib/axios';
import type { ReportTemplate, Report } from '../types';

export const authAPI = {
  login: (email: string, password: string) => {
    return api.post('/auth/login', { email, password });
  },
};

export const reportsAPI = {
  getTemplates: () => api.get<{ success: boolean; data: ReportTemplate[] }>('/reports/templates'),
  getAllTemplates: () => api.get<{ success: boolean; data: ReportTemplate[] }>('/reports/templates/all'),
  submitReport: (templateId: number, data: Record<string, any>) =>
    api.post('/reports/submit', { templateId, data }),
  getMyReports: () => api.get<{ success: boolean; data: Report[] }>('/reports/my'),
  getAllReports: () => api.get<{ success: boolean; data: Report[] }>('/reports/all'),
  getReportById: (id: string) => api.get<{ success: boolean; data: Report }>(`/reports/${id}`),
};
