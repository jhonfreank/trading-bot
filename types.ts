
export type Timeframe = '1m' | '5m';

export type SignalDirection = 'UP' | 'DOWN' | 'NEUTRAL';

export interface AssetPrediction {
  assetName: string;
  prediction: SignalDirection;
  confidence: number;
  lastUpdated: string;
  trend: 'Bullish' | 'Bearish' | 'Sideways';
}

export interface PredictionState {
  predictions: AssetPrediction[];
  isLoading: boolean;
  lastSync: Date | null;
  timeframe: Timeframe;
}
