export enum ConnectionState {
  DISCONNECTED = 'DISCONNECTED',
  CONNECTING = 'CONNECTING',
  CONNECTED = 'CONNECTED',
  ERROR = 'ERROR',
}

export interface AudioVisualizerState {
  volume: number; // 0 to 1
  isUserSpeaking: boolean;
}

export interface MessageLog {
  id: string;
  role: 'user' | 'model';
  text?: string;
  timestamp: Date;
}