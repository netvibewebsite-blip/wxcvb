import { UserProfile } from '../lib/supabase';
import { TrendingUp, Target, Calendar, DollarSign } from 'lucide-react';

interface PerformanceStatsProps {
  profile: UserProfile | null;
}

export default function PerformanceStats({ profile }: PerformanceStatsProps) {
  if (!profile) return null;

  const profitMade = profile.current_balance - profile.capital;
  const progressPercent = (profitMade / (profile.profit_goal - profile.capital)) * 100;
  const daysElapsed = Math.floor(
    (new Date().getTime() - new Date(profile.created_at).getTime()) / (1000 * 60 * 60 * 24)
  );
  const daysRemaining = Math.max(profile.duration_days - daysElapsed, 0);
  const dailyTarget = (profile.profit_goal - profile.capital) / profile.duration_days;
  const dailyProgress = daysElapsed > 0 ? profitMade / daysElapsed : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-slate-800 rounded-lg shadow-lg p-6 border border-slate-700">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-blue-400" />
          Progression vers l'Objectif
        </h3>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-slate-400">Progression</span>
              <span className="text-sm font-bold text-blue-400">{Math.min(progressPercent, 100).toFixed(1)}%</span>
            </div>
            <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(progressPercent, 100)}%` }}
              ></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-700 rounded p-3">
              <p className="text-xs text-slate-400 mb-1">Profit Actuel</p>
              <p className={`text-lg font-bold ${profitMade >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                ${profitMade.toFixed(2)}
              </p>
            </div>
            <div className="bg-slate-700 rounded p-3">
              <p className="text-xs text-slate-400 mb-1">Objectif</p>
              <p className="text-lg font-bold text-white">${profile.profit_goal.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 rounded-lg shadow-lg p-6 border border-slate-700">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-purple-400" />
          Gestion du Temps
        </h3>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-slate-400">Délai restant</span>
              <span className="text-sm font-bold text-purple-400">{daysRemaining} jours</span>
            </div>
            <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-purple-400 rounded-full transition-all duration-500"
                style={{ width: `${Math.max(0, (daysRemaining / profile.duration_days) * 100)}%` }}
              ></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-700 rounded p-3">
              <p className="text-xs text-slate-400 mb-1">Jours Écoulés</p>
              <p className="text-lg font-bold text-white">{daysElapsed}</p>
            </div>
            <div className="bg-slate-700 rounded p-3">
              <p className="text-xs text-slate-400 mb-1">Durée Total</p>
              <p className="text-lg font-bold text-white">{profile.duration_days}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 rounded-lg shadow-lg p-6 border border-slate-700">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-yellow-400" />
          Cible Quotidienne
        </h3>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-400">Nécessaire par jour</span>
            <span className="text-lg font-bold text-yellow-400">${dailyTarget.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-400">Moyenne réelle</span>
            <span className={`text-lg font-bold ${dailyProgress >= dailyTarget ? 'text-green-400' : 'text-orange-400'}`}>
              ${dailyProgress.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-400">Écart</span>
            <span
              className={`text-lg font-bold ${dailyProgress >= dailyTarget ? 'text-green-400' : 'text-orange-400'}`}
            >
              {(dailyProgress - dailyTarget).toFixed(2)} $
            </span>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 rounded-lg shadow-lg p-6 border border-slate-700">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-green-400" />
          Résumé Capital
        </h3>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-400">Capital Initial</span>
            <span className="text-lg font-bold text-white">${profile.capital.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-400">Balance Actuelle</span>
            <span className="text-lg font-bold text-blue-400">${profile.current_balance.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center pt-3 border-t border-slate-600">
            <span className="text-sm text-slate-400">ROI</span>
            <span className="text-lg font-bold text-purple-400">
              {((profitMade / profile.capital) * 100).toFixed(2)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
