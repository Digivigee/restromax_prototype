'use client';

import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Trash2, 
  Edit, 
  X, 
  Check, 
  Filter,
  Flame, 
  Leaf, 
  Sparkles, 
  Clock, 
  UploadCloud, 
  Image as ImageIcon,
  DollarSign,
  AlertTriangle,
  RotateCcw,
  ChefHat,
  Eye,
  SlidersHorizontal,
  TrendingUp,
  Tag,
  Loader2,
  Coffee,
  CheckCircle2,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MenuItem } from '@/data/mockData';

interface MenuTabProps {
  menuItems: MenuItem[];
  setMenuItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
}

// Pre-curated high-res Unsplash food images organized by category for fast, gorgeous selections
const PRESET_IMAGES = [
  {
    name: 'Truffle Fries',
    category: 'Appetizers',
    url: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Calamari Fritti',
    category: 'Appetizers',
    url: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Bruschetta',
    category: 'Appetizers',
    url: 'https://images.unsplash.com/photo-1572656631137-7935297eff55?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Gourmet Sliders',
    category: 'Appetizers',
    url: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Wagyu Burger',
    category: 'Mains',
    url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Chilean Sea Bass',
    category: 'Mains',
    url: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Mushroom Risotto',
    category: 'Mains',
    url: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Ribeye Steak',
    category: 'Mains',
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Chocolate Soufflé',
    category: 'Desserts',
    url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Tiramisu Cups',
    category: 'Desserts',
    url: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Crème Brûlée',
    category: 'Desserts',
    url: 'https://images.unsplash.com/photo-1516685018646-549198525c1b?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Old Fashioned',
    category: 'Drinks',
    url: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Hibiscus Mocktail',
    category: 'Drinks',
    url: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Espresso Martini',
    category: 'Drinks',
    url: 'https://images.unsplash.com/photo-1545696911-c4379e497fcc?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Premium Red Wine',
    category: 'Drinks',
    url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&auto=format&fit=crop&q=80'
  }
];

// Predefined quick tags that users can click to toggle instantly
const PRESET_TAGS = [
  'Best Seller',
  'Chef Special',
  'Signature',
  'Vegetarian',
  'Vegan',
  'Gluten-Free',
  'Spicy',
  'Alcoholic',
  'Non-Alcoholic',
  'Sweet',
  'Dairy-Free'
];

// Random food items for the mock uploader
const MOCK_UPLOAD_IMAGES = [
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop&q=80', // Pizza
  'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=600&auto=format&fit=crop&q=80', // Salad Sandwich
  'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=600&auto=format&fit=crop&q=80', // Gourmet Toast
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&auto=format&fit=crop&q=80', // Steak Platter
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop&q=80', // Searing Kebab
  'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&auto=format&fit=crop&q=80', // Fruits & Pancakes
];

