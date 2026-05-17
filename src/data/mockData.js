import cate1 from '../Image/cate1.jpg';
import cate2 from '../Image/cate2.jpg';
import cate3 from '../Image/cate3.jpg';
import cate4 from '../Image/cate4.jpg';
import cate5 from '../Image/cate5.jpg';






export const mockPlants = [
  {
    id: 1,
    name: 'Monstera Deliciosa',
    price: 45.00,
    rating: 4.8,
    reviews: 124,
    image: cate1,
    images: [
      cate1,
    ],
    badges: ['Low Maintenance', 'Air Purifier'],
    purpose: 'Interior Styling',
    description: 'The Monstera Deliciosa is a striking plant known for its large, split leaves. It adds a tropical vibe to any room and is surprisingly easy to care for.',
    care: { water: 'Every 1-2 weeks', light: 'Bright indirect light', maintenance: 'Low' },
    vastu: 'Brings positive energy', placement: 'Living Room', personality: 'Bold', perfectFor: ['Beginners']
  },
  {
    id: 2,
    name: 'Snake Plant Laurentii',
    price: 32.00,
    rating: 4.9,
    reviews: 89,
    image: cate2,
    images: [cate2],
    badges: ['Air Purifier', 'Low Light Tolerant'],
    purpose: 'Better Sleep',
    description: 'A structural masterpiece that thrives on neglect.',
    care: { water: 'Every 2-3 weeks', light: 'Any light', maintenance: 'Very Low' },
    vastu: 'Absorbs toxins', placement: 'Bedroom', personality: 'Architectural', perfectFor: ['Busy People']
  },
  {
    id: 3,
    name: 'Peace Lily',
    price: 38.00,
    rating: 4.7,
    reviews: 56,
    image: cate3,
    images: [cate3],
    badges: ['Air Purifier', 'Calm Energy'],
    purpose: 'Stress Relief',
    description: 'Elegant white blooms and dark green foliage.',
    care: { water: 'Keep moist', light: 'Medium indirect', maintenance: 'Medium' },
    vastu: 'Symbolizes peace', placement: 'Bathroom', personality: 'Elegant', perfectFor: ['Meditation']
  },
  {
    id: 4,
    name: 'Jade Plant',
    price: 28.00,
    rating: 4.6,
    reviews: 112,
    image: cate4,
    images: [cate4],
    badges: ['Wealth', 'Beginner Friendly'],
    purpose: 'Wealth',
    description: 'A popular succulent known as the "Money Plant".',
    care: { water: 'Allow to dry', light: 'Bright indirect', maintenance: 'Low' },
    vastu: 'Attracts prosperity', placement: 'Entrance', personality: 'Prosperous', perfectFor: ['Gifts']
  },
  {
    id: 5,
    name: 'Fiddle Leaf Fig',
    price: 65.00,
    rating: 4.5,
    reviews: 45,
    image: cate5,
    images: [cate5],
    badges: ['Statement Plant'],
    purpose: 'Interior Styling',
    description: 'A beautiful statement plant with large, violin-shaped leaves.',
    care: { water: 'Weekly', light: 'Bright indirect', maintenance: 'High' },
    vastu: 'Good energy flow', placement: 'Living Room', personality: 'Dramatic', perfectFor: ['Experienced']
  },
  {
    id: 6,
    name: 'ZZ Plant',
    price: 35.00,
    rating: 4.9,
    reviews: 150,
    image: cate1,
    images: [cate1],
    badges: ['Low Maintenance', 'Low Light Tolerant'],
    purpose: 'Productivity',
    description: 'Almost impossible to kill, with waxy, dark green leaves.',
    care: { water: 'Every 3-4 weeks', light: 'Any light', maintenance: 'Very Low' },
    vastu: 'Steady growth', placement: 'Office Desk', personality: 'Resilient', perfectFor: ['Beginners', 'Offices']
  },
  {
    id: 7,
    name: 'Terracotta Cylinder Pot',
    price: 18.00,
    rating: 4.7,
    reviews: 32,
    image: cate2,
    images: [cate2],
    badges: ['Accessories', 'Handmade'],
    purpose: 'Accessories',
    description: 'Premium porous terracotta pot allowing soil to breathe. Comes with drainage hole and saucer.',
    care: { water: 'N/A', light: 'N/A', maintenance: 'Wipe clean' },
    vastu: 'Earthy element grounding energy.', placement: 'Anywhere', personality: 'Rustic', perfectFor: ['Succulents']
  },
  {
    id: 8,
    name: 'Premium Potting Mix (5L)',
    price: 12.00,
    rating: 4.8,
    reviews: 95,
    image: cate3,
    images: [cate3],
    badges: ['Accessories', 'Organic'],
    purpose: 'Accessories',
    description: 'A perfectly balanced organic mix with perlite, peat moss, and compost for optimal root health.',
    care: { water: 'N/A', light: 'N/A', maintenance: 'Store dry' },
    vastu: 'Nourishes life', placement: 'N/A', personality: 'Rich', perfectFor: ['All indoor plants']
  }
];

export const mockCategories = [
  { id: 1, name: 'Air Purifying', image: cate1 },
  { id: 2, name: 'Low Maintenance', image: cate2 },
  { id: 3, name: 'Wealth & Prosperity', image: cate3 },
  { id: 4, name: 'Pet Friendly', image: cate4 },
  { id: 5, name: 'Accessories & Care', image: cate5 },
];
