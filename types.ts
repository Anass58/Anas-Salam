export interface IndicatorData {
  indicator: string;
  '2022': number;
  '2023': number;
  change: string;
}

export interface EstablishmentIndicatorData {
  indicator: string;
  public2022: number;
  public2023: number;
  private2022: number;
  private2023: number;
  publicChange: string;
  privateChange: string;
}

export type DataItem = IndicatorData | EstablishmentIndicatorData;

export interface Governorate {
  name: string;
  data: DataItem[];
}

export interface HealthData {
  [key: string]: Governorate;
}

export type ChartType = 'bar' | 'line' | 'radar';
