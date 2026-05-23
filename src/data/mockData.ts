export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Appetizers' | 'Mains' | 'Desserts' | 'Drinks';
  inStock: boolean;
  prepTime: number; // in minutes
  popular: boolean;
  tags: string[];
  image: string;
}

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  tableNumber: string;
  guestName: string;
  items: OrderItem[];
  totalPrice: number;
  timePlaced: string; // e.g. "10:45 AM"
  timestamp: number; // Date.now() representation for sort
  status: 'pending' | 'preparing' | 'ready' | 'delivered';
  type: 'dine-in' | 'takeaway' | 'delivery';
  notes?: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  stockLevel: number;
  unit: string;
  status: 'in-stock' | 'low-stock' | 'out-of-stock';
  reorderPoint: number;
}

export interface StaffMember {
  id: string;
  name: string;
  role: 'Admin' | 'Manager' | 'Chef' | 'Waiter' | 'Host';
  email: string;
  phone: string;
  shift: 'Morning' | 'Evening' | 'Night';
  status: 'Active' | 'Inactive';
  avatar: string;
  joiningDate: string;
  branch?: string;
  department?: string;
  employeeCode?: string;
}

export interface AttendanceRecord {
  id: string;
  staffName: string;
  role: string;
  date: string;
  clockIn: string;
  clockOut: string;
  status: 'Present' | 'Late' | 'Absent';
}

export interface SalaryRecord {
  id: string;
  staffName: string;
  role: string;
  baseSalary: number;
  overtimeHours: number;
  bonus: number;
  netPay: number;
  status: 'Paid' | 'Processing' | 'Pending';
  payPeriod: string;
}

export interface CustomerOrder {
  id: string;
  date: string;
  items: string[];
  total: number;
  status: 'completed' | 'refunded';
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  visits: number;
  totalSpent: number;
  loyaltyPoints: number;
  isVIP: boolean;
  // Enhanced CRM fields
  avatar?: string;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  joinDate: string;
  lastVisit: string;
  favoriteItem?: string;
  notes?: string;
  orderHistory?: CustomerOrder[];
  branch?: string;
  birthday?: string;
}

export interface MarketingCampaign {
  id: string;
  name: string;
  type: 'Email' | 'SMS' | 'Discount Promo';
  status: 'Active' | 'Scheduled' | 'Draft';
  reach: number;
  conversions: number;
  discountValue?: string;
  startDate: string;
}

export interface RestaurantTable {
  id: string;
  number: string;
  capacity: number;
  shape: 'square' | 'round' | 'booth';
  status: 'available' | 'occupied' | 'reserved' | 'dirty';
  currentGuest?: string;
  activeBill?: number;
  zone: 'Main Room' | 'Terrace' | 'VIP Lounge';
  waiter?: string;
}

