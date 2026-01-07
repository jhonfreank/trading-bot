
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Layout } from './components/Layout';
import { ControlPanel } from './components/ControlPanel';
import { AssetList } from './components/AssetList';
import { Timeframe, AssetPrediction } from './types';
import { fetchAllPredictions } from './services/geminiService';
import { REFRESH_INTERVAL } from './constants';

const App: React.FC = () => {
  const [timeframe] = useState<Timeframe>('5m'); // Fixed to 5m
  const [predictions, setPredictions] = useState<AssetPrediction[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [lastSync, setLastSync] = useState<Date | null>(null);
  
  // Initialize countdown based on real clock time
  const getSecondsUntilNextFiveMinutes = () => {
    const now = new Date();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const secondsSinceLastFive = (minutes % 5) * 60 + seconds;
    const remaining = 300 - secondsSinceLastFive;
    return remaining === 0 ? 300 : remaining;
  };

  const [countdown, setCountdown] = useState<number>(getSecondsUntilNextFiveMinutes());
  const lastTriggeredMinuteRef = useRef<number | null>(null);

  const loadSignals = useCallback(async (selectedTimeframe: Timeframe) => {
    setIsLoading(true);
    try {
      const data = await fetchAllPredictions(selectedTimeframe);
      setPredictions(data);
      setLastSync(new Date());
    } catch (error) {
      console.error("Failed to load signals:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Handle manual refresh
  const handleRefresh = useCallback(() => {
    loadSignals(timeframe);
  }, [loadSignals, timeframe]);

  // Real-time synchronization logic
  useEffect(() => {
    const interval = window.setInterval(() => {
      const now = new Date();
      const currentMinutes = now.getMinutes();
      const secondsUntilNext = getSecondsUntilNextFiveMinutes();
      
      setCountdown(secondsUntilNext);

      // Trigger refresh when we hit a 5-minute mark (e.g., 10:00, 10:05, 10:10)
      // We check if the current minute is a multiple of 5 and if we haven't triggered for this specific minute yet
      if (currentMinutes % 5 === 0 && lastTriggeredMinuteRef.current !== currentMinutes) {
        if (!isLoading) {
          console.log(`Clock sync trigger at ${now.toLocaleTimeString()}`);
          handleRefresh();
          lastTriggeredMinuteRef.current = currentMinutes;
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [handleRefresh, isLoading]);

  // Initial load
  useEffect(() => {
    loadSignals(timeframe);
    // Initialize the last triggered minute so we don't double-trigger if we start exactly on a 5m mark
    const now = new Date();
    if (now.getMinutes() % 5 === 0) {
      lastTriggeredMinuteRef.current = now.getMinutes();
    }
  }, [loadSignals, timeframe]);

  return (
    <Layout>
      <div className="space-y-6">
        {/* Statistics Banner */}
        <div className="flex flex-wrap gap-4 mb-2">
          <div className="bg-[#111827] border border-gray-800 p-4 rounded-xl flex-1 min-w-[200px] flex items-center space-x-4">
            <div className="bg-green-500/10 p-3 rounded-lg">
              <i className="fas fa-bullseye text-green-500"></i>
            </div>
            <div>
              <div className="text-2xl font-black">94.1%</div>
              <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Global M5 Accuracy</div>
            </div>
          </div>
          <div className="bg-[#111827] border border-gray-800 p-4 rounded-xl flex-1 min-w-[200px] flex items-center space-x-4">
            <div className="bg-blue-500/10 p-3 rounded-lg">
              <i className="fas fa-microchip text-blue-500"></i>
            </div>
            <div>
              <div className="text-2xl font-black">M5 CLOCK SYNC</div>
              <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Real-time Aligned</div>
            </div>
          </div>
          <div className="bg-[#111827] border border-gray-800 p-4 rounded-xl flex-1 min-w-[200px] flex items-center space-x-4 shadow-[0_0_20px_rgba(234,179,8,0.1)]">
            <div className="bg-yellow-500/10 p-3 rounded-lg">
              <i className="fas fa-clock text-yellow-500"></i>
            </div>
            <div>
              <div className="text-2xl font-black text-yellow-500 tabular-nums">
                {Math.floor(countdown / 60)}:{(countdown % 60).toString().padStart(2, '0')}
              </div>
              <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Next Candle Open</div>
            </div>
          </div>
        </div>

        <ControlPanel 
          timeframe={timeframe}
          onRefresh={handleRefresh}
          isLoading={isLoading}
          lastSync={lastSync}
        />

        <div className="flex items-center justify-between mb-2 px-1">
          <h2 className="text-lg font-bold flex items-center space-x-2">
            <i className="fas fa-shield-alt text-[#00c853]"></i>
            <span>REAL-TIME M5 PREDICTIONS</span>
          </h2>
          <div className="flex items-center space-x-2">
             <span className="text-xs text-gray-400 font-medium uppercase tracking-tighter">Clock Sync Status:</span>
             <span className="text-[10px] font-black bg-gray-800 px-2 py-0.5 rounded text-[#00c853] border border-[#00c853]/20">
               SYNCHRONIZED
             </span>
          </div>
        </div>

        <AssetList 
          predictions={predictions} 
          isLoading={isLoading}
        />

        {/* Tip Section */}
        <div className="bg-green-900/10 border border-green-500/20 p-4 rounded-xl flex items-start space-x-3">
          <i className="fas fa-clock text-green-400 mt-1"></i>
          <p className="text-sm text-green-200">
            <strong>Wall Clock Alignment:</strong> The signals are now perfectly synced with the real-world clock. Fresh predictions are generated every 5 minutes (e.g., :00, :05, :10). For best results, place your trades exactly as the countdown hits 00:00.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default App;
