// src/types/index.ts
export interface User {
  id: number;
  email: string;
  role: string;
  position: string;
}

export interface ReportTemplate {
  _id: number;
  code: string;
  name: string;
  position: string;
  fields: Array<{
    name: string;
    label: string;
    type: 'text' | 'time' | 'select' | 'textarea';
    required?: boolean;
    options?: string[];
  }>;
  schedule: string;
  isActive: boolean;
}

export interface Report {
  _id: string;
  templateId: number;
  officerId: number;
  officerEmail: string;
  position: string;
  data: Record<string, any>;
  createdAt: string;
  status: string;
}