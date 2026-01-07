
import React from 'react';
import { Timeframe } from '../types';

interface ControlPanelProps {
  timeframe: Timeframe;
  onRefresh: () => void;
  isLoading: boolean;
  lastSync: Date | null;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  timeframe,
  onRefresh,
  isLoading,
  lastSync
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      {/* Status Card */}
      <div className="bg-[#111827] p-5 rounded-xl border border-gray-800 flex flex-col justify-center">
        <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">5-Minute Analysis Engine</label>
        <div className="flex items-center space-x-3 mt-1">
          <div className={`w-3 h-3 rounded-full ${isLoading ? 'bg-yellow-500 animate-ping' : 'bg-[#00c853]'}`}></div>
          <div className="flex flex-col">
            <span className="text-sm font-bold uppercase tracking-tight">
              {isLoading ? 'Processing M5 Data...' : 'M5 Prediction Active'}
            </span>
            <span className="text-[10px] text-gray-500">
              {lastSync ? `Last Prediction: ${lastSync.toLocaleTimeString()}` : 'Connecting to OTC Feed...'}
            </span>
          </div>
        </div>
      </div>

      {/* Action Card */}
      <div className="bg-[#111827] p-5 rounded-xl border border-gray-800 flex flex-col justify-center">
        <button
          onClick={onRefresh}
          disabled={isLoading}
          className="w-full bg-[#1e293b] hover:bg-[#334155] border border-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 px-6 rounded-lg font-bold flex items-center justify-center space-x-2 transition-all"
        >
          {isLoading ? (
            <i className="fas fa-spinner fa-spin"></i>
          ) : (
            <i className="fas fa-bolt text-yellow-400"></i>
          )}
          <span>MANUAL SIGNAL RE-CALCULATION</span>
        </button>
      </div>
    </div>
  );
};
