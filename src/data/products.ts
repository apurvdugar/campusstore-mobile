export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  // Stationery & Notes
  {
    id: 'p-101',
    categoryId: 'stationery',
    name: 'Spiral Grid Notebook A4',
    price: 120,
    quantity: '200 pages',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'p-102',
    categoryId: 'stationery',
    name: 'Fine-Tip Gel Pen Pack',
    price: 85,
    quantity: 'Pack of 5',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'p-103',
    categoryId: 'stationery',
    name: 'Pastel Sticky Notes & Tabs',
    price: 60,
    quantity: '3 pads',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=400&q=80',
  },

  // Lecture Snacks
  {
    id: 'p-201',
    categoryId: 'snacks',
    name: 'Roasted Almonds & Trail Mix',
    price: 140,
    quantity: '150 g pouch',
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'p-202',
    categoryId: 'snacks',
    name: 'Cold Brew Coffee Bottle',
    price: 95,
    quantity: '250 ml',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'p-203',
    categoryId: 'snacks',
    name: 'Oats & Dark Chocolate Bar',
    price: 55,
    quantity: '2 bars (90 g)',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80',
  },

  // Study & Desk Gear
  {
    id: 'p-301',
    categoryId: 'study-gear',
    name: 'Foldable Aluminum Laptop Stand',
    price: 549,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'p-302',
    categoryId: 'study-gear',
    name: 'Clip-On Rechargeable Desk Lamp',
    price: 399,
    quantity: 'USB-C, 3 modes',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=400&q=80',
  },

  // Bottles & Mugs
  {
    id: 'p-401',
    categoryId: 'bottles',
    name: 'Insulated Steel Campus Flask',
    price: 450,
    quantity: '750 ml',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'p-402',
    categoryId: 'bottles',
    name: 'Spill-Lock Travel Coffee Mug',
    price: 320,
    quantity: '350 ml',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=400&q=80',
  },

  // Hostel & Room
  {
    id: 'p-501',
    categoryId: 'dorm',
    name: 'Canvas Desk & Bedside Organizer',
    price: 240,
    quantity: '4 pockets',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'p-502',
    categoryId: 'dorm',
    name: 'Braided Multi-Port USB Cable',
    price: 210,
    quantity: '1.5 m cable',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=400&q=80',
  },
];

