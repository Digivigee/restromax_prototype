'use client';

import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Clock, 
  User, 
  Utensils, 
  ChevronRight, 
  Check, 
  X,
  Play,
  CheckCircle,
  Truck,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Order, MenuItem, RestaurantTable } from '@/data/mockData';

interface OrdersTabProps {
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  menuItems: MenuItem[];
  tables: RestaurantTable[];
  setTables: React.Dispatch<React.SetStateAction<RestaurantTable[]>>;
}

export default function OrdersTab({ orders, setOrders, menuItems, tables, setTables }: OrdersTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isNewOrderModalOpen, setIsNewOrderModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // New Order Form state
  const [newGuestName, setNewGuestName] = useState('');
  const [newTableNumber, setNewTableNumber] = useState('Table 1');
  const [newOrderType, setNewOrderType] = useState<'dine-in' | 'takeaway' | 'delivery'>('dine-in');
  const [newNotes, setNewNotes] = useState('');
  const [cart, setCart] = useState<{ menuItem: MenuItem; quantity: number }[]>([]);

  // Filter orders by search
  const filteredOrders = orders.filter(order => 
    order.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.tableNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Kanban columns
  const columns = [
    { id: 'pending', label: 'Pending', color: 'border-amber-500 bg-amber-500/5', text: 'text-amber-500' },
    { id: 'preparing', label: 'Preparing', color: 'border-blue-500 bg-blue-500/5', text: 'text-blue-500' },
    { id: 'ready', label: 'Ready to Serve', color: 'border-purple-500 bg-purple-500/5', text: 'text-purple-500' },
    { id: 'delivered', label: 'Delivered', color: 'border-emerald-500 bg-emerald-500/5', text: 'text-emerald-500' }
  ];

  // Helper to advance order status
  const advanceOrderStatus = (id: string, currentStatus: Order['status']) => {
    let nextStatus: Order['status'] = 'pending';
    if (currentStatus === 'pending') nextStatus = 'preparing';
    else if (currentStatus === 'preparing') nextStatus = 'ready';
    else if (currentStatus === 'ready') nextStatus = 'delivered';
    else return;

    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: nextStatus } : o));
    if (selectedOrder && selectedOrder.id === id) {
      setSelectedOrder(prev => prev ? { ...prev, status: nextStatus } : null);
    }
  };

  const cancelOrder = (id: string) => {
    if (confirm('Are you sure you want to cancel this order?')) {
      setOrders(prev => prev.filter(o => o.id !== id));
      setSelectedOrder(null);
    }
  };

  // Add item to new order cart
  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.menuItem.id === item.id);
      if (existing) {
        return prev.map(i => i.menuItem.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { menuItem: item, quantity: 1 }];
    });
  };

  // Adjust quantity in cart
  const adjustCartQty = (itemId: string, amount: number) => {
    setCart(prev => prev.map(i => {
      if (i.menuItem.id === itemId) {
        const newQty = i.quantity + amount;
        return newQty > 0 ? { ...i, quantity: newQty } : i;
      }
      return i;
    }).filter(i => i.quantity > 0));
  };

  // Place New Order
  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuestName.trim()) {
      alert('Please enter guest name');
      return;
    }
    if (cart.length === 0) {
      alert('Cart is empty. Add menu items first!');
      return;
    }

    const totalPrice = cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
    const newOrder: Order = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      guestName: newGuestName,
      tableNumber: newOrderType === 'dine-in' ? newTableNumber : newOrderType === 'takeaway' ? 'Takeaway' : 'Delivery',
      items: cart.map(i => ({
        name: i.menuItem.name,
        quantity: i.quantity,
        price: i.menuItem.price
      })),
      totalPrice,
      timePlaced: 'Just now',
      timestamp: Date.now(),
      status: 'pending',
      type: newOrderType,
      notes: newNotes.trim() || undefined
    };

    setOrders(prev => [newOrder, ...prev]);

    // Update physical table occupancy if dine-in
    if (newOrderType === 'dine-in') {
      setTables(prev => prev.map(t => 
        t.number === newTableNumber 
          ? { ...t, status: 'occupied', currentGuest: newGuestName, activeBill: totalPrice } 
          : t
      ));
    }

    setIsNewOrderModalOpen(false);
    
    // Reset Form
    setNewGuestName('');
    setNewNotes('');
    setCart([]);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Kitchen & Service KDS</h1>
          <p className="text-sm text-zinc-500">Live order tracking and queue management</p>
        </div>
        <button 
          onClick={() => setIsNewOrderModalOpen(true)}
          className="flex items-center space-x-2 rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600 shadow-sm transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Place New Order</span>
        </button>
      </div>

      {/* Search Bar / Filters */}
      <div className="relative">
        <Search className="absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-zinc-400" />
        <input 
          type="text"
          placeholder="Search by Order ID, Guest Name or Table..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-10 pr-4 text-sm outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 dark:border-zinc-800 dark:bg-zinc-900"
        />
      </div>

      {/* Kanban Board Container */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 flex-1 overflow-x-auto pb-4">
        {columns.map(col => {
          const colOrders = filteredOrders.filter(o => o.status === col.id);
          return (
            <div key={col.id} className="flex flex-col min-w-[250px] max-h-[70vh]">
              {/* Column Header */}
              <div className={`mb-3 flex items-center justify-between border-t-2 ${col.color} pt-2.5 px-1`}>
                <span className="font-bold text-sm tracking-wide">{col.label}</span>
                <span className={`rounded-full bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-xs font-bold ${col.text}`}>
                  {colOrders.length}
                </span>
              </div>

              {/* Column Cards */}
              <div className="flex-1 space-y-3 overflow-y-auto pr-1">
                <AnimatePresence>
                  {colOrders.map(order => (
                    <motion.div 
                      key={order.id}
                      layoutId={`order-${order.id}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      onClick={() => setSelectedOrder(order)}
                      className={`cursor-pointer rounded-xl border border-zinc-200 bg-white p-4 shadow-2xs hover:shadow-md transition-shadow dark:border-zinc-800 dark:bg-zinc-900 relative ${selectedOrder?.id === order.id ? 'ring-2 ring-orange-500' : ''}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-zinc-400">{order.id}</span>
                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold border
                          ${order.type === 'dine-in' ? 'bg-orange-50 text-orange-600 border-orange-200 dark:bg-orange-950/20 dark:text-orange-400' : ''}
                          ${order.type === 'takeaway' ? 'bg-indigo-50 text-indigo-600 border-indigo-200 dark:bg-indigo-950/20 dark:text-indigo-400' : ''}
                          ${order.type === 'delivery' ? 'bg-teal-50 text-teal-600 border-teal-200 dark:bg-teal-950/20 dark:text-teal-400' : ''}
                        `}>
                          {order.type === 'dine-in' ? order.tableNumber : order.type}
                        </span>
                      </div>
                      
                      <h4 className="mt-2 font-bold text-sm text-zinc-800 dark:text-zinc-100">{order.guestName}</h4>
                      
                      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 truncate">
                        {order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                      </p>

                      <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-400 border-t border-zinc-50 dark:border-zinc-800 pt-2">
                        <span className="flex items-center">
                          <Clock className="mr-1 h-3.5 w-3.5" />
                          {order.timePlaced}
                        </span>
                        <span className="font-bold text-zinc-800 dark:text-zinc-200">${order.totalPrice.toFixed(2)}</span>
                      </div>

                      {order.notes && (
                        <div className="absolute right-3.5 bottom-8 text-amber-500">
                          <MessageSquare className="h-4 w-4" />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Order Detail Sidebar/Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/40 backdrop-blur-xs">
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="h-full w-full max-w-md bg-white p-6 shadow-2xl dark:bg-zinc-950 flex flex-col"
            >
              {/* Detail Header */}
              <div className="flex items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
                <div>
                  <div className="flex items-center space-x-2">
                    <h2 className="text-lg font-bold">{selectedOrder.id}</h2>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold uppercase border
                      ${selectedOrder.status === 'pending' ? 'bg-amber-50 text-amber-600 border-amber-200' : ''}
                      ${selectedOrder.status === 'preparing' ? 'bg-blue-50 text-blue-600 border-blue-200' : ''}
                      ${selectedOrder.status === 'ready' ? 'bg-purple-50 text-purple-600 border-purple-200' : ''}
                      ${selectedOrder.status === 'delivered' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : ''}
                    `}>
                      {selectedOrder.status}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-1">Placed at {selectedOrder.timePlaced}</p>
                </div>
                <button 
                  onClick={() => setSelectedOrder(null)}
                  className="rounded-lg p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-850"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Order Info */}
              <div className="mt-6 space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-400">Guest Name</span>
                  <span className="font-bold flex items-center"><User className="mr-1.5 h-4 w-4 text-zinc-400" />{selectedOrder.guestName}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-400">Dining Option</span>
                  <span className="font-bold capitalize">{selectedOrder.type}</span>
                </div>
                {selectedOrder.type === 'dine-in' && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-400">Table</span>
                    <span className="font-bold flex items-center"><Utensils className="mr-1.5 h-4 w-4 text-zinc-400" />{selectedOrder.tableNumber}</span>
                  </div>
                )}
              </div>

              {/* Order Items */}
              <div className="mt-6 flex-1 overflow-y-auto border-y border-zinc-100 py-4 dark:border-zinc-800">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">Order items</h3>
                <div className="space-y-3">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-sm">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-orange-500 bg-orange-50 dark:bg-orange-950/30 px-2 py-0.5 rounded text-xs">{item.quantity}x</span>
                        <span className="font-semibold">{item.name}</span>
                      </div>
                      <span className="font-bold text-zinc-600 dark:text-zinc-400">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                {selectedOrder.notes && (
                  <div className="mt-5 rounded-lg bg-amber-50/50 border border-amber-200/50 p-3.5 dark:bg-amber-950/10 dark:border-amber-900/30">
                    <h4 className="text-[11px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wide">Preparation Instructions</h4>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">{selectedOrder.notes}</p>
                  </div>
                )}
              </div>

              {/* Order Total & Action buttons */}
              <div className="mt-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-zinc-400">Grand Total</span>
                  <span className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">${selectedOrder.totalPrice.toFixed(2)}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button 
                    onClick={() => cancelOrder(selectedOrder.id)}
                    className="flex items-center justify-center space-x-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 px-4 py-2.5 text-sm font-semibold hover:bg-zinc-50 dark:hover:bg-zinc-900 text-red-500"
                  >
                    <X className="h-4.5 w-4.5" />
                    <span>Cancel Order</span>
                  </button>

                  {selectedOrder.status !== 'delivered' && (
                    <button 
                      onClick={() => advanceOrderStatus(selectedOrder.id, selectedOrder.status)}
                      className="flex items-center justify-center space-x-1.5 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 shadow-xs"
                    >
                      {selectedOrder.status === 'pending' && <Play className="h-4.5 w-4.5 fill-white" />}
                      {selectedOrder.status === 'preparing' && <Check className="h-4.5 w-4.5" />}
                      {selectedOrder.status === 'ready' && <Truck className="h-4.5 w-4.5" />}
                      <span>
                        {selectedOrder.status === 'pending' && 'Start Cooking'}
                        {selectedOrder.status === 'preparing' && 'Ready to Serve'}
                        {selectedOrder.status === 'ready' && 'Deliver Order'}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Place New Order slide-over Dialog */}
      <AnimatePresence>
        {isNewOrderModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-zinc-950 rounded-xl max-w-4xl w-full h-[90vh] shadow-2xl p-6 flex flex-col"
            >
              {/* Form Header */}
              <div className="flex justify-between items-center border-b border-zinc-100 pb-3 dark:border-zinc-800">
                <h2 className="text-lg font-bold">New Order POS Terminal</h2>
                <button 
                  onClick={() => setIsNewOrderModalOpen(false)}
                  className="rounded-lg p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Form Layout Split */}
              <div className="flex-1 grid grid-cols-1 lg:grid-cols-5 gap-6 mt-4 overflow-hidden">
                {/* Menu items selection panel (left cols) */}
                <div className="lg:col-span-3 flex flex-col overflow-hidden">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">Select Dishes</h3>
                  <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                    {['Appetizers', 'Mains', 'Desserts', 'Drinks'].map(cat => (
                      <div key={cat} className="space-y-2">
                        <h4 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 border-b border-zinc-50 dark:border-zinc-900 pb-1">{cat}</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {menuItems
                            .filter(i => i.category === cat && i.inStock)
                            .map(item => (
                              <div 
                                key={item.id}
                                onClick={() => addToCart(item)}
                                className="cursor-pointer flex items-center justify-between p-3.5 border border-zinc-100 rounded-lg hover:border-orange-500 dark:border-zinc-900 dark:bg-zinc-900/50 hover:bg-orange-50/5 hover:scale-101 transition-all"
                              >
                                <div>
                                  <span className="font-semibold text-sm">{item.name}</span>
                                  <p className="text-[11px] text-zinc-400 mt-0.5">${item.price.toFixed(2)}</p>
                                </div>
                                <Plus className="h-4 w-4 text-orange-500" />
                              </div>
                            ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Checkout summary details panel (right cols) */}
                <div className="lg:col-span-2 border-l border-zinc-100 pl-6 dark:border-zinc-800 flex flex-col overflow-hidden">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">Checkout Details</h3>
                  <form onSubmit={handlePlaceOrder} className="flex-1 flex flex-col overflow-hidden">
                    <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                      {/* Guest name */}
                      <div>
                        <label className="block text-xs font-bold text-zinc-400 mb-1">Guest Name</label>
                        <input 
                          type="text" 
                          required
                          value={newGuestName}
                          onChange={e => setNewGuestName(e.target.value)}
                          placeholder="e.g. Eleanor Vance"
                          className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3.5 py-1.5 text-sm outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                        />
                      </div>

                      {/* Order Type */}
                      <div>
                        <label className="block text-xs font-bold text-zinc-400 mb-1.5">Order Type</label>
                        <div className="grid grid-cols-3 gap-2">
                          {['dine-in', 'takeaway', 'delivery'].map(type => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setNewOrderType(type as any)}
                              className={`py-1.5 rounded-lg text-xs font-semibold capitalize border transition-all
                                ${newOrderType === type 
                                  ? 'bg-orange-500 text-white border-orange-500' 
                                  : 'bg-transparent text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:text-zinc-600 dark:hover:text-zinc-200'}`}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Table Selector (If Dine in) */}
                      {newOrderType === 'dine-in' && (
                        <div>
                          <label className="block text-xs font-bold text-zinc-400 mb-1">Select Table</label>
                          <select 
                            value={newTableNumber}
                            onChange={e => setNewTableNumber(e.target.value)}
                            className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-1.5 text-sm outline-hidden focus:border-orange-500 dark:bg-zinc-900"
                          >
                            {tables.map(t => (
                              <option key={t.id} value={t.number}>{t.number} ({t.status})</option>
                            ))}
                          </select>
                        </div>
                      )}

                      {/* Cart items */}
                      <div>
                        <label className="block text-xs font-bold text-zinc-400 mb-1.5">Selected Items</label>
                        {cart.length === 0 ? (
                          <p className="text-xs text-zinc-400 italic">No items selected. Click left items to add.</p>
                        ) : (
                          <div className="space-y-2 max-h-[160px] overflow-y-auto">
                            {cart.map(item => (
                              <div key={item.menuItem.id} className="flex justify-between items-center border border-zinc-50 dark:border-zinc-900 p-2 rounded-lg text-xs bg-zinc-50/50 dark:bg-zinc-900/30">
                                <div>
                                  <span className="font-bold text-zinc-800 dark:text-zinc-200">{item.menuItem.name}</span>
                                  <p className="text-[10px] text-zinc-400 mt-0.5">${item.menuItem.price.toFixed(2)} each</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <button 
                                    type="button"
                                    onClick={() => adjustCartQty(item.menuItem.id, -1)}
                                    className="bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 h-6 w-6 rounded flex items-center justify-center font-bold"
                                  >
                                    -
                                  </button>
                                  <span className="font-bold w-4 text-center">{item.quantity}</span>
                                  <button 
                                    type="button"
                                    onClick={() => adjustCartQty(item.menuItem.id, 1)}
                                    className="bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 h-6 w-6 rounded flex items-center justify-center font-bold"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Notes */}
                      <div>
                        <label className="block text-xs font-bold text-zinc-400 mb-1">Kitchen Notes / Comments</label>
                        <textarea 
                          value={newNotes}
                          onChange={e => setNewNotes(e.target.value)}
                          placeholder="e.g. No salt on fries, medium-rare beef..."
                          rows={2}
                          className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-3.5 py-1.5 text-xs outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                        />
                      </div>
                    </div>

                    {/* Submit Section */}
                    <div className="border-t border-zinc-100 pt-4 dark:border-zinc-800 mt-4 space-y-3">
                      <div className="flex justify-between items-center text-sm font-bold">
                        <span>Total Price:</span>
                        <span className="text-lg text-orange-500">${cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0).toFixed(2)}</span>
                      </div>
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-lg bg-orange-500 text-white font-bold hover:bg-orange-600 transition-colors shadow-xs text-sm"
                      >
                        Place Order & Add to Queue
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
