export interface Product {
  id: string;
  title: string;
  subtitle: string;
  size: '500' | '1500';
  packCount: number;
  price: number;
  unitPrice: string;
  image: string;
  category: 'all' | 'still' | 'sparkling' | 'multipack';
  badge?: string;
  liters: string;
  weight: string;
  dimensions: string;
  palletYield: string;
  description: string;
}

export interface CartItem {
  id: string;
  title: string;
  price: number;
  qty: number;
  img: string;
}

export interface VideoTrack {
  id: string;
  title: string;
  badge: string;
  src: string;
  vertical: boolean;
  duration: string;
  description: string;
}

export interface FactoryStage {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  specs: { label: string; val: string }[];
}

export interface MineralNode {
  id: string;
  name: string;
  symbol: string;
  val: string;
  unit: string;
  desc: string;
  side: 'left' | 'right';
  pinClass: string;
}
