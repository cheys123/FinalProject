export interface Item {
  _id: string;
  type: 'lost' | 'found';
  title: string;
  category: string;
  description: string;
  location: string;
  date: string;
  contactName: string;
  contactEmail: string;
  status: 'active' | 'claimed';
  imageUrl?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ItemsResponse {
  items: Item[];
  total: number;
  page: number;
  pages: number;
}

export interface StatsResponse {
  total: number;
  lost: number;
  found: number;
  claimed: number;
}

export const CATEGORIES = [
  'ID / Cards','Phone / Gadget','Wallet / Purse','Keys',
  'Bag / Backpack','Clothing / Accessories','School Supplies',
  'Umbrella','Eyeglasses','Other',
];

export const LOCATIONS = [
  'Main Building','Library','Cafeteria','Gymnasium','Chapel',
  'Parking Area','Engineering Building','Computer Lab',
  'Classroom','Restroom','Hallway','Other',
];
