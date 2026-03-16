import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Plus } from 'lucide-react';

interface TradeFormProps {
  userId: string;
  onTradeAdded: () => void;
}

export default function TradeForm({ userId, onTradeAdded }: TradeFormProps) {
  const [formData, setFormData] = useState({
    entry_price: 1.0850,
    tp1: 1.0900,
    tp2: 1.0950,
    sl: 1.0800,
    lot_size: 0.1,
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: parseFloat(value) || 0,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const { error } = await supabase.from('trades').insert({
        user_id: userId,
        ...formData,
        pair: 'EURUSD',
        status: 'pending',
      });

      if (error) throw error;
      setMessage('Trade ajouté avec succès!');
      setFormData({
        entry_price: 1.0850,
        tp1: 1.0900,
        tp2: 1.0950,
        sl: 1.0800,
        lot_size: 0.1,
      });

      setTimeout(() => {
        onTradeAdded();
      }, 1000);
    } catch (error: any) {
      setMessage(`Erreur: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const riskReward = (formData.tp1 - formData.entry_price) / (formData.entry_price - formData.sl);

  return (
    <div className="bg-slate-800 rounded-lg shadow-lg p-6 border border-slate-700 mb-6">
      <h3 className="text-xl font-bold text-white mb-4">Ajouter un Trade EURUSD</h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Entrée</label>
            <input
              type="number"
              name="entry_price"
              value={formData.entry_price}
              onChange={handleChange}
              step="0.0001"
              className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">TP1</label>
            <input
              type="number"
              name="tp1"
              value={formData.tp1}
              onChange={handleChange}
              step="0.0001"
              className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">TP2</label>
            <input
              type="number"
              name="tp2"
              value={formData.tp2}
              onChange={handleChange}
              step="0.0001"
              className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">SL</label>
            <input
              type="number"
              name="sl"
              value={formData.sl}
              onChange={handleChange}
              step="0.0001"
              className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Lot Size</label>
            <input
              type="number"
              name="lot_size"
              value={formData.lot_size}
              onChange={handleChange}
              step="0.01"
              min="0.01"
              className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>
        </div>

        <div className="bg-slate-700 rounded-lg p-3 flex justify-between text-sm">
          <div>
            <p className="text-slate-400">Risque</p>
            <p className="text-red-400 font-semibold">
              {Math.abs((formData.entry_price - formData.sl) * 10000).toFixed(0)} pips
            </p>
          </div>
          <div>
            <p className="text-slate-400">Profit (TP1)</p>
            <p className="text-green-400 font-semibold">
              {Math.abs((formData.tp1 - formData.entry_price) * 10000).toFixed(0)} pips
            </p>
          </div>
          <div>
            <p className="text-slate-400">Ratio RR</p>
            <p className="text-blue-400 font-semibold">{riskReward.toFixed(2)}:1</p>
          </div>
        </div>

        {message && (
          <div className={`p-3 rounded-lg text-sm ${
            message.includes('succès')
              ? 'bg-green-900 text-green-200 border border-green-700'
              : 'bg-red-900 text-red-200 border border-red-700'
          }`}>
            {message}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white font-semibold py-2 rounded-lg transition flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          {loading ? 'Ajout...' : 'Ajouter Trade'}
        </button>
      </form>
    </div>
  );
}
