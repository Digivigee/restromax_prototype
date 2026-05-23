'use client';

import React, { useState } from 'react';
import { 
  Grid, 
  UserPlus, 
  Trash2, 
  Sparkles, 
  Map, 
  Check, 
  Coffee, 
  AlertCircle,
  Plus,
  RefreshCw,
  Utensils
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { RestaurantTable } from '@/data/mockData';

type Table = RestaurantTable;

interface TablesTabProps {
  tables: RestaurantTable[];
  setTables: React.Dispatch<React.SetStateAction<RestaurantTable[]>>;
}

export default function TablesTab({ tables, setTables }: TablesTabProps) {
  const [activeZone, setActiveZone] = useState<'All' | 'Main Room' | 'Terrace' | 'VIP Lounge'>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);

  // Form states for new table
  const [newTableNum, setNewTableNum] = useState('');
  const [newTableCap, setNewTableCap] = useState(4);
  const [newTableZone, setNewTableZone] = useState<'Main Room' | 'Terrace' | 'VIP Lounge'>('Main Room');

  // Quick Action Forms
  const [actionGuestName, setActionGuestName] = useState('');
  const [actionWaiterName, setActionWaiterName] = useState('');

  const filteredTables = activeZone === 'All' 
    ? tables 
    : tables.filter(t => t.zone === activeZone);

  const getStatusColor = (status: Table['status']) => {
    switch(status) {
      case 'available': return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500 dark:bg-emerald-950/20';
      case 'occupied': return 'bg-rose-500/10 border-rose-500/30 text-rose-500 dark:bg-rose-950/20';
      case 'reserved': return 'bg-indigo-500/10 border-indigo-500/30 text-indigo-500 dark:bg-indigo-950/20';
      case 'dirty': return 'bg-amber-500/10 border-amber-500/30 text-amber-500 dark:bg-amber-950/20';
    }
  };

  const handleAddTable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTableNum) return;

    const num = newTableNum.startsWith('Table') ? newTableNum : `Table ${newTableNum}`;
    
    // Check if table already exists
    if (tables.some(t => t.number.toLowerCase() === num.toLowerCase())) {
      alert("Table identifier already registered in node clusters!");
      return;
    }

    const newT: Table = {
      id: `t-${Date.now()}`,
      number: num,
      capacity: Number(newTableCap),
      shape: Number(newTableCap) > 4 ? 'booth' : Number(newTableCap) > 2 ? 'round' : 'square',
      status: 'available',
      zone: newTableZone,
      waiter: 'Samantha C.'
    };

    setTables(prev => [...prev, newT]);
    setIsModalOpen(false);
    setNewTableNum('');
  };

  const executeTableAction = (action: 'seat' | 'clean' | 'reserve' | 'free') => {
    if (!selectedTable) return;

    setTables(prev => prev.map(t => {
      if (t.number === selectedTable.number) {
        switch(action) {
          case 'seat':
            return { 
              ...t, 
              status: 'occupied', 
              currentGuest: actionGuestName || 'Walk-in Guest', 
              activeBill: 0,
              waiter: actionWaiterName || 'Samantha C.'
            };
          case 'clean':
            return { ...t, status: 'available', currentGuest: undefined, activeBill: undefined };
          case 'reserve':
            return { 
              ...t, 
              status: 'reserved', 
              currentGuest: actionGuestName || 'VIP Reservation',
              waiter: actionWaiterName || 'Samantha C.'
            };
          case 'free':
            return { ...t, status: 'dirty', currentGuest: undefined };
        }
      }
      return t;
    }));

    setSelectedTable(null);
    setActionGuestName('');
    setActionWaiterName('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header sections */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-100 dark:border-zinc-900 pb-5">
        <div>
          <h2 className="text-xl font-bold tracking-tight bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">Dining Tables & Zones</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Manage 2D physical seat structures, dining room capacities, and real-time waiter assignments.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 text-xs font-bold text-white bg-orange-500 rounded-lg hover:bg-orange-600 active:scale-95 transition-all flex items-center gap-2 shadow-lg shadow-orange-500/10"
        >
          <Plus className="h-4 w-4" />
          <span>Add Dining Table</span>
        </button>
      </div>

      {/* Grid counters summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        <div className="p-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center shrink-0">
            <Grid className="h-4.5 w-4.5 text-zinc-500" />
          </div>
          <div>
            <div className="text-[9px] uppercase font-extrabold text-zinc-450 tracking-wider font-mono">Total Tables</div>
            <div className="text-base font-black mt-0.5">{tables.length} Active</div>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
            <Check className="h-4.5 w-4.5" />
          </div>
          <div>
            <div className="text-[9px] uppercase font-extrabold text-zinc-450 tracking-wider font-mono">Available</div>
            <div className="text-base font-black mt-0.5 text-emerald-500">
              {tables.filter(t => t.status === 'available').length} Vacant
            </div>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-rose-500/10 text-rose-500 flex items-center justify-center shrink-0">
            <Utensils className="h-4.5 w-4.5" />
          </div>
          <div>
            <div className="text-[9px] uppercase font-extrabold text-zinc-450 tracking-wider font-mono">Dining Seated</div>
            <div className="text-base font-black mt-0.5 text-rose-500">
              {tables.filter(t => t.status === 'occupied').length} Busy
            </div>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
            <Coffee className="h-4.5 w-4.5 animate-bounce" />
          </div>
          <div>
            <div className="text-[9px] uppercase font-extrabold text-zinc-450 tracking-wider font-mono">Dirty / Cleanup</div>
            <div className="text-base font-black mt-0.5 text-amber-500">
              {tables.filter(t => t.status === 'dirty').length} Tables
            </div>
          </div>
        </div>

      </div>

      {/* Zone Switchers pills */}
      <div className="flex space-x-1.5 border-b border-zinc-150 dark:border-zinc-900 pb-3 shrink-0">
        {(['All', 'Main Room', 'Terrace', 'VIP Lounge'] as const).map(zone => (
          <button
            key={zone}
            onClick={() => setActiveZone(zone)}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors
              ${activeZone === zone 
                ? 'bg-orange-500 text-white' 
                : 'bg-zinc-100 dark:bg-zinc-900/50 text-zinc-650 hover:bg-zinc-200 dark:hover:bg-zinc-900'}`}
          >
            {zone}
          </button>
        ))}
      </div>

      {/* Tables Layout Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredTables.map(table => (
            <motion.div
              key={table.number}
              layout
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              whileHover={{ scale: 1.03, y: -2 }}
              onClick={() => setSelectedTable(table)}
              className={`p-4 rounded-2xl border-2 cursor-pointer flex flex-col justify-between h-40 transition-all select-none shadow-xs
                ${getStatusColor(table.status)}`}
            >
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-mono">{table.zone}</span>
                  <span className="text-[10px] bg-black/10 dark:bg-white/10 px-2 py-0.5 rounded font-bold font-mono">
                    {table.capacity} Pax
                  </span>
                </div>
                
                <h4 className="text-base font-extrabold tracking-tight mt-1">{table.number}</h4>
                
                {table.currentGuest ? (
                  <p className="text-[10px] font-bold text-zinc-800 dark:text-zinc-200 truncate mt-1">
                    👤 {table.currentGuest}
                  </p>
                ) : (
                  <p className="text-[10px] text-zinc-550 dark:text-zinc-450 mt-1 italic">
                    {table.status === 'dirty' ? '🧹 Needs Cleaning' : '✓ Vacant'}
                  </p>
                )}
              </div>

              <div className="border-t border-zinc-900/10 dark:border-white/5 pt-2.5 flex justify-between items-center text-[9px] mt-2 shrink-0 font-bold">
                <span className="capitalize">{table.status}</span>
                {table.activeBill !== undefined && (
                  <span className="text-rose-500 dark:text-rose-400 font-extrabold text-xs">
                    ${table.activeBill.toFixed(2)}
                  </span>
                )}
              </div>

            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Table Detail Drawer Modal */}
      <AnimatePresence>
        {selectedTable && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTable(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl p-6 shadow-2xl w-full max-w-sm relative z-10 font-semibold text-xs"
            >
              <h3 className="text-base font-extrabold text-zinc-950 dark:text-white border-b border-zinc-100 dark:border-zinc-900 pb-3 flex justify-between items-center shrink-0">
                <span>Configure {selectedTable.number}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-bold font-mono ${getStatusColor(selectedTable.status)}`}>
                  {selectedTable.status}
                </span>
              </h3>

              <div className="mt-4 space-y-4">
                
                {/* Information matrix */}
                <div className="p-3.5 bg-zinc-50 dark:bg-zinc-900/50 rounded-xl space-y-2 border border-zinc-100 dark:border-zinc-850">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Dining Zone:</span>
                    <span className="font-bold">{selectedTable.zone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Total Seating Capacity:</span>
                    <span className="font-bold">{selectedTable.capacity} Seats</span>
                  </div>
                  {selectedTable.waiter && (
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Assigned Host:</span>
                      <span className="font-bold text-orange-500">{selectedTable.waiter}</span>
                    </div>
                  )}
                </div>

                {/* Form fields for seating guest */}
                {selectedTable.status === 'available' && (
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="block text-zinc-400 font-bold">Guest Name</label>
                      <input 
                        type="text"
                        value={actionGuestName}
                        onChange={(e) => setActionGuestName(e.target.value)}
                        placeholder="e.g. Charles Darwin (VIP)"
                        className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-250 dark:border-zinc-800 rounded-lg px-3 py-2 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-zinc-900 dark:text-white font-medium"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-zinc-400 font-bold">Waiter Name</label>
                      <input 
                        type="text"
                        value={actionWaiterName}
                        onChange={(e) => setActionWaiterName(e.target.value)}
                        placeholder="e.g. Samantha Collins"
                        className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-250 dark:border-zinc-800 rounded-lg px-3 py-2 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-zinc-900 dark:text-white font-medium"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <button
                        onClick={() => executeTableAction('seat')}
                        className="py-2.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-bold text-center flex items-center justify-center gap-1"
                      >
                        <UserPlus className="h-4 w-4" />
                        <span>Seat Guests</span>
                      </button>
                      <button
                        onClick={() => executeTableAction('reserve')}
                        className="py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-bold text-center flex items-center justify-center gap-1"
                      >
                        <Sparkles className="h-4 w-4" />
                        <span>Book Table</span>
                      </button>
                    </div>
                  </div>
                )}

                {selectedTable.status === 'occupied' && (
                  <div className="space-y-3 pt-2">
                    <div className="p-3 bg-rose-500/5 border border-rose-500/10 rounded-xl text-rose-500 text-center flex items-center gap-2">
                      <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                      <span className="text-[10px] leading-tight text-left">Guests are dining. Checkout must be processed through the Billing POS checkout module.</span>
                    </div>
                    <button
                      onClick={() => executeTableAction('free')}
                      className="w-full py-2.5 border border-rose-500/30 text-rose-500 bg-rose-500/5 hover:bg-rose-500/10 font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span>Force Clear occupancy</span>
                    </button>
                  </div>
                )}

                {selectedTable.status === 'dirty' && (
                  <button
                    onClick={() => executeTableAction('clean')}
                    className="w-full py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-bold flex items-center justify-center gap-1.5"
                  >
                    <RefreshCw className="h-4 w-4 shrink-0 animate-spin" />
                    <span>Complete Table Sanitization</span>
                  </button>
                )}

                {selectedTable.status === 'reserved' && (
                  <button
                    onClick={() => executeTableAction('seat')}
                    className="w-full py-2.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-bold flex items-center justify-center gap-1.5"
                  >
                    <UserPlus className="h-4 w-4" />
                    <span>Transition Reservation to Seated</span>
                  </button>
                )}

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Table Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl p-6 shadow-2xl w-full max-w-sm relative z-10 font-semibold text-xs animate-none"
            >
              <h3 className="text-sm font-bold text-zinc-950 dark:text-white border-b border-zinc-100 dark:border-zinc-900 pb-3">Register New Dining Table</h3>
              
              <form onSubmit={handleAddTable} className="space-y-4 mt-4">
                
                <div className="space-y-1">
                  <label className="block text-zinc-400 font-bold">Table Number / Label</label>
                  <input 
                    type="text"
                    required
                    value={newTableNum}
                    onChange={(e) => setNewTableNum(e.target.value)}
                    placeholder="e.g. 10 or Table 10"
                    className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-250 dark:border-zinc-800 rounded-lg px-3 py-2 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-zinc-900 dark:text-white font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-zinc-400 font-bold">Capacity (Guests)</label>
                    <select
                      value={newTableCap}
                      onChange={(e) => setNewTableCap(Number(e.target.value))}
                      className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-250 dark:border-zinc-800 rounded-lg px-3 py-2 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-zinc-900 dark:text-white font-medium"
                    >
                      <option value="2">2 Pax</option>
                      <option value="4">4 Pax</option>
                      <option value="6">6 Pax</option>
                      <option value="8">8 Pax (VIP)</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="block text-zinc-400 font-bold">Dining Room Zone</label>
                    <select
                      value={newTableZone}
                      onChange={(e) => setNewTableZone(e.target.value as any)}
                      className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-250 dark:border-zinc-800 rounded-lg px-3 py-2 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-zinc-900 dark:text-white font-medium"
                    >
                      <option value="Main Room">Main Room</option>
                      <option value="Terrace">Terrace</option>
                      <option value="VIP Lounge">VIP Lounge</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-orange-500 font-bold text-white hover:bg-orange-600 rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-lg shadow-orange-500/10 text-xs"
                >
                  <Plus className="h-4 w-4" />
                  <span>Register Table</span>
                </button>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
