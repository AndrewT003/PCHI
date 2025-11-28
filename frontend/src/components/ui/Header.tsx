// src/components/Header.tsx
import type { User } from '../../types';
import { LogOut, User as UserIcon, Clock } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface Props {
  user: User;
}

export const Header = ({ user }: Props) => {
  const { logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white shadow-lg border-b-2 border-blue-600/50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Логотип */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-lg backdrop-blur">
            <Clock size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">ПАУАЧІ</h1>
            <p className="text-blue-100 text-xs">Чергування та доповіді</p>
          </div>
        </div>

        {/* Користувач та вихід */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3 px-4 py-2 bg-white/10 rounded-xl backdrop-blur border border-white/20">
            <div className="p-2 bg-gradient-to-br from-blue-300 to-indigo-300 rounded-lg">
              <UserIcon size={18} className="text-blue-900" />
            </div>
            <div className="text-right">
              <p className="font-semibold text-sm">{user.email}</p>
              <p className="text-blue-100 text-xs">{user.position}</p>
            </div>
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-2 px-4 py-2 bg-red-500/80 hover:bg-red-600 rounded-lg transition font-medium text-sm"
          >
            <LogOut size={18} />
            Вихід
          </button>
        </div>
      </div>
    </header>
  );
};