import { useState, useEffect } from 'react';
import { Trade, UserProfile } from '../lib/supabase';
import { TrendingUp, TrendingDown, Plus } from 'lucide-react';
import TradeForm from './TradeForm';
import PerformanceStats from './PerformanceStats';

interface TradesBoardProps {
  trades: Trade[];
  profile: UserProfile | null;
}

export default function TradesBoard({ trades, profile }: TradesBoardProps) {
  const [showForm, setShowForm] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    winning: 0,
    losing: 0,
    pending: 0,
    winRate: 0,
  });

  useEffect(() => {
    const total = trades.length;
    const winning = trades.filter((t) => t.status === 'tp').length;
    const losing = trades.filter((t) => t.status === 'sl').length;
    const pending = trades.filter((t) => t.status === 'pending').length;

    setStats({
      total,
      winning,
      losing,
      pending,
      winRate: total > 0 ? (winning / total) * 100 : 0,
    });
  }, [trades]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'tp':
        return <span className="px-2 py-1 text-xs font-semibold bg-green-900 text-green-200 rounded">TP</span>;
      case 'sl':
        return <span className="px-2 py-1 text-xs font-semibold bg-red-900 text-red-200 rounded">SL</span>;
      case 'pending':
        return <span className="px-2 py-1 text-xs font-semibold bg-yellow-900 text-yellow-200 rounded">En cours</span>;
      default:
        return <span className="px-2 py-1 text-xs font-semibold bg-slate-700 text-slate-200 rounded">Fermé</span>;
    }
  };

  return (
    <div className="space-y-6">
      <PerformanceStats profile={profile} />

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
          <p className="text-slate-400 text-sm mb-1">Total Trades</p>
          <p className="text-2xl font-bold text-white">{stats.total}</p>
        </div>
        <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
          <p className="text-slate-400 text-sm mb-1 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-green-400" /> TP
          </p>
          <p className="text-2xl font-bold text-green-400">{stats.winning}</p>
        </div>
        <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
          <p className="text-slate-400 text-sm mb-1 flex items-center gap-2">
            <TrendingDown className="w-4 h-4 text-red-400" /> SL
          </p>
          <p className="text-2xl font-bold text-red-400">{stats.losing}</p>
        </div>
        <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
          <p className="text-slate-400 text-sm mb-1">En cours</p>
          <p className="text-2xl font-bold text-yellow-400">{stats.pending}</p>
        </div>
        <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
          <p className="text-slate-400 text-sm mb-1">Taux Win</p>
          <p className="text-2xl font-bold text-blue-400">{stats.winRate.toFixed(1)}%</p>
        </div>
      </div>

      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
        >
          <Plus className="w-4 h-4" />
          Ajouter un Trade
        </button>
      </div>

      {showForm && profile && <TradeForm userId={profile.user_id} onTradeAdded={() => setShowForm(false)} />}

      <div className="bg-slate-800 rounded-lg shadow-lg border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-900 border-b border-slate-700">
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300">Paire</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300">Entrée</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300">TP1</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300">SL</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300">Lot</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300">Statut</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300">Date</th>
              </tr>
            </thead>
            <tbody>
              {trades.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-slate-400">
                    Aucun trade pour le moment. Commencez par ajouter un trade!
                  </td>
                </tr>
              ) : (
                trades.map((trade) => (
                  <tr key={trade.id} className="border-b border-slate-700 hover:bg-slate-700/50 transition">
                    <td className="px-6 py-4 text-sm font-semibold text-white">{trade.pair}</td>
                    <td className="px-6 py-4 text-sm text-slate-300">${trade.entry_price.toFixed(5)}</td>
                    <td className="px-6 py-4 text-sm text-green-400">${trade.tp1.toFixed(5)}</td>
                    <td className="px-6 py-4 text-sm text-red-400">${trade.sl.toFixed(5)}</td>
                    <td className="px-6 py-4 text-sm text-slate-300">{trade.lot_size.toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm">{getStatusBadge(trade.status)}</td>
                    <td className="px-6 py-4 text-sm text-slate-400">
                      {new Date(trade.created_at).toLocaleDateString('fr-FR')}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
