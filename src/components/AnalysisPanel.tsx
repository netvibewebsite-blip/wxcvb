import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

interface AnalysisData {
  pair: string;
  current: number;
  high: number;
  low: number;
  change: number;
  support: number;
  resistance: number;
  signal: 'BUY' | 'SELL' | 'NEUTRAL';
}

export default function AnalysisPanel() {
  const [analysis, setAnalysis] = useState<AnalysisData>({
    pair: 'EURUSD',
    current: 1.0850,
    high: 1.0920,
    low: 1.0780,
    change: 0.15,
    support: 1.0800,
    resistance: 1.0900,
    signal: 'BUY',
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setAnalysis((prev) => ({
        ...prev,
        current: prev.current + (Math.random() - 0.5) * 0.0005,
      }));
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const isPositive = analysis.change > 0;

  return (
    <div className="bg-slate-800 rounded-lg shadow-lg p-6 border border-slate-700 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Activity className="w-6 h-6 text-blue-400 animate-pulse" />
          Analyse en Temps Réel
        </h2>
        <div className="text-xs text-slate-400">Mise à jour automatique</div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-700 rounded-lg p-4">
          <p className="text-slate-400 text-sm mb-1">Paire</p>
          <p className="text-2xl font-bold text-white">{analysis.pair}</p>
        </div>

        <div className="bg-slate-700 rounded-lg p-4">
          <p className="text-slate-400 text-sm mb-1">Prix Actuel</p>
          <p className="text-2xl font-bold text-white">{analysis.current.toFixed(5)}</p>
          <p className={`text-xs mt-1 ${isPositive ? 'text-green-400' : 'text-red-400'} flex items-center gap-1`}>
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {isPositive ? '+' : ''}{analysis.change.toFixed(2)}%
          </p>
        </div>

        <div className="bg-slate-700 rounded-lg p-4">
          <p className="text-slate-400 text-sm mb-1">Support</p>
          <p className="text-lg font-bold text-red-400">{analysis.support.toFixed(5)}</p>
          <p className="text-xs text-slate-500 mt-1">
            {Math.abs(analysis.current - analysis.support).toFixed(0)} pips
          </p>
        </div>

        <div className="bg-slate-700 rounded-lg p-4">
          <p className="text-slate-400 text-sm mb-1">Résistance</p>
          <p className="text-lg font-bold text-green-400">{analysis.resistance.toFixed(5)}</p>
          <p className="text-xs text-slate-500 mt-1">
            {Math.abs(analysis.resistance - analysis.current).toFixed(0)} pips
          </p>
        </div>
      </div>

      <div className="mt-4 flex gap-4">
        <div className="flex-1">
          <p className="text-slate-400 text-sm mb-2">Signal Technique</p>
          <div className={`p-4 rounded-lg font-bold text-center text-lg ${
            analysis.signal === 'BUY'
              ? 'bg-green-900 text-green-200 border border-green-700'
              : analysis.signal === 'SELL'
              ? 'bg-red-900 text-red-200 border border-red-700'
              : 'bg-slate-700 text-slate-300 border border-slate-600'
          }`}>
            {analysis.signal}
          </div>
        </div>

        <div className="flex-1">
          <p className="text-slate-400 text-sm mb-2">Volatilité</p>
          <div className="bg-slate-700 p-4 rounded-lg">
            <div className="w-full h-2 bg-slate-600 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: '65%' }}></div>
            </div>
            <p className="text-xs text-slate-400 mt-2">Modérée (65%)</p>
          </div>
        </div>
      </div>

      <div className="mt-4 p-3 bg-blue-900 border border-blue-700 rounded-lg">
        <p className="text-xs text-blue-200">
          Les signaux sont générés à titre éducatif basés sur l'analyse technique. Pas de garantie de rentabilité.
        </p>
      </div>
    </div>
  );
}
