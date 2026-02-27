export const CATEGORIES = [
  { id: 'super-value', name: '超值套餐', icon: '🍱' },
  { id: 'main-dishes', name: '主食', icon: '🍜' },
  { id: 'cold-noodles', name: '经典凉皮', icon: '🥢' },
  { id: 'must-haves', name: '进店必点', icon: '🫓' },
  { id: 'wontons', name: '小馄饨', icon: '🥟' },
  { id: 'snacks', name: '小吃', icon: '🍟' },
];

export const MENU_ITEMS = [
  {
    id: '1',
    categoryId: 'super-value',
    name: '大刀凉皮套餐',
    description: '招牌凉皮 + 肉饼 + 饮料',
    price: 17.8,
    image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&q=80&w=1000',
    tag: '销量榜首',
  },
  {
    id: '2',
    categoryId: 'super-value',
    name: '招牌必点套餐',
    description: '酸辣粉 + 肉饼 + 饮料',
    price: 19.9,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=1000',
    tag: '人气',
  },
  {
    id: '3',
    categoryId: 'main-dishes',
    name: '酸辣粉',
    description: '经典酸辣口味，微辣',
    price: 7.9,
    image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&q=80&w=1000',
  },
  {
    id: '4',
    categoryId: 'must-haves',
    name: '梅干菜大刀肉饼',
    description: '外酥里嫩，香脆可口',
    price: 6.0,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=1000',
  },
  {
    id: '5',
    categoryId: 'wontons',
    name: '鲜肉小馄饨',
    description: '现包现煮，鲜美多汁',
    price: 12.0,
    image: 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?auto=format&fit=crop&q=80&w=1000',
  },
];

export const ORDERS = [
  {
    id: 'ORD-001',
    storeName: '钱塘福雷德店',
    status: '已完成',
    items: [
      { name: '梅干菜大刀肉饼', quantity: 1, price: 6.0 },
      { name: '鲜肉小馄饨', quantity: 1, price: 9.0 },
    ],
    total: 15.0,
    date: '2023-10-25',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=1000',
  },
  {
    id: 'ORD-002',
    storeName: '钱塘福雷德店',
    status: '已完成',
    items: [
      { name: '酸辣粉', quantity: 1, price: 7.9 },
    ],
    total: 7.9,
    date: '2023-10-20',
    image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&q=80&w=1000',
  },
  {
    id: 'ORD-003',
    storeName: '钱塘福雷德店',
    status: '已完成',
    items: [
      { name: '梅干菜大刀肉饼', quantity: 1, price: 6.0 },
    ],
    total: 6.0,
    date: '2023-10-15',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=1000',
  },
];
