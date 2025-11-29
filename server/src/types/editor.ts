export type CountryCode = 'ee' | 'lv' | 'lt';

export type LayerType = 'image' | 'text' | 'shape' | 'map';

export interface Transform {
  x: number;
  y: number;
  scaleX?: number;
  scaleY?: number;
  rotation?: number;
  width?: number;
  height?: number;
}

export interface Asset {
  id: string;
  url: string;
  name?: string;
  mime?: string;
}

export interface Layer {
  id: string;
  type: LayerType;
  assetId?: string;
  text?: string;
  shape?: { kind: 'rect' | 'circle' | 'line'; style: any };
  transform: Transform;
  style?: Record<string, any>;
}

export interface Project {
  id?: string;
  country: CountryCode;
  backgroundUrl: string;
  layers: Layer[];
  createdAt?: string;
  updatedAt?: string;
}