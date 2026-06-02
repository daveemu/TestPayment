export interface DigitalOption {
  id: string;
  name: string;
  description: string;
  price: number; // in cents
  icon: string;
}

export interface Machine {
  id: string;
  name: string;
  model: string;
  category: string;
  imageUrl: string;
  description: string;
  options: DigitalOption[];
}

export interface CartItem {
  machine: Machine;
  option: DigitalOption;
}
