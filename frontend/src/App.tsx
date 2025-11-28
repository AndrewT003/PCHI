// src/App.tsx
import { useAuth } from './contexts/AuthContext';
import { LoginForm } from './features/auth/components/LoginForm';
import { DashboardLayout } from './features/reports/components/DashboardLayout';

function App() {
  const { user, loading } = useAuth();

  // Перевіряємо токен — показуємо лоадер
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-white text-2xl font-bold animate-pulse">
          ПАУАЧІ • Завантаження...
        </div>
      </div>
    );
  }

  // Якщо не авторизований — показуємо логін
  if (!user) {
    return <LoginForm />;
  }

  // Основний інтерфейс після входу
  return <DashboardLayout user={user} />;
}

export default App;