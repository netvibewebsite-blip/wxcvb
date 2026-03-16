import { useEffect, useState } from 'react';
import { supabase, UserProfile, Trade } from '../lib/supabase';
import ProfileForm from './ProfileForm';
import TradesBoard from './TradesBoard';
import AnalysisPanel from './AnalysisPanel';
import { LogOut, BarChart3 } from 'lucide-react';

interface Session {
  user: {
    id: string;
    email: string;
  };
}

export default function Dashboard({ session }: { session: Session }) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'analysis' | 'profile' | 'trades'>('analysis');

  useEffect(() => {
    loadUserData();
    const subscription = supabase
      .channel('user_data')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'user_profiles',
          filter: `user_id=eq.${session.user.id}`,
        },
        () => loadUserData()
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [session.user.id]);

  const loadUserData = async () => {
    try {
      const [profileRes, tradesRes] = await Promise.all([
        supabase
          .from('user_profiles')
          .select('*')
          .eq('user_id', session.user.id)
          .maybeSingle(),
        supabase
          .from('trades')
          .select('*')
          .eq('user_id', session.user.id)
          .order('created_at', { ascending: false }),
      ]);

      if (profileRes.data) setProfile(profileRes.data);
      if (tradesRes.data) setTrades(tradesRes.data);
    } catch (error) {
      console.error('Erreur de chargement:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-white">Chargement du tableau de bord...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <nav className="bg-slate-900 border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">ForexPro</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-400 text-sm">{session.user.email}</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
            >
              <LogOut className="w-4 h-4" />
              Déconnexion
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <div className="flex gap-2 border-b border-slate-700">
            <button
              onClick={() => setActiveTab('analysis')}
              className={`px-4 py-2 font-medium transition ${
                activeTab === 'analysis'
                  ? 'text-blue-400 border-b-2 border-blue-400'
                  : 'text-slate-400 hover:text-slate-300'
              }`}
            >
              Analyse
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`px-4 py-2 font-medium transition ${
                activeTab === 'profile'
                  ? 'text-blue-400 border-b-2 border-blue-400'
                  : 'text-slate-400 hover:text-slate-300'
              }`}
            >
              Mon Profil
            </button>
            <button
              onClick={() => setActiveTab('trades')}
              className={`px-4 py-2 font-medium transition ${
                activeTab === 'trades'
                  ? 'text-blue-400 border-b-2 border-blue-400'
                  : 'text-slate-400 hover:text-slate-300'
              }`}
            >
              Mes Trades ({trades.length})
            </button>
          </div>
        </div>

        {activeTab === 'analysis' && <AnalysisPanel />}
        {activeTab === 'profile' && (
          <ProfileForm profile={profile} userId={session.user.id} onProfileUpdate={loadUserData} />
        )}
        {activeTab === 'trades' && <TradesBoard trades={trades} profile={profile} />}
      </main>
    </div>
  );
}
