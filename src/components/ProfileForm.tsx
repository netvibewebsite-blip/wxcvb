import { useState, useEffect } from 'react';
import { supabase, UserProfile } from '../lib/supabase';
import { Save, AlertCircle } from 'lucide-react';

interface ProfileFormProps {
  profile: UserProfile | null;
  userId: string;
  onProfileUpdate: () => void;
}

export default function ProfileForm({ profile, userId, onProfileUpdate }: ProfileFormProps) {
  const [formData, setFormData] = useState({
    capital: 1000,
    profit_goal: 2000,
    duration_days: 30,
    email: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (profile) {
      setFormData({
        capital: profile.capital,
        profit_goal: profile.profit_goal,
        duration_days: profile.duration_days,
        email: profile.email,
      });
    }
  }, [profile]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'email' ? value : parseFloat(value) || 0,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      if (profile) {
        const { error } = await supabase
          .from('user_profiles')
          .update({
            ...formData,
            updated_at: new Date().toISOString(),
          })
          .eq('user_id', userId);

        if (error) throw error;
        setMessage('Profil mis à jour avec succès!');
      } else {
        const { error } = await supabase.from('user_profiles').insert({
          user_id: userId,
          ...formData,
          current_balance: formData.capital,
        });

        if (error) throw error;
        setMessage('Profil créé avec succès!');
      }

      setTimeout(() => {
        onProfileUpdate();
        setMessage('');
      }, 1500);
    } catch (error: any) {
      setMessage(`Erreur: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const profit = formData.profit_goal - formData.capital;
  const dailyTarget = profit / Math.max(formData.duration_days, 1);

  return (
    <div className="max-w-2xl">
      <div className="bg-slate-800 rounded-lg shadow-lg p-8 border border-slate-700">
        <h2 className="text-2xl font-bold text-white mb-6">Configuration de Votre Profil</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Capital Initial ($)</label>
              <input
                type="number"
                name="capital"
                value={formData.capital}
                onChange={handleChange}
                step="100"
                min="100"
                className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2 px-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                required
              />
              <p className="text-xs text-slate-500 mt-1">Montant initial pour commencer</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Objectif de Profit ($)</label>
              <input
                type="number"
                name="profit_goal"
                value={formData.profit_goal}
                onChange={handleChange}
                step="100"
                min="100"
                className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2 px-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                required
              />
              <p className="text-xs text-slate-500 mt-1">Capital final souhaité</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Durée (jours)</label>
              <input
                type="number"
                name="duration_days"
                value={formData.duration_days}
                onChange={handleChange}
                step="1"
                min="1"
                max="365"
                className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2 px-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                required
              />
              <p className="text-xs text-slate-500 mt-1">Période pour atteindre l'objectif</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2 px-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                required
              />
              <p className="text-xs text-slate-500 mt-1">Pour recevoir les analyses</p>
            </div>
          </div>

          <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
            <h3 className="text-sm font-semibold text-white mb-3">Résumé Objectifs</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-xs text-slate-400">Profit Total</p>
                <p className="text-lg font-bold text-green-400">${profit.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Par Jour</p>
                <p className="text-lg font-bold text-blue-400">${dailyTarget.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">ROI</p>
                <p className="text-lg font-bold text-purple-400">
                  {((profit / formData.capital) * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-gap-2 p-3 bg-blue-900 border border-blue-700 rounded-lg">
            <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mr-3" />
            <p className="text-sm text-blue-200">À titre éducatif. Le trading comporte des risques importants.</p>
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
            <Save className="w-4 h-4" />
            {loading ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </form>
      </div>
    </div>
  );
}
