export interface HistoricalEra {
  id: string;
  eraName: string;
  years: string;
  title: string;
  description: string;
  details: string[];
}

export interface TimelineResponse {
  history: HistoricalEra[];
}
