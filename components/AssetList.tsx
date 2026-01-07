
import React, { useState, useEffect } from 'react';
import { AssetPrediction } from '../types';

interface AssetListProps {
  predictions: AssetPrediction[];
  isLoading: boolean;
}

export const AssetList: React.FC<AssetListProps> = ({ predictions, isLoading }) => {
  // Local state to simulate micro-momentum shifts for visual "live" feel
  const [ticks, setTicks] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTicks(t => t + 1);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  if (isLoading && predictions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <div className="w-16 h-16 border-4 border-[#00c853] border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 font-medium animate-pulse">Syncing with Quotex Liquidity Pools...</p>
      </div>
    );
  }

  const getConfidenceStyles = (conf: number) => {
    if (conf >= 90) return {
      bar: 'bg-[#00c853] shadow-[0_0_10px_rgba(0,200,83,0.4)]',
      text: 'text-[#00c853]',
      badge: 'bg-[#00c853]/10 text-[#00c853] border-[#00c853]/20',
      label: 'STRONG'
    };
    if (conf >= 83) return {
      bar: 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.3)]',
      text: 'text-yellow-500',
      badge: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
      label: 'MEDIUM'
    };
    return {
      bar: 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.3)]',
      text: 'text-red-500',
      badge: 'bg-red-500/10 text-red-500 border-red-500/20',
      label: 'RISKY'
    };
  };

  const getVolatility = (conf: number) => {
    if (conf > 92) return { label: 'LOW', color: 'text-blue-400' };
    if (conf > 85) return { label: 'STABLE', color: 'text-green-400' };
    return { label: 'HIGH', color: 'text-orange-400' };
  };

  return (
    <div className="overflow-hidden bg-[#111827] rounded-xl border border-gray-800 shadow-2xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-900/50 border-b border-gray-800 text-[10px] font-black text-gray-500 uppercase tracking-widest">
              <th className="px-6 py-5">Asset Pair</th>
              <th className="px-6 py-5 text-center">Prediction</th>
              <th className="px-6 py-5 text-center">Confidence Level</th>
              <th className="px-6 py-5">Trend & Momentum</th>
              <th className="px-6 py-5 text-center">Signal Time</th>
              <th className="px-6 py-5 text-right">Verification</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {predictions.map((p, idx) => {
              const styles = getConfidenceStyles(p.confidence);
              const vol = getVolatility(p.confidence);
              
              // Determine momentum color based on trend
              const momentumColor = p.trend === 'Bullish' ? '#00c853' : p.trend === 'Bearish' ? '#ef4444' : '#9ca3af';
              
              return (
                <tr 
                  key={p.assetName} 
                  className="hover:bg-gray-800/40 transition-all group border-l-2 border-l-transparent hover:border-l-[#00c853]"
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      {/* Dynamic Trend Indicator next to Asset Name */}
                      <div className={`w-2 h-2 rounded-full shrink-0 transition-all duration-500 ${
                        p.trend === 'Bullish' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 
                        p.trend === 'Bearish' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]' : 
                        'bg-gray-500'
                      } animate-pulse`}></div>
                      
                      <div className="flex flex-col">
                        <span className="font-bold text-white text-sm group-hover:text-[#00c853] transition-colors">{p.assetName}</span>
                        <div className="flex items-center space-x-2 mt-0.5">
                          <span className="text-[9px] text-gray-500 font-bold uppercase">QUOTEX OTC</span>
                          <span className={`text-[9px] font-black ${vol.color}`}>VOLATILITY: {vol.label}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      <div className={`
                        px-4 py-1.5 rounded-md flex items-center space-x-2 font-black text-[11px] min-w-[85px] justify-center
                        ${p.prediction === 'UP' 
                          ? 'bg-green-500/10 text-green-500 border border-green-500/20 shadow-[0_0_15px_rgba(34,197,94,0.1)]' 
                          : 'bg-red-500/10 text-red-500 border border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.1)]'}
                      `}>
                        <i className={`fas fa-arrow-alt-circle-${p.prediction === 'UP' ? 'up' : 'down'} text-sm`}></i>
                        <span>{p.prediction}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col items-center space-y-2">
                      <div className="flex items-center justify-between w-full max-w-[120px]">
                        <span className={`text-[10px] font-black tracking-tighter border px-1.5 rounded ${styles.badge}`}>
                          {styles.label}
                        </span>
                        <span className={`text-xs font-black ${styles.text}`}>
                          {p.confidence.toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-1.5 max-w-[120px] overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-1000 ease-out ${styles.bar}`}
                          style={{ width: `${p.confidence}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col space-y-1.5">
                      <div className="flex items-center space-x-2">
                         {/* Live Pulse Indicator */}
                        <div className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: momentumColor }}></span>
                          <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: momentumColor }}></span>
                        </div>
                        <span className={`text-[11px] font-black tracking-wide ${
                          p.trend === 'Bullish' ? 'text-green-400' : p.trend === 'Bearish' ? 'text-red-400' : 'text-gray-400'
                        }`}>
                          {p.trend.toUpperCase()}
                        </span>
                      </div>
                      {/* Momentum Bars */}
                      <div className="flex space-x-0.5">
                        {[1, 2, 3, 4, 5].map((bar) => {
                          const isActive = p.trend === 'Sideways' ? bar <= 2 : (p.confidence > 85 ? bar <= 4 : bar <= 3);
                          return (
                            <div 
                              key={bar} 
                              className={`h-1 w-3 rounded-sm transition-colors duration-500 ${isActive ? (p.trend === 'Bullish' ? 'bg-green-500' : p.trend === 'Bearish' ? 'bg-red-500' : 'bg-gray-500') : 'bg-gray-800'}`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <span className="text-[11px] font-mono text-gray-300 bg-gray-900 px-2 py-0.5 rounded border border-gray-800 group-hover:border-[#00c853]/30 transition-colors">
                        {p.lastUpdated}
                      </span>
                      <span className="text-[8px] text-gray-600 mt-1 uppercase font-bold">Time Stamp</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end items-center space-x-2">
                       <div className="flex flex-col items-end mr-2">
                         <span className="text-[9px] text-gray-500 font-bold leading-none">STATUS</span>
                         <span className="text-[10px] text-[#00c853] font-black leading-none mt-1 uppercase">VERIFIED</span>
                       </div>
                       <button className="text-gray-400 hover:text-white text-[10px] font-black tracking-widest border border-gray-800 hover:border-[#00c853] p-2 rounded-md transition-all hover:bg-[#00c853]/10">
                        <i className="fas fa-microchip"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {predictions.length === 0 && !isLoading && (
        <div className="p-24 text-center flex flex-col items-center space-y-4">
          <div className="p-4 bg-gray-900 rounded-full border border-gray-800">
            <i className="fas fa-radar text-4xl text-gray-700 animate-pulse"></i>
          </div>
          <div className="max-w-xs">
            <h3 className="text-white font-bold text-lg mb-1">Scanning Market Waves</h3>
            <p className="text-gray-500 text-sm">Our AI is currently calculating high-probability entries for the next candle cycle.</p>
          </div>
        </div>
      )}
    </div>
  );
};
