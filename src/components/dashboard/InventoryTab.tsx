'use client';

import React, { useState } from 'react';
import { 
  Package, 
  Search, 
  AlertTriangle, 
  RefreshCw, 
  ArrowDown, 
  ArrowUp,
  Filter,
  CheckCircle2,
  Settings,
  Plus,
  History,
  FileText,
  BookOpen,
  TrendingUp,
  Truck,
  Calendar,
  DollarSign,
  Utensils,
  ChevronRight,
  Info,
  X,
  PlusCircle,
  Clock,
  Sparkles,
  BarChart3
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { InventoryItem } from '@/data/mockData';

interface InventoryTabProps {
  inventory: InventoryItem[];
  setInventory: React.Dispatch<React.SetStateAction<InventoryItem[]>>;
}

// -------------------------------------------------------------
// ERP Recipe Interfaces and Datasets
// -------------------------------------------------------------
interface RecipeIngredient {
  inventoryItemId: string;
  name: string;
  portionQty: number; // e.g., 0.25 for kg, or 2 for units
  unit: string;
}

interface Recipe {
  id: string;
  name: string;
  category: 'Appetizers' | 'Mains' | 'Desserts' | 'Drinks';
  menuPrice: number;
  portionCost: number; // Raw cost of goods
  prepTime: number; // minutes
  ingredients: RecipeIngredient[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

const RECIPES_DATA: Recipe[] = [
  {
    id: 'rec-1',
    name: 'Wagyu Signature Burger',
    category: 'Mains',
    menuPrice: 28.50,
    portionCost: 11.20,
    prepTime: 15,
    difficulty: 'Medium',
    ingredients: [
      { inventoryItemId: 'i1', name: 'A5 Wagyu Beef Ribeye', portionQty: 0.25, unit: 'kg' },
      { inventoryItemId: 'i3', name: 'White Truffle Oil', portionQty: 0.02, unit: 'liters' },
      { inventoryItemId: 'i4', name: 'Parmigiano-Reggiano Wheels', portionQty: 0.05, unit: 'units' }
    ]
  },
  {
    id: 'rec-2',
    name: 'Pan-Seared Chilean Sea Bass',
    category: 'Mains',
    menuPrice: 42.00,
    portionCost: 16.50,
    prepTime: 20,
    difficulty: 'Hard',
    ingredients: [
      { inventoryItemId: 'i2', name: 'Fresh Sea Bass Fillets', portionQty: 0.30, unit: 'kg' },
      { inventoryItemId: 'i3', name: 'White Truffle Oil', portionQty: 0.015, unit: 'liters' }
    ]
  },
  {
    id: 'rec-3',
    name: 'Wild Mushroom Risotto',
    category: 'Mains',
    menuPrice: 24.00,
    portionCost: 5.80,
    prepTime: 18,
    difficulty: 'Medium',
    ingredients: [
      { inventoryItemId: 'i5', name: 'Arborio Risotto Rice', portionQty: 0.18, unit: 'kg' },
      { inventoryItemId: 'i3', name: 'White Truffle Oil', portionQty: 0.02, unit: 'liters' },
      { inventoryItemId: 'i4', name: 'Parmigiano-Reggiano Wheels', portionQty: 0.04, unit: 'units' }
    ]
  },
  {
    id: 'rec-4',
    name: 'Truffle Parmesan Fries',
    category: 'Appetizers',
    menuPrice: 14.50,
    portionCost: 2.10,
    prepTime: 8,
    difficulty: 'Easy',
    ingredients: [
      { inventoryItemId: 'i3', name: 'White Truffle Oil', portionQty: 0.01, unit: 'liters' },
      { inventoryItemId: 'i4', name: 'Parmigiano-Reggiano Wheels', portionQty: 0.03, unit: 'units' }
    ]
  },
  {
    id: 'rec-5',
    name: 'Lava Chocolate Soufflé',
    category: 'Desserts',
    menuPrice: 12.00,
    portionCost: 3.40,
    prepTime: 12,
    difficulty: 'Hard',
    ingredients: [
      { inventoryItemId: 'i6', name: 'Belgian Dark Chocolate (70%)', portionQty: 0.15, unit: 'kg' }
    ]
  },
  {
    id: 'rec-6',
    name: 'Smoked Bourbon Old Fashioned',
    category: 'Drinks',
    menuPrice: 16.00,
    portionCost: 3.10,
    prepTime: 5,
    difficulty: 'Easy',
    ingredients: [
      { inventoryItemId: 'i7', name: 'Kentucky Straight Bourbon', portionQty: 0.08, unit: 'bottles' }
    ]
  }
];

// -------------------------------------------------------------
// ERP Transaction & Purchase Interfaces
// -------------------------------------------------------------
interface StockTransaction {
  id: string;
  timestamp: string;
  itemId: string;
  itemName: string;
  type: 'Culinary Sales' | 'Manual Replenish' | 'Supplier Receipt' | 'Wastage Spoilage';
  qtyChange: number;
  unit: string;
  operator: string;
  notes: string;
}

interface PurchaseOrder {
  id: string;
  date: string;
  supplier: string;
  cost: number;
  status: 'Pending Receipt' | 'Delivered' | 'Cancelled';
  itemSummary: string;
  details: {
    itemId: string;
    itemName: string;
    qty: number;
    unit: string;
    unitPrice: number;
  }[];
}

export default function InventoryTab({ inventory, setInventory }: InventoryTabProps) {
  // Page Navigation Tabs (1. Inventory, 2. Transactions, 3. Purchases, 4. Recipes)
  const [activeSubTab, setActiveSubTab] = useState<'inventory' | 'recipes' | 'transactions' | 'purchases'>('inventory');

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'All' | 'Low Stock' | 'Out of Stock' | 'In Stock'>('All');

  // Modal Control
  const [isAddStockModalOpen, setIsAddStockModalOpen] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  // Form states for adding stock/PO
  const [formItemId, setFormItemId] = useState('');
  const [formTrxType, setFormTrxType] = useState<'Manual Replenish' | 'Supplier Receipt' | 'Wastage Spoilage'>('Supplier Receipt');
  const [formQty, setFormQty] = useState<number>(10);
  const [formSupplier, setFormSupplier] = useState('Valley Meats Corp');
  const [formCost, setFormCost] = useState<number>(150);
  const [formBatchCode, setFormBatchCode] = useState('LOT-2026-');
  const [formNotes, setFormNotes] = useState('');

  // -------------------------------------------------------------
  // Dynamic ERP States (Preserved in frontend mock context)
  // -------------------------------------------------------------
  const [transactions, setTransactions] = useState<StockTransaction[]>([
    {
      id: 'TRX-901',
      timestamp: '2026-05-22 10:45 AM',
      itemId: 'i1',
      itemName: 'A5 Wagyu Beef Ribeye',
      type: 'Culinary Sales',
      qtyChange: -0.50,
      unit: 'kg',
      operator: 'Chef Jean-Luc',
      notes: 'Prepared 2 portions of Wagyu Signature Burger'
    },
    {
      id: 'TRX-902',
      timestamp: '2026-05-22 09:15 AM',
      itemId: 'i3',
      itemName: 'White Truffle Oil',
      type: 'Manual Replenish',
      qtyChange: 5.0,
      unit: 'liters',
      operator: 'Samantha Collins',
      notes: 'Monthly bar & kitchen backup bottles replenished'
    },
    {
      id: 'TRX-903',
      timestamp: '2026-05-22 08:00 AM',
      itemId: 'i2',
      itemName: 'Fresh Sea Bass Fillets',
      type: 'Wastage Spoilage',
      qtyChange: -1.50,
      unit: 'kg',
      operator: 'Marco Rossi',
      notes: 'Expired stock logged from raw display fridge'
    },
    {
      id: 'TRX-904',
      timestamp: '2026-05-21 06:30 PM',
      itemId: 'i7',
      itemName: 'Kentucky Straight Bourbon',
      type: 'Supplier Receipt',
      qtyChange: 24.0,
      unit: 'bottles',
      operator: 'Samantha Collins',
      notes: 'Processed PO-803 delivery from Global Wines & Spirits'
    }
  ]);

  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([
    {
      id: 'PO-801',
      date: '2026-05-20',
      supplier: 'Valley Meats Corp',
      cost: 900.00,
      status: 'Delivered',
      itemSummary: '20.0 kg of A5 Wagyu Beef',
      details: [
        { itemId: 'i1', itemName: 'A5 Wagyu Beef Ribeye', qty: 20.0, unit: 'kg', unitPrice: 45.00 }
      ]
    },
    {
      id: 'PO-802',
      date: '2026-05-21',
      supplier: 'FreshCatch Ltd',
      cost: 330.00,
      status: 'Delivered',
      itemSummary: '22.0 kg of Sea Bass Fillets',
      details: [
        { itemId: 'i2', itemName: 'Fresh Sea Bass Fillets', qty: 22.0, unit: 'kg', unitPrice: 15.00 }
      ]
    },
    {
      id: 'PO-803',
      date: '2026-05-22',
      supplier: 'Global Wines & Spirits',
      cost: 480.00,
      status: 'Pending Receipt',
      itemSummary: '24 Bottles Kentucky Bourbon',
      details: [
        { itemId: 'i7', itemName: 'Kentucky Straight Bourbon', qty: 24.0, unit: 'bottles', unitPrice: 20.00 }
      ]
    }
  ]);

  // -------------------------------------------------------------
  // ERP Calculations & Filters
  // -------------------------------------------------------------
  const totalStockValue = inventory.reduce((acc, item) => {
    // Estimating ingredient base prices for ERP valuation
    const priceMap: { [key: string]: number } = {
      'i1': 45.00, // Wagyu
      'i2': 15.00, // Sea Bass
      'i3': 35.00, // Truffle Oil
      'i4': 120.00, // Parmigiano Wheel
      'i5': 2.50,  // arborio
      'i6': 18.00, // Chocolate
      'i7': 20.00  // Bourbon
    };
    return acc + (item.stockLevel * (priceMap[item.id] || 5.00));
  }, 0);

  const lowStockCount = inventory.filter(i => i.status === 'low-stock').length;
  const outOfStockCount = inventory.filter(i => i.status === 'out-of-stock').length;

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filterType === 'Low Stock') return matchesSearch && item.status === 'low-stock';
    if (filterType === 'Out of Stock') return matchesSearch && item.status === 'out-of-stock';
    if (filterType === 'In Stock') return matchesSearch && item.status === 'in-stock';
    return matchesSearch;
  });

  // Calculate maximum capacity for a healthy visual bar
  const getCapacityLimit = (unit: string) => {
    if (unit === 'kg') return 50.0;
    if (unit === 'liters') return 10.0;
    if (unit === 'units') return 5.0;
    if (unit === 'bottles') return 36.0;
    return 100.0;
  };

  // Helper to color levels
  const getPercentageColor = (pct: number) => {
    if (pct <= 0) return 'bg-rose-500';
    if (pct < 25) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  // -------------------------------------------------------------
  // Operations & Adjustments Handlers
  // -------------------------------------------------------------
  const handleQuickRestock = (id: string) => {
    setInventory(prev => prev.map(item => {
      if (item.id === id) {
        const addedQty = item.unit === 'units' || item.unit === 'bottles' ? 5 : 15;
        const newQty = item.stockLevel + addedQty;
        
        // Add log
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' ' + new Date().toLocaleDateString([], { month: '2-digit', day: '2-digit' });
        const newTrx: StockTransaction = {
          id: `TRX-${Math.floor(100 + Math.random() * 900)}`,
          timestamp: timestamp,
          itemId: item.id,
          itemName: item.name,
          type: 'Manual Replenish',
          qtyChange: addedQty,
          unit: item.unit,
          operator: 'Samantha Collins',
          notes: 'Instant replenishment from listing quick button'
        };
        setTransactions(prevTrx => [newTrx, ...prevTrx]);

        return {
          ...item,
          stockLevel: newQty,
          status: newQty > item.reorderPoint ? 'in-stock' : 'low-stock'
        };
      }
      return item;
    }));
  };

  // Process a pending purchase delivery order (triggers automatic stock sync!)
  const handleProcessPO = (poId: string) => {
    const po = purchaseOrders.find(p => p.id === poId);
    if (!po || po.status !== 'Pending Receipt') return;

    // 1. Update stock levels for all items in the purchase order details
    setInventory(prevInv => prevInv.map(item => {
      const matchItem = po.details.find(d => d.itemId === item.id);
      if (matchItem) {
        const newQty = item.stockLevel + matchItem.qty;
        return {
          ...item,
          stockLevel: newQty,
          status: newQty > item.reorderPoint ? 'in-stock' : 'low-stock'
        };
      }
      return item;
    }));

    // 2. Append history transaction entries
    const timestamp = new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newTrxs: StockTransaction[] = po.details.map(d => ({
      id: `TRX-${Math.floor(100 + Math.random() * 900)}`,
      timestamp: timestamp,
      itemId: d.itemId,
      itemName: d.itemName,
      type: 'Supplier Receipt',
      qtyChange: d.qty,
      unit: d.unit,
      operator: 'Samantha Collins',
      notes: `Received cargo shipment from ${po.supplier} (PO ${po.id})`
    }));
    setTransactions(prevTrx => [...newTrxs, ...prevTrx]);

    // 3. Mark purchase order as Delivered
    setPurchaseOrders(prev => prev.map(p => 
      p.id === poId ? { ...p, status: 'Delivered' } : p
    ));

    alert(`Successfully processed Supplier Delivery ${poId}! Stock metrics updated reactively.`);
  };

  // Prepare Recipe: Deducts portion quantities from active stock levels reactively!
  const handleSimulatePrepareRecipe = (recipe: Recipe) => {
    let canPrepare = true;
    let missingIngredients: string[] = [];

    // Verify if stock levels support preparing this gourmet portion
    recipe.ingredients.forEach(ing => {
      const invItem = inventory.find(i => i.id === ing.inventoryItemId);
      if (!invItem || invItem.stockLevel < ing.portionQty) {
        canPrepare = false;
        missingIngredients.push(ing.name);
      }
    });

    if (!canPrepare) {
      alert(`❌ CRITICAL DEDUCTION ALERT: Cannot prepare ${recipe.name}! Crucial ingredients are stocked out: ${missingIngredients.join(', ')}.`);
      return;
    }

    // Deduct stock levels in local context state
    setInventory(prevInv => prevInv.map(item => {
      const ingredientPortion = recipe.ingredients.find(ing => ing.inventoryItemId === item.id);
      if (ingredientPortion) {
        const newQty = Math.max(0, item.stockLevel - ingredientPortion.portionQty);
        return {
          ...item,
          stockLevel: newQty,
          status: newQty === 0 ? 'out-of-stock' : newQty <= item.reorderPoint ? 'low-stock' : 'in-stock'
        };
      }
      return item;
    }));

    // Add transaction history entries
    const timestamp = new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newTrxs: StockTransaction[] = recipe.ingredients.map(ing => ({
      id: `TRX-${Math.floor(100 + Math.random() * 900)}`,
      timestamp: timestamp,
      itemId: ing.inventoryItemId,
      itemName: ing.name,
      type: 'Culinary Sales',
      qtyChange: -ing.portionQty,
      unit: ing.unit,
      operator: 'Chef Jean-Luc',
      notes: `Deducted portion to prepare 1 serving of ${recipe.name}`
    }));
    setTransactions(prevTrx => [...newTrxs, ...prevTrx]);

    alert(`🍽️ Culinary Serving Prepared: 1 portion of "${recipe.name}" has been routed! Raw ingredient cost: $${recipe.portionCost.toFixed(2)}. Menu Price: $${recipe.menuPrice.toFixed(2)}. In-stock balances updated.`);
  };

  // Submit complete custom add stock modal form
  const handleAddStockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formItemId) return;

    const matchedItem = inventory.find(i => i.id === formItemId);
    if (!matchedItem) return;

    const actualQtyChange = formTrxType === 'Wastage Spoilage' ? -formQty : formQty;
    const newQty = Math.max(0, matchedItem.stockLevel + actualQtyChange);

    // 1. Sync inventory
    setInventory(prev => prev.map(item => 
      item.id === formItemId ? {
        ...item,
        stockLevel: newQty,
        status: newQty === 0 ? 'out-of-stock' : newQty <= item.reorderPoint ? 'low-stock' : 'in-stock'
      } : item
    ));

    const timestamp = new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // 2. Add transaction timeline item
    const newTrx: StockTransaction = {
      id: `TRX-${Math.floor(100 + Math.random() * 900)}`,
      timestamp: timestamp,
      itemId: matchedItem.id,
      itemName: matchedItem.name,
      type: formTrxType,
      qtyChange: actualQtyChange,
      unit: matchedItem.unit,
      operator: 'Samantha Collins',
      notes: formNotes || `${formTrxType.replace('Manual', 'Manually')} adjustment processed. Batch: ${formBatchCode}`
    };
    setTransactions(prev => [newTrx, ...prev]);

    // 3. Add to purchases if supplier transaction
    if (formTrxType === 'Supplier Receipt') {
      const newPO: PurchaseOrder = {
        id: `PO-${Math.floor(800 + Math.random() * 100)}`,
        date: new Date().toISOString().split('T')[0],
        supplier: formSupplier,
        cost: formCost,
        status: 'Delivered',
        itemSummary: `${formQty} ${matchedItem.unit} of ${matchedItem.name}`,
        details: [
          { itemId: matchedItem.id, itemName: matchedItem.name, qty: formQty, unit: matchedItem.unit, unitPrice: formCost / formQty }
        ]
      };
      setPurchaseOrders(prev => [newPO, ...prev]);
    }

    setIsAddStockModalOpen(false);
    setFormNotes('');
  };

  const handleOpenAddStockModal = () => {
    if (inventory.length > 0) {
      setFormItemId(inventory[0].id);
    }
    setFormTrxType('Supplier Receipt');
    setFormQty(10);
    setFormNotes('');
    setIsAddStockModalOpen(true);
  };

  return (
    <div className="space-y-6">
      
      {/* Tab Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white flex items-center gap-2">
            <Package className="h-6 w-6 text-orange-500" />
            Inventory & Recipes ERP
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Enterprise command center monitoring levels, recipe margins, and PO transactions
          </p>
        </div>
        <div className="flex items-center gap-2">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleOpenAddStockModal}
            className="flex items-center space-x-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 shadow-md shadow-orange-500/10 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Post Transaction</span>
          </motion.button>
        </div>
      </div>

      {/* Critical Stock Shortage Banner */}
      {(lowStockCount > 0 || outOfStockCount > 0) && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-red-200/60 dark:border-red-950/45 bg-linear-to-r from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/10 p-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-3xs"
        >
          <div className="flex items-center space-x-3 text-red-700 dark:text-red-400">
            <div className="p-2 bg-red-500 text-white rounded-lg animate-pulse">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm uppercase tracking-wider">CRITICAL INVENTORY ALERT</h4>
              <p className="text-xs text-zinc-650 dark:text-zinc-300 font-medium">
                {outOfStockCount} ingredients are **stocked out** and {lowStockCount} require immediate purchase orders to avoid food preparation delays.
              </p>
            </div>
          </div>
          
          <button 
            onClick={() => {
              // Quick replenish criticals
              setInventory(prev => prev.map(item => 
                item.status !== 'in-stock' 
                  ? { ...item, stockLevel: item.reorderPoint * 2, status: 'in-stock' }
                  : item
              ));
              // Insert batch transaction
              const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' ' + new Date().toLocaleDateString([], { month: '2-digit', day: '2-digit' });
              const emergencyTrx: StockTransaction = {
                id: `TRX-999`,
                timestamp: timestamp,
                itemId: 'all',
                itemName: 'Multiple Critical Items',
                type: 'Supplier Receipt',
                qtyChange: 1,
                unit: 'lots',
                operator: 'Samantha Collins',
                notes: 'Emergency automatic bulk supplier replenishing processed'
              };
              setTransactions(prev => [emergencyTrx, ...prev]);
              alert('Automatic supplier dispatch triggered: All critical stocks replenished immediately!');
            }}
            className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md cursor-pointer transition-all whitespace-nowrap"
          >
            Auto-Order All Criticals
          </button>
        </motion.div>
      )}

      {/* Advanced sub-navigation pages toggle */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800">
        {[
          { id: 'inventory', label: 'Inventory list', icon: Package },
          { id: 'recipes', label: 'Recipe management', icon: BookOpen },
          { id: 'transactions', label: 'Stock history', icon: History },
          { id: 'purchases', label: 'Purchase entries', icon: FileText }
        ].map(tab => {
          const TabIcon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`py-3 px-4 font-bold text-xs uppercase tracking-wider border-b-2 transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap
                ${isActive 
                  ? 'border-orange-500 text-orange-500 font-extrabold' 
                  : 'border-transparent text-zinc-400 hover:text-zinc-650 dark:hover:text-zinc-200'}`}
            >
              <TabIcon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Dynamic Sub-tab page layouts */}
      <AnimatePresence mode="wait">
        
        {/* SUBTAB 1: INVENTORY TABLE */}
        {activeSubTab === 'inventory' && (
          <motion.div 
            key="inventory-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Metric Stock Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Valuation', val: `$${totalStockValue.toFixed(2)}`, desc: 'Estimated raw cost', icon: DollarSign, text: 'text-zinc-850 dark:text-white' },
                { label: 'Stocked Out', val: `${outOfStockCount} Items`, desc: 'Urgent attention', icon: AlertTriangle, text: outOfStockCount > 0 ? 'text-red-500 font-black' : 'text-zinc-400' },
                { label: 'Low Stock Limit', val: `${lowStockCount} Items`, desc: 'Needs replenishing', icon: Clock, text: lowStockCount > 0 ? 'text-amber-500 font-black' : 'text-zinc-400' },
                { label: 'Valued categories', val: '6 categories', desc: 'Fresh & dry stocks', icon: BarChart3, text: 'text-orange-500' }
              ].map((card, idx) => {
                const CardIcon = card.icon;
                return (
                  <div key={idx} className="p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-3xs flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-zinc-400 font-black uppercase tracking-wider block">{card.label}</span>
                      <h4 className={`text-lg font-extrabold mt-1 ${card.text}`}>{card.val}</h4>
                      <span className="text-[9px] text-zinc-400 mt-0.5 block">{card.desc}</span>
                    </div>
                    <div className="p-2 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-800">
                      <CardIcon className="h-4.5 w-4.5 text-zinc-400" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Filter toolbar */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-zinc-50 dark:bg-zinc-900/20 p-3 rounded-xl border border-zinc-200/80 dark:border-zinc-800">
              <div className="relative w-full sm:w-80">
                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input 
                  type="text"
                  placeholder="Search raw ingredients, categories..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full rounded-lg border border-zinc-200 bg-white py-1.5 pl-9 pr-4 text-xs outline-hidden focus:border-orange-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
                />
              </div>

              {/* Status pills selector */}
              <div className="flex bg-zinc-200/60 dark:bg-zinc-950 p-1 rounded-lg w-full sm:w-auto overflow-x-auto">
                {['All', 'In Stock', 'Low Stock', 'Out of Stock'].map(type => (
                  <button
                    key={type}
                    onClick={() => setFilterType(type as any)}
                    className={`px-3 py-1 text-[10px] font-extrabold uppercase rounded-md transition-all whitespace-nowrap cursor-pointer
                      ${filterType === type 
                        ? 'bg-white text-zinc-800 dark:bg-zinc-900 dark:text-white shadow-xs' 
                        : 'text-zinc-400 hover:text-zinc-650 dark:hover:text-zinc-200'}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Table Listing */}
            <div className="rounded-xl border border-zinc-250 dark:border-zinc-850 bg-white dark:bg-zinc-900/30 overflow-hidden shadow-3xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-zinc-200 bg-zinc-50/50 dark:border-zinc-850 dark:bg-zinc-950 text-[10px] font-black uppercase tracking-wider text-zinc-400">
                      <th className="py-3 px-5">Ingredient Detail</th>
                      <th className="py-3 px-5">Category</th>
                      <th className="py-3 px-5">Level & Max Capacity</th>
                      <th className="py-3 px-5">Min Point</th>
                      <th className="py-3 px-5">Safety status</th>
                      <th className="py-3 px-5 text-right">Adjust Stock</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 font-medium">
                    {filteredInventory.map(item => {
                      const capacity = getCapacityLimit(item.unit);
                      const levelPercentage = Math.min(100, Math.max(0, (item.stockLevel / capacity) * 100));

                      return (
                        <tr key={item.id} className="hover:bg-zinc-50/40 dark:hover:bg-zinc-900/20 transition-colors">
                          <td className="py-4 px-5">
                            <span className="font-extrabold text-zinc-800 dark:text-zinc-100 block">{item.name}</span>
                            <span className="text-[9px] text-zinc-400 block font-mono">ING-{item.id}</span>
                          </td>
                          <td className="py-4 px-5 text-zinc-555 dark:text-zinc-400">
                            {item.category}
                          </td>
                          {/* visual progress remaining indicator */}
                          <td className="py-4 px-5">
                            <div className="flex items-center space-x-3">
                              <span className="font-mono text-zinc-700 dark:text-zinc-300 w-16">
                                {item.stockLevel.toFixed(1)} {item.unit}
                              </span>
                              <div className="w-24 bg-zinc-150 dark:bg-zinc-800 h-2 rounded-full overflow-hidden relative" title={`Capacity: ${capacity} ${item.unit}`}>
                                <div 
                                  className={`h-full ${getPercentageColor(levelPercentage)} transition-all duration-300`} 
                                  style={{ width: `${levelPercentage}%` }}
                                ></div>
                              </div>
                              <span className="text-[9px] text-zinc-400 font-bold font-mono">
                                {Math.round(levelPercentage)}%
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-5 font-mono text-zinc-450">
                            {item.reorderPoint.toFixed(1)} {item.unit}
                          </td>
                          {/* status badges */}
                          <td className="py-4 px-5">
                            <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-black uppercase border tracking-wider
                              ${item.status === 'in-stock' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-450 dark:border-emerald-900/30' : ''}
                              ${item.status === 'low-stock' ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-450 dark:border-amber-900/30 animate-pulse' : ''}
                              ${item.status === 'out-of-stock' ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/20 dark:text-red-450 dark:border-red-900/30 animate-pulse' : ''}
                            `}>
                              {item.status.replace('-', ' ')}
                            </span>
                          </td>
                          <td className="py-4 px-5 text-right">
                            <button 
                              onClick={() => handleQuickRestock(item.id)}
                              className="inline-flex items-center space-x-1 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 font-bold text-orange-500 hover:bg-orange-50/5 hover:border-orange-500 transition-all cursor-pointer"
                            >
                              <PlusCircle className="h-3.5 w-3.5" />
                              <span>Restock</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}

                    {filteredInventory.length === 0 && (
                      <tr>
                        <td colSpan={6} className="py-12 text-center text-zinc-400 italic">
                          No ingredients found matching filters.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* SUBTAB 2: RECIPE MANAGEMENT */}
        {activeSubTab === 'recipes' && (
          <motion.div 
            key="recipes-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Recipes Cards list */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex justify-between items-center bg-zinc-50 dark:bg-zinc-900/20 p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800">
                <span className="text-xs font-bold text-zinc-500">Gourmet Culinary Recipes</span>
                <span className="text-[10px] text-zinc-400">Linked to active stock levels</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {RECIPES_DATA.map(recipe => {
                  const profit = recipe.menuPrice - recipe.portionCost;
                  const marginPct = (profit / recipe.menuPrice) * 100;

                  // Check preparation viability based on active stock levels
                  let preparationCount = 999;
                  recipe.ingredients.forEach(ing => {
                    const matchedItem = inventory.find(i => i.id === ing.inventoryItemId);
                    if (matchedItem) {
                      const possibleCount = Math.floor(matchedItem.stockLevel / ing.portionQty);
                      if (possibleCount < preparationCount) {
                        preparationCount = possibleCount;
                      }
                    } else {
                      preparationCount = 0;
                    }
                  });

                  return (
                    <div 
                      key={recipe.id}
                      onClick={() => setSelectedRecipe(recipe)}
                      className={`p-4 bg-white dark:bg-zinc-900 border rounded-xl shadow-3xs cursor-pointer transition-all hover:shadow-md flex flex-col justify-between
                        ${selectedRecipe?.id === recipe.id ? 'border-orange-500 ring-2 ring-orange-500/10' : 'border-zinc-200 dark:border-zinc-800'}`}
                    >
                      <div>
                        <div className="flex justify-between items-start">
                          <span className="text-[9px] font-black uppercase text-orange-500 tracking-wider">{recipe.category}</span>
                          <span className={`text-[8px] font-extrabold px-1.5 py-0.2 rounded-full border
                            ${recipe.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-700 border-emerald-250 dark:bg-emerald-950/20 dark:text-emerald-400' : ''}
                            ${recipe.difficulty === 'Medium' ? 'bg-amber-50 text-amber-700 border-amber-250 dark:bg-amber-950/20 dark:text-amber-450' : ''}
                            ${recipe.difficulty === 'Hard' ? 'bg-rose-50 text-rose-700 border-rose-250 dark:bg-rose-950/20 dark:text-rose-450' : ''}
                          `}>
                            {recipe.difficulty}
                          </span>
                        </div>

                        <h4 className="font-extrabold text-zinc-900 dark:text-white mt-1.5 text-sm">{recipe.name}</h4>
                        
                        {/* Cost margin details */}
                        <div className="grid grid-cols-3 gap-2 mt-3 p-2 bg-zinc-50 dark:bg-zinc-950 rounded-lg text-[10px] font-semibold border border-zinc-150 dark:border-zinc-850">
                          <div>
                            <span className="text-zinc-400 block text-[8px] uppercase">Menu Price</span>
                            <span className="text-zinc-850 dark:text-white">${recipe.menuPrice.toFixed(2)}</span>
                          </div>
                          <div>
                            <span className="text-zinc-400 block text-[8px] uppercase">COGS Cost</span>
                            <span className="text-zinc-850 dark:text-white">${recipe.portionCost.toFixed(2)}</span>
                          </div>
                          <div>
                            <span className="text-zinc-400 block text-[8px] uppercase">Margin</span>
                            <span className="text-emerald-500 font-extrabold">{marginPct.toFixed(0)}%</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 pt-2.5 border-t border-zinc-150 dark:border-zinc-850 flex items-center justify-between text-[10px] text-zinc-400 font-bold">
                        <span className="flex items-center gap-1">
                          <Utensils className="h-3 w-3 text-orange-500" />
                          {recipe.ingredients.length} ingredients
                        </span>
                        
                        <span className={`font-black
                          ${preparationCount === 0 ? 'text-red-500 animate-pulse' : 
                            preparationCount <= 5 ? 'text-amber-500' : 
                            'text-zinc-450'}`}>
                          Servings ready: {preparationCount}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recipe Detail Slide Panel */}
            <div className="lg:col-span-1">
              <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-3xs sticky top-4 min-h-[300px]">
                {selectedRecipe ? (
                  <div className="space-y-5">
                    <div>
                      <span className="text-[9px] font-black uppercase text-orange-500 tracking-widest">{selectedRecipe.category} Recipe</span>
                      <h3 className="text-base font-extrabold text-zinc-950 dark:text-white mt-1">{selectedRecipe.name}</h3>
                      <p className="text-[10px] text-zinc-450 font-bold flex items-center gap-1.5 mt-1.5">
                        <Clock className="h-3.5 w-3.5 text-zinc-400" />
                        <span>Prep Time: {selectedRecipe.prepTime} minutes</span>
                      </p>
                    </div>

                    {/* Ingredient Portions List */}
                    <div className="space-y-2.5">
                      <span className="text-[10px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block">Ingredient Portions</span>
                      <div className="space-y-1.5">
                        {selectedRecipe.ingredients.map((ing, idx) => {
                          const invItem = inventory.find(i => i.id === ing.inventoryItemId);
                          const isShortage = !invItem || invItem.stockLevel < ing.portionQty;

                          return (
                            <div 
                              key={idx} 
                              className={`p-2 rounded-lg border flex items-center justify-between text-xs
                                ${isShortage 
                                  ? 'bg-red-50/50 border-red-200 dark:bg-red-950/10 dark:border-red-900/30' 
                                  : 'bg-white border-zinc-150 dark:bg-zinc-950 dark:border-zinc-850'}`}
                            >
                              <div>
                                <span className="font-extrabold text-zinc-800 dark:text-zinc-200 block">{ing.name}</span>
                                <span className="text-[9px] text-zinc-400 block font-mono">
                                  Need: {ing.portionQty} {ing.unit} | Stock: {invItem ? invItem.stockLevel.toFixed(1) : 0} {ing.unit}
                                </span>
                              </div>
                              <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full
                                ${isShortage ? 'bg-red-500 text-white animate-pulse' : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-350'}`}>
                                {isShortage ? 'Shortage' : 'Ok'}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Simulation serve dispatch button */}
                    <button
                      onClick={() => handleSimulatePrepareRecipe(selectedRecipe)}
                      className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-bold text-xs shadow-md cursor-pointer transition-all flex items-center justify-center gap-1"
                    >
                      <Utensils className="h-4.5 w-4.5" />
                      <span>Prepare & Deduct Stock</span>
                    </button>

                    <div className="rounded-lg bg-zinc-100 dark:bg-zinc-950 p-3 border border-zinc-200 dark:border-zinc-850 text-[10px] text-zinc-450 leading-relaxed font-semibold">
                      <span className="text-zinc-700 dark:text-zinc-300 block font-black uppercase text-[9px] mb-1">Portioning logic</span>
                      Clicking prepare will instantly decrease the active stock values of all ingredients listed. Simulates real-time sales consumption.
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center text-center py-16 text-zinc-400">
                    <BookOpen className="h-8 w-8 text-zinc-300 mb-3" />
                    <h5 className="font-extrabold text-sm">No Recipe Selected</h5>
                    <p className="text-[10px] text-zinc-400 mt-1 max-w-[200px]">
                      Click one of the signature dishes to analyze portion cost margins, ingredients required, and run sales simulators.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* SUBTAB 3: STOCK TRANSACTIONS HISTORY */}
        {activeSubTab === 'transactions' && (
          <motion.div 
            key="transactions-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Header filters */}
            <div className="flex items-center justify-between bg-zinc-50 dark:bg-zinc-900/25 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
              <span className="text-xs font-bold text-zinc-500">Chronological Transactions Audit Log</span>
              <span className="text-[10px] text-zinc-400 font-bold">Auto-populated by order consumption & stock adjusts</span>
            </div>

            {/* History timeline ledger list */}
            <div className="relative border-l border-zinc-200 dark:border-zinc-800 ml-4 pl-6 space-y-6 py-2">
              {transactions.map((trx, idx) => {
                const isDeduction = trx.qtyChange < 0;
                return (
                  <motion.div 
                    key={trx.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="relative group"
                  >
                    {/* Pulsing indicator node */}
                    <span className={`absolute -left-[31px] top-1.5 h-4 w-4 rounded-full border-2 bg-white dark:bg-zinc-900 flex items-center justify-center shadow-3xs
                      ${isDeduction ? 'border-red-500' : 'border-emerald-500'}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full
                        ${isDeduction ? 'bg-red-500' : 'bg-emerald-500'}`}
                      />
                    </span>

                    {/* Transaction row content */}
                    <div className="p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-3xs hover:border-zinc-350 dark:hover:border-zinc-700 transition-colors">
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="text-[9px] font-black uppercase bg-zinc-50 border border-zinc-200 dark:bg-zinc-950 dark:border-zinc-800 px-2 py-0.5 rounded-md font-mono text-zinc-400">
                              {trx.id}
                            </span>
                            <span className={`text-[10px] font-extrabold uppercase rounded-full px-2 py-0.2
                              ${trx.type === 'Culinary Sales' ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/20' : ''}
                              ${trx.type === 'Manual Replenish' ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/20' : ''}
                              ${trx.type === 'Supplier Receipt' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20' : ''}
                              ${trx.type === 'Wastage Spoilage' ? 'bg-zinc-50 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300' : ''}
                            `}>
                              {trx.type}
                            </span>
                          </div>
                          <h4 className="font-extrabold text-sm mt-2 text-zinc-900 dark:text-white">
                            {trx.itemName}
                          </h4>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 font-medium leading-relaxed">{trx.notes}</p>
                        </div>

                        {/* Cost/Qty impact indicator */}
                        <div className="text-right sm:self-center">
                          <span className={`text-sm font-black font-mono flex items-center justify-end
                            ${isDeduction ? 'text-red-500' : 'text-emerald-500'}`}>
                            {isDeduction ? '-' : '+'}
                            {Math.abs(trx.qtyChange).toFixed(2)} {trx.unit}
                          </span>
                          <span className="text-[9px] text-zinc-400 block font-semibold mt-1">
                            Operated: {trx.operator}
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 pt-2 border-t border-zinc-150 dark:border-zinc-850 flex justify-between items-center text-[9px] text-zinc-400 font-bold">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-3 w-3" />
                          {trx.timestamp}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* SUBTAB 4: SUPPLIER PURCHASE ORDERS */}
        {activeSubTab === 'purchases' && (
          <motion.div 
            key="purchases-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Action Bar */}
            <div className="flex justify-between items-center bg-zinc-50 dark:bg-zinc-900/25 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
              <span className="text-xs font-bold text-zinc-500">Incoming Supplier Purchase Ledger</span>
              <span className="text-[10px] text-zinc-400">Auto-update stocks on order completion receipt</span>
            </div>

            {/* PO List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {purchaseOrders.map(po => {
                const isPending = po.status === 'Pending Receipt';
                return (
                  <div 
                    key={po.id}
                    className="p-4 bg-white dark:bg-zinc-900 border border-zinc-250 dark:border-zinc-850 rounded-xl shadow-3xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] font-black uppercase text-zinc-400 font-mono tracking-wider">{po.id}</span>
                        <span className={`text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full border tracking-wider
                          ${po.status === 'Delivered' ? 'bg-emerald-50 text-emerald-700 border-emerald-250 dark:bg-emerald-950/20 dark:text-emerald-400' : ''}
                          ${po.status === 'Pending Receipt' ? 'bg-amber-50 text-amber-700 border-amber-250 dark:bg-amber-950/20 dark:text-amber-450 animate-pulse' : ''}
                        `}>
                          {po.status}
                        </span>
                      </div>

                      <h4 className="font-extrabold text-sm text-zinc-950 dark:text-white mt-3">{po.supplier}</h4>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 font-semibold">{po.itemSummary}</p>
                      
                      {/* PO items specification */}
                      <div className="mt-3 p-3 bg-zinc-50 dark:bg-zinc-950 rounded-lg border border-zinc-200/50 dark:border-zinc-850">
                        {po.details.map((d, idx) => (
                          <div key={idx} className="flex justify-between items-center text-[10px] text-zinc-450 font-semibold font-mono">
                            <span>{d.itemName} ({d.qty} {d.unit})</span>
                            <span>@ ${d.unitPrice.toFixed(2)}/{d.unit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-zinc-150 dark:border-zinc-850 flex items-center justify-between">
                      <div>
                        <span className="text-[8px] text-zinc-400 uppercase font-black block">Total PO Cost</span>
                        <span className="text-sm font-extrabold text-zinc-900 dark:text-white">${po.cost.toFixed(2)}</span>
                      </div>
                      
                      {isPending ? (
                        <button
                          onClick={() => handleProcessPO(po.id)}
                          className="flex items-center gap-1 px-3 py-1.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-[10px] font-black uppercase shadow-xs tracking-wider cursor-pointer transition-all"
                        >
                          <Truck className="h-3.5 w-3.5" />
                          <span>Process cargo</span>
                        </button>
                      ) : (
                        <span className="text-[10px] text-emerald-500 font-extrabold flex items-center gap-1">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Stock Synchronized
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* Add Stock / Post Transaction Modal */}
      <AnimatePresence>
        {isAddStockModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white dark:bg-zinc-950 rounded-2xl max-w-lg w-full shadow-2xl overflow-y-auto max-h-[90vh] border border-zinc-200 dark:border-zinc-850 relative"
            >
              {/* Modal Header */}
              <div className="border-b border-zinc-150 dark:border-zinc-850 p-5 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-orange-500/10 text-orange-500 rounded-lg">
                    <Plus className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-zinc-900 dark:text-white">Post Stock Transaction</h3>
                    <p className="text-xs text-zinc-400 dark:text-zinc-550">Adjust levels or record purchase orders</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsAddStockModalOpen(false)}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Form body */}
              <form onSubmit={handleAddStockSubmit} className="p-6 space-y-4 text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                
                {/* Select Ingredient from active stock list */}
                <div>
                  <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-1.5">Select Ingredient</label>
                  <select 
                    value={formItemId} 
                    onChange={e => {
                      setFormItemId(e.target.value);
                      const item = inventory.find(i => i.id === e.target.value);
                      if (item) {
                        // Prefill estimation PO cost
                        const preMap: { [key: string]: number } = { i1: 450, i2: 150, i3: 70, i4: 240, i5: 50, i6: 180, i7: 200 };
                        setFormCost(preMap[item.id] || 80);
                      }
                    }}
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 text-sm outline-hidden focus:border-orange-500 dark:bg-zinc-900 dark:text-white"
                  >
                    {inventory.map(i => (
                      <option key={i.id} value={i.id}>
                        {i.name} ({i.stockLevel.toFixed(1)} {i.unit} in-stock)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Adjust Type */}
                <div>
                  <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-1.5">Adjustment Type</label>
                  <select 
                    value={formTrxType} 
                    onChange={e => setFormTrxType(e.target.value as any)}
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 text-sm outline-hidden focus:border-orange-500 dark:bg-zinc-900 dark:text-white"
                  >
                    <option value="Supplier Receipt">Supplier Receipt PO (Restock & Logs Cost)</option>
                    <option value="Manual Replenish">Manual Level Increase (Restock adjustment)</option>
                    <option value="Wastage Spoilage">Spoilage & Spills wastage (Stock Reduction)</option>
                  </select>
                </div>

                {/* Quantity */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-1.5">
                      Quantity {formTrxType === 'Wastage Spoilage' ? 'Deducted' : 'Added'}
                    </label>
                    <input 
                      type="number" step="0.1" min="0.1" required value={formQty} onChange={e => setFormQty(Number(e.target.value))}
                      className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 text-sm outline-hidden focus:border-orange-500 dark:text-white font-mono"
                    />
                  </div>

                  {/* PO Costs display only for Supplier purchases */}
                  {formTrxType === 'Supplier Receipt' ? (
                    <div>
                      <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-1.5">Purchase Order Cost ($)</label>
                      <div className="relative">
                        <DollarSign className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                        <input 
                          type="number" required value={formCost} onChange={e => setFormCost(Number(e.target.value))}
                          className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent pl-8 pr-3 py-2 text-sm outline-hidden focus:border-orange-500 dark:text-white font-mono font-semibold"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-1.5">Operator</label>
                      <input 
                        type="text" disabled value="Samantha Collins"
                        className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-sm text-zinc-400 font-semibold"
                      />
                    </div>
                  )}
                </div>

                {/* Supplier Detail for POs */}
                {formTrxType === 'Supplier Receipt' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-1.5">Supplier Name</label>
                      <select 
                        value={formSupplier} onChange={e => setFormSupplier(e.target.value)}
                        className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 text-sm outline-hidden focus:border-orange-500 dark:bg-zinc-900 dark:text-white"
                      >
                        <option value="Valley Meats Corp">Valley Meats Corp (Wagyu)</option>
                        <option value="FreshCatch Ltd">FreshCatch Ltd (Fish)</option>
                        <option value="Global Wines & Spirits">Global Wines & Spirits</option>
                        <option value="Organic Greens Co">Organic Greens Co</option>
                        <option value="Global Dry Goods Co">Global Dry Goods Co</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-1.5">Batch LOT Code</label>
                      <input 
                        type="text" required value={formBatchCode} onChange={e => setFormBatchCode(e.target.value)}
                        className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 text-sm outline-hidden focus:border-orange-500 dark:text-white font-mono"
                      />
                    </div>
                  </div>
                )}

                {/* notes */}
                <div>
                  <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-1.5">Operational Annotations</label>
                  <textarea 
                    value={formNotes} onChange={e => setFormNotes(e.target.value)}
                    placeholder="Provide details about supplier invoice checking, expiration dates, or waste reasons..."
                    rows={2}
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 text-sm outline-hidden focus:border-orange-500 dark:text-white leading-relaxed"
                  />
                </div>

                {/* modal footer */}
                <div className="flex space-x-3 pt-3 border-t border-zinc-150 dark:border-zinc-850">
                  <button 
                    type="button" onClick={() => setIsAddStockModalOpen(false)}
                    className="w-1/2 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 font-bold text-sm text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="w-1/2 py-2.5 rounded-lg bg-orange-500 text-white font-bold text-sm hover:bg-orange-600 shadow-md shadow-orange-500/15 cursor-pointer"
                  >
                    Log Entry
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