export default function MenuTab({ menuItems, setMenuItems }: MenuTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Appetizers' | 'Mains' | 'Desserts' | 'Drinks'>('All');
  const [sortBy, setSortBy] = useState<'popular' | 'priceAsc' | 'priceDesc' | 'prepTime'>('popular');
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  // Form states
  const [formName, setFormName] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formPrice, setFormPrice] = useState(15.00);
  const [formCategory, setFormCategory] = useState<'Appetizers' | 'Mains' | 'Desserts' | 'Drinks'>('Mains');
  const [formPrepTime, setFormPrepTime] = useState(15);
  const [formPopular, setFormPopular] = useState(false);
  const [formTags, setFormTags] = useState<string[]>([]);
  const [customTagInput, setCustomTagInput] = useState('');
  const [formImage, setFormImage] = useState('');

  // Mock Upload states
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatusText, setUploadStatusText] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Stats calculation
  const totalDishes = menuItems.length;
  const inStockCount = menuItems.filter(i => i.inStock).length;
  const outOfStockCount = totalDishes - inStockCount;
  const popularCount = menuItems.filter(i => i.popular).length;

  const categories = ['All', 'Appetizers', 'Mains', 'Desserts', 'Drinks'] as const;

  // Sync preset category filter with modal selections
  useEffect(() => {
    if (isAddModalOpen) {
      // Set image preset suggestions based on current modal formCategory selection
      const matchingPreset = PRESET_IMAGES.find(img => img.category === formCategory);
      if (matchingPreset && !formImage) {
        setFormImage(matchingPreset.url);
      }
    }
  }, [formCategory, isAddModalOpen]);

  // Handle simulated file upload animation
  const handleSimulatedUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);
    setUploadSuccess(false);
    setUploadStatusText('Reading image metadata...');

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsUploading(false);
            setUploadSuccess(true);
            // Load a random high-res gourmet image
            const randomImg = MOCK_UPLOAD_IMAGES[Math.floor(Math.random() * MOCK_UPLOAD_IMAGES.length)];
            setFormImage(randomImg);
          }, 300);
          return 100;
        }

        // Change text state dynamically to feel organic
        if (prev === 20) setUploadStatusText('Resizing and compressing file...');
        if (prev === 50) setUploadStatusText('Uploading to secure CDN...');
        if (prev === 80) setUploadStatusText('Verifying with AI visual checker...');

        return prev + 10;
      });
    }, 150);
  };

  // Toggle tag selection in the quick picker
  const toggleQuickTag = (tag: string) => {
    setFormTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  // Add a customized custom tag
  const handleAddCustomTag = () => {
    if (customTagInput.trim() && !formTags.includes(customTagInput.trim())) {
      setFormTags(prev => [...prev, customTagInput.trim()]);
      setCustomTagInput('');
    }
  };

  // Filter items
  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Sort items
  const sortedAndFilteredItems = [...filteredItems].sort((a, b) => {
    if (sortBy === 'popular') {
      if (a.popular && !b.popular) return -1;
      if (!a.popular && b.popular) return 1;
      return a.name.localeCompare(b.name);
    }
    if (sortBy === 'priceAsc') return a.price - b.price;
    if (sortBy === 'priceDesc') return b.price - a.price;
    if (sortBy === 'prepTime') return a.prepTime - b.prepTime;
    return 0;
  });

  const handleToggleStock = (id: string) => {
    setMenuItems(prev => prev.map(item => 
      item.id === id ? { ...item, inStock: !item.inStock } : item
    ));
  };

  const handleDeleteItem = (id: string) => {
    if (confirm('Are you sure you want to remove this dish from the menu?')) {
      setMenuItems(prev => prev.filter(item => item.id !== id));
    }
  };

  const openAddModal = () => {
    setFormName('');
    setFormDesc('');
    setFormPrice(16.50);
    setFormCategory('Mains');
    setFormPrepTime(15);
    setFormPopular(false);
    setFormTags(['Chef Special']);
    setCustomTagInput('');
    // Select default image depending on category
    setFormImage(PRESET_IMAGES.find(img => img.category === 'Mains')?.url || '');
    setUploadSuccess(false);
    setIsAddModalOpen(true);
  };

  const openEditModal = (item: MenuItem) => {
    setEditingItem(item);
    setFormName(item.name);
    setFormDesc(item.description);
    setFormPrice(item.price);
    setFormCategory(item.category);
    setFormPrepTime(item.prepTime);
    setFormPopular(item.popular);
    setFormTags(item.tags);
    setCustomTagInput('');
    setFormImage(item.image);
    setUploadSuccess(false);
    setIsEditModalOpen(true);
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    const newItem: MenuItem = {
      id: `m-${Math.floor(100 + Math.random() * 900)}`,
      name: formName,
      description: formDesc,
      price: Number(formPrice),
      category: formCategory,
      inStock: true,
      prepTime: Number(formPrepTime),
      popular: formPopular,
      tags: formTags.filter(Boolean),
      image: formImage || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60'
    };

    setMenuItems(prev => [...prev, newItem]);
    setIsAddModalOpen(false);
  };

  const handleEditItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !formName.trim()) return;

    const updatedItem: MenuItem = {
      ...editingItem,
      name: formName,
      description: formDesc,
      price: Number(formPrice),
      category: formCategory,
      prepTime: Number(formPrepTime),
      popular: formPopular,
      tags: formTags.filter(Boolean),
      image: formImage
    };

    setMenuItems(prev => prev.map(item => item.id === editingItem.id ? updatedItem : item));
    setIsEditModalOpen(false);
    setEditingItem(null);
  };

  // Check if a tag belongs to a category for custom styling
  const getTagStyles = (tag: string) => {
    const t = tag.toLowerCase();
    if (t === 'vegan' || t === 'vegetarian' || t === 'gluten-free' || t === 'dairy-free') {
      return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/50';
    }
    if (t === 'best seller' || t === 'popular' || t === 'trending') {
      return 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border border-amber-100 dark:border-amber-900/50';
    }
    if (t === 'chef special' || t === 'signature' || t === 'premium') {
      return 'bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400 border border-rose-100 dark:border-rose-900/50';
    }
    if (t === 'spicy' || t === 'hot') {
      return 'bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400 border border-red-100 dark:border-red-900/50';
    }
    if (t === 'alcoholic') {
      return 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50';
    }
    return 'bg-zinc-50 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 border border-zinc-150 dark:border-zinc-700';
  };

  return (
    <div className="space-y-6">
      
      {/* Header and Add Action */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white flex items-center gap-2">
            <ChefHat className="h-6 w-6 text-orange-500" />
            Menu Management
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Control visual food menus, pricing details, active stock, and tags
          </p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={openAddModal}
          className="flex items-center space-x-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 shadow-lg shadow-orange-500/15 dark:shadow-orange-500/5 transition-all cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Add Menu Item</span>
        </motion.button>
      </div>

      {/* Culinary Dashboard Stats Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Total Dishes',
            value: totalDishes,
            sub: 'Across all categories',
            color: 'from-orange-500/5 to-amber-500/5 border-orange-500/10 dark:border-orange-500/5',
            text: 'text-orange-500',
            icon: ChefHat
          },
          {
            label: 'Active & In Stock',
            value: inStockCount,
            sub: 'Available in POS terminal',
            color: 'from-emerald-500/5 to-teal-500/5 border-emerald-500/10 dark:border-emerald-500/5',
            text: 'text-emerald-500',
            icon: CheckCircle2
          },
          {
            label: 'Out of Stock',
            value: outOfStockCount,
            sub: 'Disabled in POS selector',
            color: outOfStockCount > 0 ? 'from-rose-500/5 to-red-500/5 border-rose-500/10 dark:border-rose-500/5' : 'from-zinc-500/5 to-zinc-650/5 border-zinc-500/10 dark:border-zinc-500/5',
            text: outOfStockCount > 0 ? 'text-rose-500' : 'text-zinc-400',
            icon: AlertTriangle
          },
          {
            label: 'Best Sellers',
            value: popularCount,
            sub: 'Highlighted with Sparkles',
            color: 'from-indigo-500/5 to-purple-500/5 border-indigo-500/10 dark:border-indigo-500/5',
            text: 'text-indigo-500',
            icon: Sparkles
          }
        ].map((stat, i) => {
          const IconComponent = stat.icon;
          return (
            <div 
              key={i} 
              className={`p-4 rounded-xl border bg-linear-to-br ${stat.color} bg-white dark:bg-zinc-900/50 flex items-center justify-between shadow-2xs`}
            >
              <div>
                <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider">{stat.label}</p>
                <h3 className={`text-2xl font-extrabold mt-1 ${stat.text}`}>{stat.value}</h3>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-0.5">{stat.sub}</p>
              </div>
              <div className={`p-2.5 rounded-lg bg-white dark:bg-zinc-900 shadow-3xs ${stat.text}`}>
                <IconComponent className="h-5 w-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Advanced Filters & Sorting Grid */}
      <div className="bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 flex flex-col gap-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Magnifying Search Panel */}
          <div className="relative w-full md:w-96 group">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400 group-focus-within:text-orange-500 transition-colors" />
            <input 
              type="text"
              placeholder="Search dishes, descriptions, or tags..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-9 pr-8 text-sm outline-hidden focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Sort Dropdown */}
            <div className="flex items-center space-x-2 bg-zinc-50 dark:bg-zinc-950 px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 w-full sm:w-auto">
              <SlidersHorizontal className="h-3.5 w-3.5 text-zinc-400" />
              <select 
                value={sortBy} 
                onChange={e => setSortBy(e.target.value as any)}
                className="bg-transparent text-xs font-semibold text-zinc-600 dark:text-zinc-300 outline-hidden cursor-pointer w-full sm:w-auto dark:bg-zinc-950"
              >
                <option value="popular">Sort: Best Sellers</option>
                <option value="priceAsc">Price: Low to High</option>
                <option value="priceDesc">Price: High to Low</option>
                <option value="prepTime">Prep Time: Quickest</option>
              </select>
            </div>

            {/* Total Filter Output Count */}
            <span className="text-xs text-zinc-400 font-medium ml-auto md:ml-0">
              Showing {sortedAndFilteredItems.length} of {totalDishes} items
            </span>
          </div>

        </div>

        {/* Scrollable Categories Row */}
        <div className="flex items-center space-x-2 border-t border-zinc-150 dark:border-zinc-800 pt-3 overflow-x-auto">
          {categories.map(cat => {
            const count = cat === 'All' ? totalDishes : menuItems.filter(i => i.category === cat).length;
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer
                  ${isActive 
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/10' 
                    : 'bg-zinc-50 text-zinc-500 border border-zinc-200 hover:text-zinc-800 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800'}`}
              >
                {cat === 'Drinks' ? <Coffee className="h-3.5 w-3.5" /> : null}
                {cat}
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold
                  ${isActive ? 'bg-white/20 text-white' : 'bg-zinc-200 text-zinc-650 dark:bg-zinc-850 dark:text-zinc-300'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid of Dishes with Framer Motion Layout animations */}
      {sortedAndFilteredItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center bg-zinc-50 dark:bg-zinc-900/10 rounded-2xl border border-dashed border-zinc-250 dark:border-zinc-800">
          <Info className="h-10 w-10 text-zinc-350 dark:text-zinc-600 mb-3" />
          <h3 className="font-bold text-zinc-700 dark:text-zinc-350 text-base">No menu items found</h3>
          <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1 max-w-xs">
            We couldn't find anything matching "{searchQuery}". Try editing your keyword or filter criteria.
          </p>
          <button 
            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
            className="mt-4 text-xs font-bold text-orange-500 hover:text-orange-600"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div 
          layout 
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {sortedAndFilteredItems.map(item => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className={`group rounded-xl border border-zinc-200 bg-white overflow-hidden shadow-xs dark:border-zinc-800 dark:bg-zinc-900/60 flex flex-col glowing-card smooth-hover ${!item.inStock ? 'opacity-65' : ''}`}
              >
                {/* Visual Image Shell */}
                <div className="h-48 w-full relative overflow-hidden bg-zinc-100 dark:bg-zinc-950">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  
                  {/* Dynamic Dietary & Status Overlay Tags */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                    {item.popular && (
                      <span className="flex items-center gap-1 rounded-full bg-amber-500/90 backdrop-blur-xs px-2.5 py-0.5 text-[9px] font-extrabold text-white uppercase shadow-sm tracking-wide border border-amber-400/20">
                        <Sparkles className="h-2.5 w-2.5 fill-current" />
                        Best Seller
                      </span>
                    )}

                    {item.tags.slice(0, 2).map((tag, tIdx) => (
                      <span 
                        key={tIdx} 
                        className={`rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase shadow-sm tracking-wide backdrop-blur-xs
                          ${tag.toLowerCase() === 'spicy' ? 'bg-red-500/90 text-white border border-red-400/20' : 
                            tag.toLowerCase() === 'vegan' || tag.toLowerCase() === 'vegetarian' ? 'bg-emerald-500/90 text-white border border-emerald-400/20' : 
                            tag.toLowerCase() === 'chef special' || tag.toLowerCase() === 'signature' ? 'bg-rose-500/90 text-white border border-rose-400/20' : 
                            'bg-black/55 text-white/90 border border-white/5'}`}
                      >
                        {tag.toLowerCase() === 'spicy' ? <Flame className="h-2.5 w-2.5 inline mr-0.5 fill-current text-amber-300" /> : null}
                        {tag.toLowerCase() === 'vegan' || tag.toLowerCase() === 'vegetarian' ? <Leaf className="h-2.5 w-2.5 inline mr-0.5" /> : null}
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Unavailable Grayscale Overlay */}
                  {!item.inStock && (
                    <div className="absolute inset-0 bg-zinc-950/70 backdrop-blur-xs flex items-center justify-center flex-col p-2">
                      <span className="bg-zinc-800/80 border border-zinc-700/50 rounded-full px-3 py-1 text-[10px] font-black uppercase text-white shadow-lg tracking-wider mb-1 flex items-center gap-1">
                        <AlertTriangle className="h-3 w-3 text-amber-500" />
                        Unavailable Today
                      </span>
                      <p className="text-[9px] text-zinc-400 font-medium">Inactive in dine-in selector</p>
                    </div>
                  )}

                  {/* Availability Micro-Animation Switch Block */}
                  <div className="absolute bottom-3 right-3 flex items-center space-x-1.5 bg-black/65 backdrop-blur-md rounded-full pl-2.5 pr-1 py-1 text-white border border-white/5">
                    <span className="text-[9px] font-extrabold uppercase tracking-wider text-zinc-350">{item.inStock ? 'In Stock' : 'Stocked Out'}</span>
                    
                    {/* Gorgeous Framer Motion switch */}
                    <div 
                      onClick={() => handleToggleStock(item.id)}
                      className={`w-9 h-5 rounded-full p-0.5 cursor-pointer flex items-center transition-colors duration-200
                        ${item.inStock ? 'bg-orange-500' : 'bg-zinc-700'}`}
                    >
                      <motion.div 
                        layout 
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        className="w-4 h-4 bg-white rounded-full shadow-md"
                        animate={{ x: item.inStock ? 16 : 0 }}
                      />
                    </div>
                  </div>
                </div>

                {/* Culinary Details Content */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-1">
                      <span className="text-[9px] font-black uppercase text-orange-500 tracking-widest">{item.category}</span>
                      <span className="text-sm font-extrabold text-zinc-850 dark:text-zinc-100 flex items-center">
                        <span className="text-xs font-semibold text-zinc-400 mr-0.5">$</span>
                        {item.price.toFixed(2)}
                      </span>
                    </div>
                    <h3 className="font-extrabold text-zinc-900 dark:text-zinc-100 mt-1.5 leading-snug group-hover:text-orange-500 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                    <div className="flex items-center text-zinc-400 text-[10px] font-bold uppercase gap-1">
                      <Clock className="h-3 w-3 text-zinc-350 dark:text-zinc-500" />
                      <span>Prep: {item.prepTime} mins</span>
                    </div>
                    
                    {/* Action Triggers */}
                    <div className="flex items-center space-x-1.5">
                      <button 
                        onClick={() => openEditModal(item)}
                        className="p-2 rounded-lg border border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-orange-500 dark:hover:text-orange-400 cursor-pointer transition-all"
                        title="Edit Culinary Item"
                      >
                        <Edit className="h-3.5 w-3.5" />
                      </button>
                      <button 
                        onClick={() => handleDeleteItem(item.id)}
                        className="p-2 rounded-lg border border-zinc-200 hover:bg-red-50 text-red-500 dark:border-zinc-800 dark:hover:bg-red-950/20 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-all"
                        title="Delete Culinary Item"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Advanced Add Item Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white dark:bg-zinc-950 rounded-2xl max-w-2xl w-full shadow-2xl overflow-y-auto max-h-[90vh] relative border border-zinc-200 dark:border-zinc-850"
            >
              {/* Modal Header */}
              <div className="border-b border-zinc-150 dark:border-zinc-850 p-5 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-orange-500/10 text-orange-500">
                    <Plus className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-zinc-900 dark:text-white">Add New Dish</h2>
                    <p className="text-xs text-zinc-400 dark:text-zinc-550">Create an interactive card for your digital menu list</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-105 hover:text-zinc-700 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleAddItem} className="p-6 space-y-6">
                
                {/* Visual Image Uploader Box */}
                <div className="space-y-3">
                  <label className="block text-xs font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                    Dish Image
                  </label>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Simulated Upload Area */}
                    <div 
                      onClick={handleSimulatedUpload}
                      className={`border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all min-h-[140px]
                        ${isUploading ? 'border-orange-500 bg-orange-50/5' : 
                          uploadSuccess ? 'border-emerald-500 bg-emerald-50/5' : 
                          'border-zinc-200 hover:border-orange-500 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:border-zinc-800'}`}
                    >
                      {isUploading ? (
                        <div className="space-y-2">
                          <Loader2 className="h-6 w-6 text-orange-500 animate-spin mx-auto" />
                          <span className="text-xs font-bold text-orange-500 block">{uploadProgress}%</span>
                          <span className="text-[10px] text-zinc-400 dark:text-zinc-500 block animate-pulse">{uploadStatusText}</span>
                          <div className="w-24 bg-zinc-200 dark:bg-zinc-800 h-1 rounded-full overflow-hidden mx-auto">
                            <div className="bg-orange-500 h-full transition-all duration-150" style={{ width: `${uploadProgress}%` }}></div>
                          </div>
                        </div>
                      ) : uploadSuccess ? (
                        <div className="space-y-1">
                          <CheckCircle2 className="h-7 w-7 text-emerald-500 mx-auto" />
                          <span className="text-xs font-extrabold text-emerald-500 block">Visual Upload Successful</span>
                          <span className="text-[10px] text-zinc-400 dark:text-zinc-500 block">Click to upload another</span>
                        </div>
                      ) : (
                        <div className="space-y-1.5">
                          <UploadCloud className="h-7 w-7 text-zinc-400 mx-auto group-hover:text-orange-500 transition-colors" />
                          <span className="text-xs font-extrabold text-zinc-700 dark:text-zinc-350 block">Drag & Drop Dish Photo</span>
                          <span className="text-[10px] text-zinc-450 dark:text-zinc-500 block">or click to pick from disk (Max 5MB)</span>
                        </div>
                      )}
                    </div>

                    {/* Pre-curated visual food select gallery */}
                    <div className="bg-zinc-50 dark:bg-zinc-900/50 p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider flex items-center gap-1 mb-2">
                          <ImageIcon className="h-3 w-3 text-orange-500" />
                          Pick Gourmet Preset
                        </span>
                        
                        {/* Preset thumbnails grid */}
                        <div className="grid grid-cols-4 gap-2">
                          {PRESET_IMAGES.filter(img => img.category === formCategory).slice(0, 4).map((img, idx) => {
                            const isSelected = formImage === img.url;
                            return (
                              <div 
                                key={idx}
                                onClick={() => {
                                  setFormImage(img.url);
                                  setUploadSuccess(false);
                                }}
                                className={`h-11 rounded-lg overflow-hidden cursor-pointer border-2 relative transition-all group/thumb
                                  ${isSelected ? 'border-orange-500 scale-102 shadow-xs' : 'border-transparent hover:border-zinc-350'}`}
                                title={img.name}
                              >
                                <img src={img.url} alt={img.name} className="h-full w-full object-cover transition-transform group-hover/thumb:scale-105" />
                                {isSelected && (
                                  <div className="absolute inset-0 bg-orange-500/10 flex items-center justify-center">
                                    <Check className="h-3 w-3 text-white bg-orange-500 rounded-full p-0.2" />
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                      
                      <div className="mt-3 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                        <label className="text-[9px] font-bold text-zinc-400 dark:text-zinc-500 block mb-1">IMAGE SOURCE URL</label>
                        <input 
                          type="text" 
                          value={formImage} 
                          onChange={e => {
                            setFormImage(e.target.value);
                            setUploadSuccess(false);
                          }}
                          placeholder="Or paste custom image address..."
                          className="w-full rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2 py-1 text-[10px] outline-hidden focus:border-orange-500 font-mono"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form fields layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-xs font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-1.5">Dish Name</label>
                    <input 
                      type="text" required value={formName} onChange={e => setFormName(e.target.value)}
                      placeholder="e.g. Signature Truffle Saffron Risotto"
                      className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 text-sm outline-hidden focus:border-orange-500 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-1.5">Price ($)</label>
                    <div className="relative">
                      <DollarSign className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                      <input 
                        type="number" step="0.01" required value={formPrice} onChange={e => setFormPrice(Number(e.target.value))}
                        className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent pl-8 pr-3 py-2 text-sm outline-hidden focus:border-orange-500 dark:text-white font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-1.5">Category</label>
                    <select 
                      value={formCategory} onChange={e => setFormCategory(e.target.value as any)}
                      className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 text-sm outline-hidden focus:border-orange-500 dark:bg-zinc-900 dark:text-white font-medium"
                    >
                      <option value="Appetizers">Appetizers</option>
                      <option value="Mains">Mains</option>
                      <option value="Desserts">Desserts</option>
                      <option value="Drinks">Drinks</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-1.5">Prep Time (minutes)</label>
                    <div className="relative">
                      <Clock className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                      <input 
                        type="number" required value={formPrepTime} onChange={e => setFormPrepTime(Number(e.target.value))}
                        className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent pl-8 pr-3 py-2 text-sm outline-hidden focus:border-orange-500 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* Best Seller switch */}
                  <div className="flex items-center justify-between border border-zinc-200 dark:border-zinc-850 p-3 rounded-lg bg-zinc-50/50 dark:bg-zinc-900/30">
                    <div>
                      <span className="text-xs font-extrabold text-zinc-700 dark:text-zinc-300 block">Highlight Best Seller</span>
                      <span className="text-[10px] text-zinc-450 dark:text-zinc-500 block">Adds sparkles tag to card</span>
                    </div>
                    <div 
                      onClick={() => setFormPopular(!formPopular)}
                      className={`w-10 h-6 rounded-full p-0.5 cursor-pointer flex items-center transition-colors duration-200
                        ${formPopular ? 'bg-orange-500' : 'bg-zinc-200 dark:bg-zinc-800'}`}
                    >
                      <motion.div 
                        layout 
                        className="w-5 h-5 bg-white rounded-full shadow-md"
                        animate={{ x: formPopular ? 16 : 0 }}
                      />
                    </div>
                  </div>
                </div>

                {/* Dynamic Tag Builder Selector */}
                <div className="space-y-2">
                  <label className="block text-xs font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                    Dietary & Culinary Tags
                  </label>
                  
                  {/* Active tags visual list */}
                  <div className="flex flex-wrap gap-1.5 mb-2 min-h-[30px] border border-zinc-150 dark:border-zinc-800 p-2 rounded-lg bg-zinc-50/20 dark:bg-zinc-900/10">
                    {formTags.length === 0 ? (
                      <span className="text-[10px] text-zinc-400 font-medium italic">No tags selected. Click items below to add.</span>
                    ) : (
                      formTags.map(tag => (
                        <span 
                          key={tag}
                          onClick={() => toggleQuickTag(tag)}
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full cursor-pointer flex items-center gap-1 hover:line-through hover:bg-rose-100 hover:text-rose-700
                            ${getTagStyles(tag)}`}
                        >
                          {tag}
                          <X className="h-2.5 w-2.5" />
                        </span>
                      ))
                    )}
                  </div>

                  {/* Predefined clicking pills */}
                  <div className="space-y-1.5">
                    <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">QUICK SELECT</span>
                    <div className="flex flex-wrap gap-1">
                      {PRESET_TAGS.map(tag => {
                        const isSelected = formTags.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => toggleQuickTag(tag)}
                            className={`text-[10px] px-2.5 py-0.5 rounded-md font-semibold border transition-all cursor-pointer
                              ${isSelected 
                                ? 'bg-orange-50 text-orange-700 border-orange-250 dark:bg-orange-950/25 dark:text-orange-400 dark:border-orange-900/50' 
                                : 'bg-white text-zinc-450 border-zinc-200 hover:bg-zinc-50 dark:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900'}`}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Custom tag manually */}
                  <div className="flex items-center gap-2 pt-1">
                    <div className="relative flex-1">
                      <Tag className="absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
                      <input 
                        type="text"
                        placeholder="Or type bespoke custom tag..."
                        value={customTagInput}
                        onChange={e => setCustomTagInput(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddCustomTag();
                          }
                        }}
                        className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent pl-9 pr-3 py-1.5 text-xs outline-hidden focus:border-orange-500 dark:text-white"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleAddCustomTag}
                      className="px-3 py-1.5 rounded-lg border border-zinc-200 text-xs font-bold bg-zinc-50 hover:bg-zinc-100 dark:border-zinc-850 dark:bg-zinc-900 dark:hover:bg-zinc-850 dark:text-white cursor-pointer"
                    >
                      Add Tag
                    </button>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-1.5">Culinary Description</label>
                  <textarea 
                    value={formDesc} onChange={e => setFormDesc(e.target.value)}
                    placeholder="Provide a culinary breakdown of ingredients, cooking techniques, and flavors..."
                    rows={3}
                    required
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 text-sm outline-hidden focus:border-orange-500 dark:text-white leading-relaxed"
                  />
                </div>

                {/* Modal Actions */}
                <div className="flex space-x-3 pt-3 border-t border-zinc-150 dark:border-zinc-850">
                  <button 
                    type="button" onClick={() => setIsAddModalOpen(false)}
                    className="w-1/2 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 font-bold text-sm text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="w-1/2 py-2.5 rounded-lg bg-orange-500 text-white font-bold text-sm hover:bg-orange-600 shadow-md shadow-orange-500/10 cursor-pointer"
                  >
                    Publish to Menu
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Advanced Edit Item Modal */}
      <AnimatePresence>
        {isEditModalOpen && editingItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white dark:bg-zinc-950 rounded-2xl max-w-2xl w-full shadow-2xl overflow-y-auto max-h-[90vh] relative border border-zinc-200 dark:border-zinc-850"
            >
              {/* Modal Header */}
              <div className="border-b border-zinc-150 dark:border-zinc-850 p-5 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-orange-500/10 text-orange-500">
                    <Edit className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-zinc-900 dark:text-white">Edit Menu Item</h2>
                    <p className="text-xs text-zinc-400 dark:text-zinc-550">Modify "{editingItem.name}" parameters</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsEditModalOpen(false)}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-105 hover:text-zinc-700 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleEditItem} className="p-6 space-y-6">
                
                {/* Visual Image Uploader Box */}
                <div className="space-y-3">
                  <label className="block text-xs font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                    Dish Image
                  </label>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Simulated Upload Area */}
                    <div 
                      onClick={handleSimulatedUpload}
                      className={`border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all min-h-[140px]
                        ${isUploading ? 'border-orange-500 bg-orange-50/5' : 
                          uploadSuccess ? 'border-emerald-500 bg-emerald-50/5' : 
                          'border-zinc-200 hover:border-orange-500 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:border-zinc-800'}`}
                    >
                      {isUploading ? (
                        <div className="space-y-2">
                          <Loader2 className="h-6 w-6 text-orange-500 animate-spin mx-auto" />
                          <span className="text-xs font-bold text-orange-500 block">{uploadProgress}%</span>
                          <span className="text-[10px] text-zinc-400 dark:text-zinc-500 block animate-pulse">{uploadStatusText}</span>
                          <div className="w-24 bg-zinc-200 dark:bg-zinc-800 h-1 rounded-full overflow-hidden mx-auto">
                            <div className="bg-orange-500 h-full transition-all duration-150" style={{ width: `${uploadProgress}%` }}></div>
                          </div>
                        </div>
                      ) : uploadSuccess ? (
                        <div className="space-y-1">
                          <CheckCircle2 className="h-7 w-7 text-emerald-500 mx-auto" />
                          <span className="text-xs font-extrabold text-emerald-500 block">Visual Upload Successful</span>
                          <span className="text-[10px] text-zinc-400 dark:text-zinc-500 block">Click to upload another</span>
                        </div>
                      ) : (
                        <div className="space-y-1.5 flex flex-col items-center">
                          {formImage ? (
                            <div className="relative h-16 w-24 rounded-lg overflow-hidden border border-zinc-200 mb-1">
                              <img src={formImage} alt="current" className="h-full w-full object-cover" />
                              <div className="absolute inset-0 bg-black/45 flex items-center justify-center text-white text-[8px] font-bold">REPLACE</div>
                            </div>
                          ) : (
                            <UploadCloud className="h-7 w-7 text-zinc-400" />
                          )}
                          <span className="text-xs font-extrabold text-zinc-700 dark:text-zinc-350 block">Drag & Drop Dish Photo</span>
                          <span className="text-[10px] text-zinc-450 dark:text-zinc-500 block">or click to upload new</span>
                        </div>
                      )}
                    </div>

                    {/* Pre-curated visual food select gallery */}
                    <div className="bg-zinc-50 dark:bg-zinc-900/50 p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider flex items-center gap-1 mb-2">
                          <ImageIcon className="h-3 w-3 text-orange-500" />
                          Pick Gourmet Preset
                        </span>
                        
                        {/* Preset thumbnails grid */}
                        <div className="grid grid-cols-4 gap-2">
                          {PRESET_IMAGES.filter(img => img.category === formCategory).slice(0, 4).map((img, idx) => {
                            const isSelected = formImage === img.url;
                            return (
                              <div 
                                key={idx}
                                onClick={() => {
                                  setFormImage(img.url);
                                  setUploadSuccess(false);
                                }}
                                className={`h-11 rounded-lg overflow-hidden cursor-pointer border-2 relative transition-all group/thumb
                                  ${isSelected ? 'border-orange-500 scale-102 shadow-xs' : 'border-transparent hover:border-zinc-350'}`}
                                title={img.name}
                              >
                                <img src={img.url} alt={img.name} className="h-full w-full object-cover transition-transform group-hover/thumb:scale-105" />
                                {isSelected && (
                                  <div className="absolute inset-0 bg-orange-500/10 flex items-center justify-center">
                                    <Check className="h-3 w-3 text-white bg-orange-500 rounded-full p-0.2" />
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                      
                      <div className="mt-3 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                        <label className="text-[9px] font-bold text-zinc-400 dark:text-zinc-500 block mb-1">IMAGE SOURCE URL</label>
                        <input 
                          type="text" 
                          value={formImage} 
                          onChange={e => {
                            setFormImage(e.target.value);
                            setUploadSuccess(false);
                          }}
                          placeholder="Or paste custom image address..."
                          className="w-full rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2 py-1 text-[10px] outline-hidden focus:border-orange-500 font-mono"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form fields layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-xs font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-1.5">Dish Name</label>
                    <input 
                      type="text" required value={formName} onChange={e => setFormName(e.target.value)}
                      className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 text-sm outline-hidden focus:border-orange-500 dark:text-white font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-1.5">Price ($)</label>
                    <div className="relative">
                      <DollarSign className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                      <input 
                        type="number" step="0.01" required value={formPrice} onChange={e => setFormPrice(Number(e.target.value))}
                        className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent pl-8 pr-3 py-2 text-sm outline-hidden focus:border-orange-500 dark:text-white font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-1.5">Category</label>
                    <select 
                      value={formCategory} onChange={e => setFormCategory(e.target.value as any)}
                      className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 text-sm outline-hidden focus:border-orange-500 dark:bg-zinc-900 dark:text-white font-medium"
                    >
                      <option value="Appetizers">Appetizers</option>
                      <option value="Mains">Mains</option>
                      <option value="Desserts">Desserts</option>
                      <option value="Drinks">Drinks</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-1.5">Prep Time (minutes)</label>
                    <div className="relative">
                      <Clock className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                      <input 
                        type="number" required value={formPrepTime} onChange={e => setFormPrepTime(Number(e.target.value))}
                        className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent pl-8 pr-3 py-2 text-sm outline-hidden focus:border-orange-500 dark:text-white font-semibold"
                      />
                    </div>
                  </div>

                  {/* Best Seller switch */}
                  <div className="flex items-center justify-between border border-zinc-200 dark:border-zinc-850 p-3 rounded-lg bg-zinc-50/50 dark:bg-zinc-900/30">
                    <div>
                      <span className="text-xs font-extrabold text-zinc-700 dark:text-zinc-300 block">Highlight Best Seller</span>
                      <span className="text-[10px] text-zinc-450 dark:text-zinc-500 block">Adds sparkles tag to card</span>
                    </div>
                    <div 
                      onClick={() => setFormPopular(!formPopular)}
                      className={`w-10 h-6 rounded-full p-0.5 cursor-pointer flex items-center transition-colors duration-200
                        ${formPopular ? 'bg-orange-500' : 'bg-zinc-200 dark:bg-zinc-800'}`}
                    >
                      <motion.div 
                        layout 
                        className="w-5 h-5 bg-white rounded-full shadow-md"
                        animate={{ x: formPopular ? 16 : 0 }}
                      />
                    </div>
                  </div>
                </div>

                {/* Dynamic Tag Builder Selector */}
                <div className="space-y-2">
                  <label className="block text-xs font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                    Dietary & Culinary Tags
                  </label>
                  
                  {/* Active tags visual list */}
                  <div className="flex flex-wrap gap-1.5 mb-2 min-h-[30px] border border-zinc-150 dark:border-zinc-800 p-2 rounded-lg bg-zinc-50/20 dark:bg-zinc-900/10">
                    {formTags.length === 0 ? (
                      <span className="text-[10px] text-zinc-400 font-medium italic">No tags selected. Click items below to add.</span>
                    ) : (
                      formTags.map(tag => (
                        <span 
                          key={tag}
                          onClick={() => toggleQuickTag(tag)}
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full cursor-pointer flex items-center gap-1 hover:line-through hover:bg-rose-100 hover:text-rose-700
                            ${getTagStyles(tag)}`}
                        >
                          {tag}
                          <X className="h-2.5 w-2.5" />
                        </span>
                      ))
                    )}
                  </div>

                  {/* Predefined clicking pills */}
                  <div className="space-y-1.5">
                    <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">QUICK SELECT</span>
                    <div className="flex flex-wrap gap-1">
                      {PRESET_TAGS.map(tag => {
                        const isSelected = formTags.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => toggleQuickTag(tag)}
                            className={`text-[10px] px-2.5 py-0.5 rounded-md font-semibold border transition-all cursor-pointer
                              ${isSelected 
                                ? 'bg-orange-50 text-orange-700 border-orange-250 dark:bg-orange-950/25 dark:text-orange-400 dark:border-orange-900/50' 
                                : 'bg-white text-zinc-450 border-zinc-200 hover:bg-zinc-50 dark:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900'}`}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Custom tag manually */}
                  <div className="flex items-center gap-2 pt-1">
                    <div className="relative flex-1">
                      <Tag className="absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
                      <input 
                        type="text"
                        placeholder="Or type bespoke custom tag..."
                        value={customTagInput}
                        onChange={e => setCustomTagInput(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddCustomTag();
                          }
                        }}
                        className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent pl-9 pr-3 py-1.5 text-xs outline-hidden focus:border-orange-500 dark:text-white"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleAddCustomTag}
                      className="px-3 py-1.5 rounded-lg border border-zinc-200 text-xs font-bold bg-zinc-50 hover:bg-zinc-100 dark:border-zinc-850 dark:bg-zinc-900 dark:hover:bg-zinc-850 dark:text-white cursor-pointer"
                    >
                      Add Tag
                    </button>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-extrabold text-zinc-400 dark:text-zinc-550 uppercase tracking-widest mb-1.5">Culinary Description</label>
                  <textarea 
                    value={formDesc} onChange={e => setFormDesc(e.target.value)}
                    rows={3}
                    required
                    className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 text-sm outline-hidden focus:border-orange-500 dark:text-white leading-relaxed"
                  />
                </div>

                {/* Modal Actions */}
                <div className="flex space-x-3 pt-3 border-t border-zinc-150 dark:border-zinc-850">
                  <button 
                    type="button" onClick={() => setIsEditModalOpen(false)}
                    className="w-1/2 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 font-bold text-sm text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="w-1/2 py-2.5 rounded-lg bg-orange-500 text-white font-bold text-sm hover:bg-orange-600 shadow-md shadow-orange-500/10 cursor-pointer"
                  >
                    Save Changes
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
