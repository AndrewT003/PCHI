// src/features/auth/components/LoginForm.tsx
import { useState } from 'react';
import { authAPI } from '../../../services/api';
import { Button } from '../../../components/ui/Button';
import { useAuth } from '../../../contexts/AuthContext';
import { Mail, Lock, Shield } from 'lucide-react';

export const LoginForm = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const form = e.currentTarget;

    try {
      const res = await authAPI.login(form.email.value, form.password.value);
      login(res.data.token, res.data.user);
    } catch {
      setError('Неправильна електронна адреса або пароль');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-800 flex items-center justify-center p-4">
      {/* Фоновані елементи */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>

      <div className="relative w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Верхня смуга */}
          <div className="h-2 bg-gradient-to-r from-blue-600 to-indigo-600"></div>

          <div className="p-8">
            {/* Логотип та заголовок */}
            <div className="text-center mb-10">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl">
                  <Shield size={40} className="text-blue-600" />
                </div>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">ПАУАЧІ</h1>
              <p className="text-gray-500 text-sm">Система чергування та доповідей</p>
            </div>

            {/* Форма */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email поле */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Електронна адреса</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-4 text-gray-400" size={20} />
                  <input
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    required
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-blue-50/30 transition text-gray-900"
                  />
                </div>
              </div>

              {/* Пароль поле */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Пароль</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-4 text-gray-400" size={20} />
                  <input
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    required
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-blue-50/30 transition text-gray-900"
                  />
                </div>
              </div>

              {/* Помилка */}
              {error && (
                <div className="p-3 bg-red-50 border-l-4 border-red-500 rounded text-red-700 text-sm">
                  {error}
                </div>
              )}

              {/* Кнопка */}
              <Button
                type="submit"
                className="w-full text-base mt-6 py-3"
                disabled={loading}
              >
                {loading ? 'Завантаження...' : 'Увійти'}
              </Button>
            </form>

            {/* Примітка */}
            <p className="text-center text-xs text-gray-400 mt-8">
              ВИТІ © 2025 — Система чергування та доповідей
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};