// Curated default data to make the app look stunning
export const initialMenuItems: MenuItem[] = [
  {
    id: 'm1',
    name: 'Truffle Parmesan Fries',
    description: 'Golden crisped hand-cut potatoes tossed in aromatic black truffle oil, fresh herbs, and aged Parmigiano-Reggiano.',
    price: 14.50,
    category: 'Appetizers',
    inStock: true,
    prepTime: 8,
    popular: true,
    tags: ['Vegetarian', 'Best Seller'],
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'm2',
    name: 'Crispy Calamari Fritti',
    description: 'Tender baby squid dusted in seasoned flour, flash-fried to crisp perfection. Served with spicy smoked paprika aioli and charred lemon.',
    price: 18.00,
    category: 'Appetizers',
    inStock: true,
    prepTime: 10,
    popular: false,
    tags: ['Seafood'],
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'm3',
    name: 'Wagyu Signature Burger',
    description: '8oz flame-grilled A5 Wagyu beef patty, melted gruyère cheese, caramelized balsamic onions, butter lettuce, and truffle mayo on a toasted brioche bun.',
    price: 28.50,
    category: 'Mains',
    inStock: true,
    prepTime: 15,
    popular: true,
    tags: ['Chef Special', 'Signature'],
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'm4',
    name: 'Pan-Seared Chilean Sea Bass',
    description: 'Delicate sea bass filet served over a bed of baby asparagus, heirloom cherry tomatoes, saffron lobster reduction, and micro greens.',
    price: 42.00,
    category: 'Mains',
    inStock: true,
    prepTime: 20,
    popular: true,
    tags: ['Gluten-Free', 'Premium'],
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'm5',
    name: 'Wild Mushroom Risotto',
    description: 'Creamy Arborio rice slow-cooked with a rich porcini broth, variety of sautéed forest mushrooms, finished with fresh thyme and white truffle zest.',
    price: 24.00,
    category: 'Mains',
    inStock: true,
    prepTime: 18,
    popular: false,
    tags: ['Vegetarian', 'Gluten-Free'],
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'm6',
    name: 'Lava Chocolate Soufflé',
    description: 'Decadent dark chocolate cake with a warm flowing liquid center, served with Madagascan vanilla bean gelato and fresh raspberries.',
    price: 12.00,
    category: 'Desserts',
    inStock: true,
    prepTime: 12,
    popular: true,
    tags: ['Sweet', 'Best Seller'],
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'm7',
    name: 'Smoked Bourbon Old Fashioned',
    description: 'Premium Kentucky straight bourbon, aromatic bitters, sugar cube, stirred over single crystal ice block, cold-smoked with cherry wood chips.',
    price: 16.00,
    category: 'Drinks',
    inStock: true,
    prepTime: 5,
    popular: true,
    tags: ['Alcoholic', 'Popular'],
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'm8',
    name: 'Hibiscus Rose Mocktail',
    description: 'Refreshing organic hibiscus flower infusion, sparkling rose water, fresh squeezed lime juice, topped with dried rosebud garnish.',
    price: 9.50,
    category: 'Drinks',
    inStock: false,
    prepTime: 4,
    popular: false,
    tags: ['Non-Alcoholic', 'Vegan'],
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=500&auto=format&fit=crop&q=60'
  }
];

export const initialOrders: Order[] = [
  {
    id: 'ORD-1042',
    tableNumber: 'Table 4',
    guestName: 'Alexander Wright',
    items: [
      { name: 'Wagyu Signature Burger', quantity: 2, price: 28.50 },
      { name: 'Truffle Parmesan Fries', quantity: 1, price: 14.50 },
      { name: 'Smoked Bourbon Old Fashioned', quantity: 2, price: 16.00 }
    ],
    totalPrice: 103.50,
    timePlaced: '10 mins ago',
    timestamp: Date.now() - 10 * 60 * 1000,
    status: 'preparing',
    type: 'dine-in',
    notes: 'Medium rare on both burgers. Fries extra crispy please!'
  },
  {
    id: 'ORD-1043',
    tableNumber: 'Table 12',
    guestName: 'Sophia Loren',
    items: [
      { name: 'Pan-Seared Chilean Sea Bass', quantity: 1, price: 42.00 },
      { name: 'Wild Mushroom Risotto', quantity: 1, price: 24.00 },
      { name: 'Hibiscus Rose Mocktail', quantity: 1, price: 9.50 }
    ],
    totalPrice: 75.50,
    timePlaced: '25 mins ago',
    timestamp: Date.now() - 25 * 60 * 1000,
    status: 'ready',
    type: 'dine-in',
    notes: 'No mushrooms in the risotto if possible, severe allergy check.'
  },
  {
    id: 'ORD-1044',
    tableNumber: 'Takeaway #1',
    guestName: 'Marcus Aurelius',
    items: [
      { name: 'Truffle Parmesan Fries', quantity: 2, price: 14.50 },
      { name: 'Crispy Calamari Fritti', quantity: 1, price: 18.00 }
    ],
    totalPrice: 47.00,
    timePlaced: '2 mins ago',
    timestamp: Date.now() - 2 * 60 * 1000,
    status: 'pending',
    type: 'takeaway'
  },
  {
    id: 'ORD-1041',
    tableNumber: 'Table 8',
    guestName: 'Eleanor Vance',
    items: [
      { name: 'Wild Mushroom Risotto', quantity: 2, price: 24.00 },
      { name: 'Lava Chocolate Soufflé', quantity: 2, price: 12.00 }
    ],
    totalPrice: 72.00,
    timePlaced: '45 mins ago',
    timestamp: Date.now() - 45 * 60 * 1000,
    status: 'delivered',
    type: 'dine-in'
  }
];

