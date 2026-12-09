export const categories = [
  { name: 'Fruits', icon: '🍊', tone: 'peach' },
  { name: 'Vegetables', icon: '🥑', tone: 'green' },
  { name: 'Dairy & Eggs', icon: '🥛', tone: 'blue' },
  { name: 'Snacks', icon: '🍿', tone: 'yellow' },
  { name: 'Beverages', icon: '🧃', tone: 'pink' },
  { name: 'Bakery', icon: '🥐', tone: 'sand' },
  { name: 'Personal Care', icon: '🧴', tone: 'lilac' },
  { name: 'Household Essentials', icon: '🧼', tone: 'mint' },
];

const image = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=640&q=82`;

export const products = [
  { id: 'bananas', name: 'Fresh Bananas', detail: '6 pcs · approx. 700 g', category: 'Fruits', price: 42, originalPrice: 55, image: image('photo-1571771894821-ce9b6c11b08e') },
  { id: 'apples', name: 'Royal Gala Apples', detail: '4 pcs · approx. 500 g', category: 'Fruits', price: 129, originalPrice: 159, image: image('photo-1560806887-1e4cd0b6cbd6') },
  { id: 'oranges', name: 'Nagpur Oranges', detail: '4 pcs · approx. 600 g', category: 'Fruits', price: 69, originalPrice: 85, image: image('photo-1547514701-42782101795e') },
  { id: 'strawberries', name: 'Fresh Strawberries', detail: '1 pack · 200 g', category: 'Fruits', price: 99, originalPrice: 125, image: image('photo-1464965911861-746a04b4bca6') },
  { id: 'tomatoes', name: 'Farm Fresh Tomatoes', detail: '500 g', category: 'Vegetables', price: 28, originalPrice: 35, image: image('photo-1546094096-0df4bcaaa337') },
  { id: 'potatoes', name: 'Potatoes', detail: '1 kg', category: 'Vegetables', price: 36, originalPrice: 45, image: image('photo-1518977676601-b53f82aba655') },
  { id: 'onions', name: 'Red Onions', detail: '1 kg', category: 'Vegetables', price: 39, originalPrice: 49, image: image('photo-1508747703725-719777637510') },
  { id: 'avocado', name: 'Creamy Avocado', detail: '1 pc · approx. 250 g', category: 'Vegetables', price: 89, originalPrice: 110, image: image('photo-1523049673857-eb18f1d7b578') },
  { id: 'milk', name: 'Amul Taaza Milk', detail: '1 litre · Toned milk', category: 'Dairy & Eggs', price: 68, image: image('photo-1563636619-e9143da7973b') },
  { id: 'curd', name: 'Mother Dairy Curd', detail: '400 g · Classic', category: 'Dairy & Eggs', price: 42, originalPrice: 48, image: image('photo-1488477181946-6428a0291777') },
  { id: 'eggs', name: 'Farm Fresh Eggs', detail: '6 pcs · Brown shell', category: 'Dairy & Eggs', price: 72, originalPrice: 85, image: image('photo-1506976785307-8732e854ad03') },
  { id: 'paneer', name: 'Amul Fresh Paneer', detail: '200 g', category: 'Dairy & Eggs', price: 89, originalPrice: 100, image: image('photo-1631452180519-c014fe946bc7') },
  { id: 'chips', name: "Lay's Classic Chips", detail: '52 g · Salted', category: 'Snacks', price: 20, image: image('photo-1566478989037-eec170784d0b') },
  { id: 'biscuits', name: 'Good Day Cookies', detail: '120 g · Butter', category: 'Snacks', price: 35, originalPrice: 40, image: image('photo-1558961363-fa8fdf82db35') },
  { id: 'maggi', name: 'Maggi Masala Noodles', detail: 'Pack of 2 · 140 g', category: 'Snacks', price: 28, originalPrice: 30, image: image('photo-1569718212165-3a8278d5f624') },
  { id: 'chocolate', name: 'Dark Chocolate Bites', detail: '80 g · 55% cocoa', category: 'Snacks', price: 99, originalPrice: 120, image: image('photo-1548907040-4d42baa1d5e0') },
  { id: 'cola', name: 'Coca-Cola', detail: '750 ml · Chilled', category: 'Beverages', price: 40, image: image('photo-1554866585-cd94860890b7') },
  { id: 'juice', name: 'Real Orange Juice', detail: '1 litre · No added sugar', category: 'Beverages', price: 115, originalPrice: 130, image: image('photo-1600271886742-f049cd451bba') },
  { id: 'bread', name: 'Harvest Brown Bread', detail: '400 g · Whole wheat', category: 'Bakery', price: 48, originalPrice: 55, image: image('photo-1509440159596-0249088772ff') },
  { id: 'croissant', name: 'Butter Croissants', detail: '2 pcs · Baked today', category: 'Bakery', price: 79, image: image('photo-1555507036-ab1f4038808a') },
  { id: 'shampoo', name: 'Daily Care Shampoo', detail: '180 ml · Gentle clean', category: 'Personal Care', price: 149, originalPrice: 175, image: image('photo-1608248543803-ba4f8c70ae0b') },
  { id: 'soap', name: 'Fresh Glow Bath Soap', detail: '3 bars · 300 g', category: 'Personal Care', price: 99, originalPrice: 120, image: image('photo-1600857544200-b2f666a9a2ec') },
  { id: 'dishwash', name: 'Lemon Dishwash Liquid', detail: '500 ml', category: 'Household Essentials', price: 89, originalPrice: 105, image: image('photo-1583947215259-38e31be8751f') },
  { id: 'tissues', name: 'Soft Facial Tissues', detail: '100 pulls · 2 ply', category: 'Household Essentials', price: 65, image: image('photo-1583947581924-a6d0879d4df7') },
];
