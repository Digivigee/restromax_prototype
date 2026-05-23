'use client';

import React, { useState } from 'react';
import { 
  GitBranch, 
  Layers, 
  DollarSign, 
  Sliders, 
  Plus, 
  Trash2, 
  Save, 
  CheckCircle,
  HelpCircle,
  Copy,
  Utensils
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Variant {
  id: string;
  name: string; // e.g. "Double Patty", "Gluten-Free Bun"
  category: 'Size' | 'Extras' | 'Preparation';
  priceOffset: number; // e.g. +12.00
  available: boolean;
}

interface MenuItemWithVariants {
  id: string;
  name: string;
  category: string;
  basePrice: number;
  variants: Variant[];
}

export default function VariantsTab() {
  const [menuItems, setMenuItems] = useState<MenuItemWithVariants[]>([
    {
      id: 'm-1',
      name: 'Wagyu Signature Burger',
      category: 'Mains',
      basePrice: 42.00,
      variants: [
        { id: 'v-1', name: 'Double Wagyu Patty', category: 'Extras', priceOffset: 12.00, available: true },
        { id: 'v-2', name: 'Gluten-Free Charcoal Bun', category: 'Size', priceOffset: 2.50, available: true },
        { id: 'v-3', name: 'Black Truffle Aioli Spread', category: 'Extras', priceOffset: 6.00, available: true }
      ]
    },
    {
      id: 'm-2',
      name: 'Black Truffle Tagliatelle',
      category: 'Mains',
      basePrice: 38.00,
      variants: [
        { id: 'v-4', name: 'Shaved Alba White Truffle', category: 'Extras', priceOffset: 25.00, available: true },
        { id: 'v-5', name: 'Extra Tagliatelle Pasta Share', category: 'Size', priceOffset: 8.00, available: true }
      ]
    },
    {
      id: 'm-3',
      name: 'Hibiscus Rose Mocktail',
      category: 'Drinks',
      basePrice: 14.00,
      variants: [
        { id: 'v-6', name: 'Large Fine Crystal Goblet', category: 'Size', priceOffset: 3.00, available: true },
        { id: 'v-7', name: 'Add Premium Botanist Gin Shot', category: 'Extras', priceOffset: 8.50, available: true }
      ]
    }
  ]);

  const [selectedItem, setSelectedItem] = useState<MenuItemWithVariants>(menuItems[0]);
  const [isAddingVariant, setIsAddingVariant] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState('');

  // New variant Form states
  const [newVarName, setNewVarName] = useState('');
  const [newVarCat, setNewVarCat] = useState<'Size' | 'Extras' | 'Preparation'>('Extras');
  const [newVarOffset, setNewVarOffset] = useState('');

  const handleSelectMenuItem = (item: MenuItemWithVariants) => {
    setSelectedItem(item);
    setSaveSuccess('');
  };

  const handleUpdatePriceOffset = (variantId: string, value: number) => {
    setMenuItems(prev => prev.map(item => {
      if (item.id === selectedItem.id) {
        const updatedVariants = item.variants.map(v => 
          v.id === variantId ? { ...v, priceOffset: value } : v
        );
        const updatedItem = { ...item, variants: updatedVariants };
        // Sync selected item state
        if (selectedItem.id === item.id) {
          setSelectedItem(updatedItem);
        }
        return updatedItem;
      }
      return item;
    }));
  };

  const handleToggleVariantAvailability = (variantId: string) => {
    setMenuItems(prev => prev.map(item => {
      if (item.id === selectedItem.id) {
        const updatedVariants = item.variants.map(v => 
          v.id === variantId ? { ...v, available: !v.available } : v
        );
        const updatedItem = { ...item, variants: updatedVariants };
        if (selectedItem.id === item.id) {
          setSelectedItem(updatedItem);
        }
        return updatedItem;
      }
      return item;
    }));
  };

  const handleAddVariant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVarName) return;

    const newV: Variant = {
      id: `v-${Date.now()}`,
      name: newVarName,
      category: newVarCat,
      priceOffset: Number(newVarOffset) || 0.00,
      available: true
    };

    setMenuItems(prev => prev.map(item => {
      if (item.id === selectedItem.id) {
        const updatedItem = { ...item, variants: [...item.variants, newV] };
        setSelectedItem(updatedItem);
        return updatedItem;
      }
      return item;
    }));

    setIsAddingVariant(false);
    setNewVarName('');
    setNewVarOffset('');
  };

  const handleDeleteVariant = (variantId: string) => {
    setMenuItems(prev => prev.map(item => {
      if (item.id === selectedItem.id) {
        const updatedVariants = item.variants.filter(v => v.id !== variantId);
        const updatedItem = { ...item, variants: updatedVariants };
        setSelectedItem(updatedItem);
        return updatedItem;
      }
      return item;
    }));
  };

  const handleSaveChanges = () => {
    setSaveSuccess('Uploading variant price vectors to remote branch instances...');
    setTimeout(() => {
      setSaveSuccess("Success: Mapped 15 relational tables & variant offsets successfully!");
    }, 1200);
  };

  return (
    <div className="space-y-6">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-100 dark:border-zinc-900 pb-5">
        <div>
          <h2 className="text-xl font-bold tracking-tight bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">Menu Item Variants & Options</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Configure size variations, pricing multipliers, and recipe additions that map directly to central schema tables.</p>
        </div>
        <button 
          onClick={handleSaveChanges}
          className="px-4 py-2 text-xs font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-700 active:scale-95 transition-all flex items-center gap-2 shadow-lg shadow-purple-600/10"
        >
          <Save className="h-4 w-4" />
          <span>Save Variant Matrix</span>
        </button>
      </div>

      {/* Save state notification banner */}
      <AnimatePresence>
        {saveSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`p-3 text-xs font-bold rounded-xl flex items-center gap-2
              ${saveSuccess.includes("Success") 
                ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-500' 
                : 'bg-purple-500/10 border border-purple-500/20 text-purple-400 animate-pulse'}`}
          >
            {saveSuccess.includes("Success") ? (
              <CheckCircle className="h-4.5 w-4.5 shrink-0" />
            ) : (
              <div className="h-3.5 w-3.5 rounded-full border-2 border-purple-400 border-t-transparent animate-spin" />
            )}
            <span>{saveSuccess}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Layout grid columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Side: Selectable Gourmet Menu Items */}
        <div className="md:col-span-1 space-y-4">
          <div className="text-xs uppercase font-extrabold tracking-wider text-zinc-400 font-mono">Select Culinary Target</div>
          <div className="space-y-2">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleSelectMenuItem(item)}
                className={`w-full p-4 rounded-2xl border text-left flex justify-between items-center transition-all hover:scale-[1.01] active:scale-99
                  ${selectedItem.id === item.id 
                    ? 'border-orange-500/40 bg-orange-500/5 dark:bg-orange-950/10 text-orange-500' 
                    : 'border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-950 text-zinc-650 dark:text-zinc-350'}`}
              >
                <div className="space-y-1">
                  <span className="text-[9px] uppercase font-bold text-zinc-400 font-mono">{item.category}</span>
                  <h4 className="font-extrabold text-xs text-zinc-900 dark:text-white leading-tight">{item.name}</h4>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-zinc-400">Base Price</span>
                  <strong className="block text-indigo-500 font-black text-xs mt-0.5">${item.basePrice.toFixed(2)}</strong>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Options and Variants modifier grid */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <div className="text-xs uppercase font-extrabold tracking-wider text-zinc-400 font-mono">
              Variants for <strong className="text-orange-500">{selectedItem.name}</strong>
            </div>
            <button
              onClick={() => setIsAddingVariant(true)}
              className="px-3 py-1.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-bold flex items-center gap-1 text-[11px] shadow-sm"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Variant</span>
            </button>
          </div>

          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl p-5 space-y-4 shadow-xs">
            
            {/* Variants table */}
            <div className="space-y-3.5">
              {selectedItem.variants.map((v) => (
                <div 
                  key={v.id} 
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-3.5 bg-zinc-50 dark:bg-zinc-900/50 rounded-xl border border-zinc-100 dark:border-zinc-850"
                >
                  <div className="flex items-center gap-3 w-full sm:w-auto shrink-0">
                    <div className="h-8 w-8 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                      <Sliders className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-bold text-zinc-400 font-mono tracking-wider">{v.category}</span>
                      <h5 className="font-extrabold text-xs text-zinc-900 dark:text-white leading-tight">{v.name}</h5>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto shrink-0 font-semibold text-xs">
                    
                    {/* Price modifier input */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-zinc-400 block font-bold">Price Offset:</span>
                      <div className="relative w-24">
                        <input
                          type="number"
                          step="0.01"
                          value={v.priceOffset}
                          onChange={(e) => handleUpdatePriceOffset(v.id, Number(e.target.value))}
                          className="w-full bg-white dark:bg-black/40 border border-zinc-200 dark:border-zinc-800 rounded-lg px-2.5 py-1.5 pl-6 outline-hidden focus:border-orange-500 text-zinc-900 dark:text-white font-black"
                        />
                        <DollarSign className="absolute top-1/2 left-2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-450" />
                      </div>
                    </div>

                    {/* Stock switch */}
                    <button
                      onClick={() => handleToggleVariantAvailability(v.id)}
                      className={`h-6 w-11 rounded-full p-0.5 transition-all
                        ${v.available ? 'bg-orange-500 flex justify-end' : 'bg-zinc-300 dark:bg-zinc-800 flex justify-start'}`}
                    >
                      <span className="h-5 w-5 rounded-full bg-white shadow-xs" />
                    </button>

                    {/* Trash delete */}
                    <button
                      onClick={() => handleDeleteVariant(v.id)}
                      className="p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-900 text-zinc-400 hover:text-red-500 rounded-lg transition-colors shrink-0"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>

                  </div>
                </div>
              ))}

              {selectedItem.variants.length === 0 && (
                <div className="py-12 text-center text-zinc-450 italic bg-transparent">
                  No variants defined for this item. Click "Add Variant" to configure.
                </div>
              )}
            </div>

          </div>
        </div>

      </div>

      {/* Add Variant Dialog Modal */}
      <AnimatePresence>
        {isAddingVariant && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddingVariant(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl p-6 shadow-2xl w-full max-w-sm relative z-10 font-semibold text-xs"
            >
              <h3 className="text-sm font-bold text-zinc-950 dark:text-white border-b border-zinc-100 dark:border-zinc-900 pb-3">Configure New Variant Option</h3>
              
              <form onSubmit={handleAddVariant} className="space-y-4 mt-4">
                
                <div className="space-y-1">
                  <label className="block text-zinc-400 font-bold">Variant Label</label>
                  <input 
                    type="text"
                    required
                    value={newVarName}
                    onChange={(e) => setNewVarName(e.target.value)}
                    placeholder="e.g. Extra Caviar Topping"
                    className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-250 dark:border-zinc-800 rounded-lg px-3 py-2 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-zinc-900 dark:text-white font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-zinc-400 font-bold">Variant Group</label>
                    <select
                      value={newVarCat}
                      onChange={(e) => setNewVarCat(e.target.value as any)}
                      className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-250 dark:border-zinc-800 rounded-lg px-3 py-2 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-zinc-900 dark:text-white font-medium"
                    >
                      <option value="Size">Size Group</option>
                      <option value="Extras">Extras Group</option>
                      <option value="Preparation">Preparation Group</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="block text-zinc-400 font-bold">Price Offset ($)</label>
                    <input 
                      type="number"
                      step="0.01"
                      value={newVarOffset}
                      onChange={(e) => setNewVarOffset(e.target.value)}
                      placeholder="e.g. 5.00"
                      className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-250 dark:border-zinc-800 rounded-lg px-3 py-2 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-zinc-900 dark:text-white font-medium"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 font-bold text-white rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-lg shadow-orange-500/10 text-xs"
                >
                  <Plus className="h-4 w-4" />
                  <span>Register Variant Option</span>
                </button>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