export const initialTables: RestaurantTable[] = [
  { id: 't1', number: 'Table 1', capacity: 2, shape: 'square', status: 'available', zone: 'Main Room', waiter: 'Samantha C.' },
  { id: 't2', number: 'Table 2', capacity: 2, shape: 'square', status: 'reserved', currentGuest: 'Charles Darwin (7:30 PM)', zone: 'Main Room', waiter: 'Samantha C.' },
  { id: 't3', number: 'Table 3', capacity: 4, shape: 'round', status: 'dirty', zone: 'Main Room', waiter: 'Samantha C.' },
  { id: 't4', number: 'Table 4', capacity: 4, shape: 'round', status: 'occupied', currentGuest: 'Alexander Wright', activeBill: 103.50, zone: 'Terrace', waiter: 'Samantha C.' },
  { id: 't5', number: 'Table 5', capacity: 6, shape: 'booth', status: 'available', zone: 'Terrace', waiter: 'Samantha C.' },
  { id: 't6', number: 'Table 6', capacity: 6, shape: 'booth', status: 'available', zone: 'Terrace', waiter: 'Samantha C.' },
  { id: 't7', number: 'Table 7', capacity: 2, shape: 'square', status: 'available', zone: 'VIP Lounge', waiter: 'Samantha C.' },
  { id: 't8', number: 'Table 8', capacity: 4, shape: 'round', status: 'occupied', currentGuest: 'Eleanor Vance', activeBill: 72.00, zone: 'VIP Lounge', waiter: 'Samantha C.' },
  { id: 't12', number: 'Table 12', capacity: 4, shape: 'round', status: 'occupied', currentGuest: 'Sophia Loren', activeBill: 75.50, zone: 'VIP Lounge', waiter: 'Samantha C.' }
];

export const initialInventory: InventoryItem[] = [
  { id: 'i1', name: 'A5 Wagyu Beef Ribeye', category: 'Proteins', stockLevel: 18.5, unit: 'kg', status: 'low-stock', reorderPoint: 25.0 },
  { id: 'i2', name: 'Fresh Sea Bass Fillets', category: 'Proteins', stockLevel: 22.0, unit: 'kg', status: 'in-stock', reorderPoint: 15.0 },
  { id: 'i3', name: 'White Truffle Oil', category: 'Oils & Condiments', stockLevel: 4.8, unit: 'liters', status: 'in-stock', reorderPoint: 2.0 },
  { id: 'i4', name: 'Parmigiano-Reggiano Wheels', category: 'Cheese', stockLevel: 1.5, unit: 'units', status: 'low-stock', reorderPoint: 2.0 },
  { id: 'i5', name: 'Arborio Risotto Rice', category: 'Dry Goods', stockLevel: 45.0, unit: 'kg', status: 'in-stock', reorderPoint: 20.0 },
  { id: 'i6', name: 'Belgian Dark Chocolate (70%)', category: 'Dry Goods', stockLevel: 0.0, unit: 'kg', status: 'out-of-stock', reorderPoint: 10.0 },
  { id: 'i7', name: 'Kentucky Straight Bourbon', category: 'Beverages/Alcohol', stockLevel: 24.0, unit: 'bottles', status: 'in-stock', reorderPoint: 8.0 }
];

export const initialStaff: StaffMember[] = [
  { id: 's1', name: 'Chef Jean-Luc', role: 'Chef', email: 'jeanluc@maxrestro.com', phone: '+1 (555) 234-5678', shift: 'Morning', status: 'Active', avatar: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=100&auto=format&fit=crop&q=60', joiningDate: '2024-03-15', branch: 'Downtown HQ', department: 'Kitchen', employeeCode: 'MR-CHF-001' },
  { id: 's2', name: 'Samantha Collins', role: 'Manager', email: 'samantha@maxrestro.com', phone: '+1 (555) 345-6789', shift: 'Morning', status: 'Active', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=60', joiningDate: '2023-11-10', branch: 'Downtown HQ', department: 'Operations', employeeCode: 'MR-MGR-001' },
  { id: 's3', name: 'Marco Rossi', role: 'Chef', email: 'marco@maxrestro.com', phone: '+1 (555) 456-7890', shift: 'Evening', status: 'Active', avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=100&auto=format&fit=crop&q=60', joiningDate: '2024-08-01', branch: 'Uptown Branch', department: 'Kitchen', employeeCode: 'MR-CHF-002' },
  { id: 's4', name: 'David Miller', role: 'Waiter', email: 'david@maxrestro.com', phone: '+1 (555) 567-8901', shift: 'Evening', status: 'Active', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=60', joiningDate: '2025-01-20', branch: 'Uptown Branch', department: 'Front of House', employeeCode: 'MR-WTR-001' },
  { id: 's5', name: 'Eliza Bennet', role: 'Host', email: 'eliza@maxrestro.com', phone: '+1 (555) 678-9012', shift: 'Morning', status: 'Active', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=60', joiningDate: '2025-02-14', branch: 'Airport Lounge', department: 'Front of House', employeeCode: 'MR-HST-001' },
  { id: 's6', name: 'Jack Shepard', role: 'Waiter', email: 'jack@maxrestro.com', phone: '+1 (555) 789-0123', shift: 'Night', status: 'Inactive', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60', joiningDate: '2025-04-10', branch: 'Downtown HQ', department: 'Front of House', employeeCode: 'MR-WTR-002' }
];

export const initialAttendance: AttendanceRecord[] = [
  { id: 'a1', staffName: 'Chef Jean-Luc', role: 'Chef', date: '2026-05-22', clockIn: '06:45 AM', clockOut: '03:15 PM', status: 'Present' },
  { id: 'a2', staffName: 'Samantha Collins', role: 'Manager', date: '2026-05-22', clockIn: '08:05 AM', clockOut: '05:00 PM', status: 'Present' },
  { id: 'a3', staffName: 'Eliza Bennet', role: 'Host', date: '2026-05-22', clockIn: '09:15 AM', clockOut: '04:30 PM', status: 'Late' },
  { id: 'a4', staffName: 'David Miller', role: 'Waiter', date: '2026-05-22', clockIn: '03:50 PM', clockOut: '--:--', status: 'Present' },
  { id: 'a5', staffName: 'Marco Rossi', role: 'Chef', date: '2026-05-22', clockIn: '04:00 PM', clockOut: '--:--', status: 'Present' },
  { id: 'a6', staffName: 'Jack Shepard', role: 'Waiter', date: '2026-05-22', clockIn: '--:--', clockOut: '--:--', status: 'Absent' }
];

export const initialSalary: SalaryRecord[] = [
  { id: 'sal1', staffName: 'Chef Jean-Luc', role: 'Chef', baseSalary: 4500, overtimeHours: 12, bonus: 350, netPay: 5150, status: 'Paid', payPeriod: 'May 2026' },
  { id: 'sal2', staffName: 'Samantha Collins', role: 'Manager', baseSalary: 4800, overtimeHours: 5, bonus: 200, netPay: 5125, status: 'Paid', payPeriod: 'May 2026' },
  { id: 'sal3', staffName: 'Marco Rossi', role: 'Chef', baseSalary: 3800, overtimeHours: 18, bonus: 150, netPay: 4350, status: 'Processing', payPeriod: 'May 2026' },
  { id: 'sal4', staffName: 'David Miller', role: 'Waiter', baseSalary: 1800, overtimeHours: 24, bonus: 600, netPay: 2760, status: 'Pending', payPeriod: 'May 2026' },
  { id: 'sal5', staffName: 'Eliza Bennet', role: 'Host', baseSalary: 2000, overtimeHours: 8, bonus: 100, netPay: 2220, status: 'Pending', payPeriod: 'May 2026' }
];

export const initialCustomers: Customer[] = [
  {
    id: 'c1', name: 'Alexander Wright', email: 'alex.wright@gmail.com', phone: '+1 (555) 912-3456',
    visits: 24, totalSpent: 1245.50, loyaltyPoints: 1245, isVIP: true,
    tier: 'Gold', joinDate: '2023-04-12', lastVisit: '2026-05-20',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=60',
    favoriteItem: 'Wagyu Signature Burger', branch: 'Downtown HQ', birthday: '1988-07-14',
    notes: 'Prefers window seating. Allergic to shellfish. Celebrates anniversary in August.',
    orderHistory: [
      { id: 'oh1', date: '2026-05-20', items: ['Wagyu Signature Burger ×2', 'Smoked Bourbon Old Fashioned'], total: 73.00, status: 'completed' },
      { id: 'oh2', date: '2026-05-05', items: ['Pan-Seared Chilean Sea Bass', 'Truffle Parmesan Fries'], total: 56.50, status: 'completed' },
      { id: 'oh3', date: '2026-04-28', items: ['Wild Mushroom Risotto', 'Lava Chocolate Soufflé ×2'], total: 48.00, status: 'completed' },
    ]
  },
  {
    id: 'c2', name: 'Sophia Loren', email: 'sophia.loren@yahoo.com', phone: '+1 (555) 823-4567',
    visits: 18, totalSpent: 924.00, loyaltyPoints: 924, isVIP: true,
    tier: 'Silver', joinDate: '2023-09-01', lastVisit: '2026-05-22',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60',
    favoriteItem: 'Pan-Seared Chilean Sea Bass', branch: 'Uptown Branch', birthday: '1992-03-22',
    notes: 'Vegetarian options preferred. No mushrooms — severe allergy confirmed. Always orders sea bass on Fridays.',
    orderHistory: [
      { id: 'oh4', date: '2026-05-22', items: ['Pan-Seared Chilean Sea Bass', 'Wild Mushroom Risotto (no mushrooms)', 'Hibiscus Rose Mocktail'], total: 75.50, status: 'completed' },
      { id: 'oh5', date: '2026-05-14', items: ['Crispy Calamari Fritti', 'Lava Chocolate Soufflé'], total: 30.00, status: 'completed' },
    ]
  },
  {
    id: 'c3', name: 'Marcus Aurelius', email: 'marcus.aurelius@rome.org', phone: '+1 (555) 734-5678',
    visits: 8, totalSpent: 412.00, loyaltyPoints: 412, isVIP: false,
    tier: 'Bronze', joinDate: '2024-11-15', lastVisit: '2026-05-22',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60',
    favoriteItem: 'Truffle Parmesan Fries', branch: 'Airport Lounge',
    notes: 'Quick dining preference — usually takeaway. First-time diner referral from Alexander Wright.',
    orderHistory: [
      { id: 'oh6', date: '2026-05-22', items: ['Truffle Parmesan Fries ×2', 'Crispy Calamari Fritti'], total: 47.00, status: 'completed' },
      { id: 'oh7', date: '2026-04-11', items: ['Wagyu Signature Burger', 'Smoked Bourbon Old Fashioned'], total: 44.50, status: 'completed' },
    ]
  },
  {
    id: 'c4', name: 'Eleanor Vance', email: 'eleanor.vance@hillhouse.com', phone: '+1 (555) 645-6789',
    visits: 34, totalSpent: 2154.00, loyaltyPoints: 2154, isVIP: true,
    tier: 'Platinum', joinDate: '2022-12-01', lastVisit: '2026-05-22',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=60',
    favoriteItem: 'Lava Chocolate Soufflé', branch: 'Downtown HQ', birthday: '1985-11-30',
    notes: 'Our longest-standing patron. Hosts monthly book club dinners for 6–8 people. Complimentary dessert approved by management.',
    orderHistory: [
      { id: 'oh8', date: '2026-05-22', items: ['Wild Mushroom Risotto ×2', 'Lava Chocolate Soufflé ×2'], total: 72.00, status: 'completed' },
      { id: 'oh9', date: '2026-05-10', items: ['Pan-Seared Chilean Sea Bass ×2', 'Smoked Bourbon Old Fashioned ×3'], total: 132.00, status: 'completed' },
      { id: 'oh10', date: '2026-04-25', items: ['Wagyu Signature Burger ×3', 'Truffle Parmesan Fries ×2', 'Lava Chocolate Soufflé ×3'], total: 150.50, status: 'completed' },
    ]
  },
  {
    id: 'c5', name: 'Miles Davis', email: 'miles.davis@kindofblue.com', phone: '+1 (555) 556-7890',
    visits: 5, totalSpent: 285.00, loyaltyPoints: 285, isVIP: false,
    tier: 'Bronze', joinDate: '2025-03-08', lastVisit: '2026-04-30',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=60',
    favoriteItem: 'Smoked Bourbon Old Fashioned',
    notes: 'Jazz enthusiast. Enjoys late-night dining. Always requests booth seating near the bar.',
    orderHistory: [
      { id: 'oh11', date: '2026-04-30', items: ['Wagyu Signature Burger', 'Smoked Bourbon Old Fashioned ×2'], total: 60.50, status: 'completed' },
      { id: 'oh12', date: '2026-04-15', items: ['Crispy Calamari Fritti', 'Wild Mushroom Risotto'], total: 42.00, status: 'completed' },
    ]
  },
  {
    id: 'c6', name: 'Isabella Fontaine', email: 'isabella.f@design.co', phone: '+1 (555) 112-3344',
    visits: 12, totalSpent: 678.00, loyaltyPoints: 678, isVIP: false,
    tier: 'Silver', joinDate: '2024-02-14', lastVisit: '2026-05-18',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60',
    favoriteItem: 'Wild Mushroom Risotto', branch: 'Uptown Branch', birthday: '1994-02-14',
    notes: 'Interior designer. Often dines with clients. Prefers quiet corner tables.',
    orderHistory: [
      { id: 'oh13', date: '2026-05-18', items: ['Wild Mushroom Risotto ×2', 'Lava Chocolate Soufflé'], total: 60.00, status: 'completed' },
      { id: 'oh14', date: '2026-05-02', items: ['Pan-Seared Chilean Sea Bass', 'Hibiscus Rose Mocktail ×2'], total: 61.00, status: 'completed' },
    ]
  },
  {
    id: 'c7', name: 'Ravi Shankar', email: 'ravi.s@musicbox.in', phone: '+1 (555) 998-7654',
    visits: 3, totalSpent: 145.00, loyaltyPoints: 145, isVIP: false,
    tier: 'Bronze', joinDate: '2026-01-19', lastVisit: '2026-05-01',
    avatar: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=100&auto=format&fit=crop&q=60',
    favoriteItem: 'Crispy Calamari Fritti',
    notes: 'New customer. Referred by Isabella Fontaine.',
    orderHistory: [
      { id: 'oh15', date: '2026-05-01', items: ['Crispy Calamari Fritti', 'Smoked Bourbon Old Fashioned'], total: 34.00, status: 'completed' },
    ]
  },
  {
    id: 'c8', name: 'Charlotte Dubois', email: 'cdubois@frenchq.fr', phone: '+1 (555) 445-2211',
    visits: 21, totalSpent: 1085.00, loyaltyPoints: 1085, isVIP: true,
    tier: 'Gold', joinDate: '2023-06-30', lastVisit: '2026-05-15',
    avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&auto=format&fit=crop&q=60',
    favoriteItem: 'Pan-Seared Chilean Sea Bass', branch: 'Downtown HQ', birthday: '1990-09-05',
    notes: "French expat. Speaks limited English. Prefers the Chef's daily specials. Often brings a large party.",
    orderHistory: [
      { id: 'oh16', date: '2026-05-15', items: ['Pan-Seared Chilean Sea Bass ×2', 'Smoked Bourbon Old Fashioned'], total: 100.00, status: 'completed' },
      { id: 'oh17', date: '2026-04-20', items: ['Wild Mushroom Risotto', 'Lava Chocolate Soufflé ×3'], total: 60.00, status: 'completed' },
    ]
  },
];

export const initialCampaigns: MarketingCampaign[] = [
  { id: 'cp1', name: 'VIP Weekend Truffle Toast Promo', type: 'Email', status: 'Active', reach: 1450, conversions: 312, discountValue: '15% Off', startDate: '2026-05-20' },
  { id: 'cp2', name: 'Late Night Cocktails (SMS campaign)', type: 'SMS', status: 'Scheduled', reach: 890, conversions: 0, discountValue: 'Buy 1 Get 1 Appetizer', startDate: '2026-05-25' },
  { id: 'cp3', name: 'Spring Dessert Festival Kickoff', type: 'Email', status: 'Draft', reach: 0, conversions: 0, discountValue: 'Free Soufflé with 2 Mains', startDate: '2026-06-01' }
];
