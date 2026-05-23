'use client';

import React, { useState, useEffect } from 'react';
import { 
  Receipt, 
  CreditCard, 
  DollarSign, 
  Smartphone,
  ChevronRight, 
  X, 
  Check, 
  ArrowRight,
  TrendingUp,
  Percent,
  Sparkles,
  Utensils,
  Printer,
  QrCode,
  Tag,
  Users,
  Copy,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { RestaurantTable, Order } from '@/data/mockData';

interface BillingTabProps {
  tables: RestaurantTable[];
  setTables: React.Dispatch<React.SetStateAction<RestaurantTable[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
}

export default function BillingTab({ tables, setTables, orders, setOrders }: BillingTabProps) {
  const [selectedTable, setSelectedTable] = useState<RestaurantTable | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaidSuccess, setIsPaidSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'Card' | 'Digital'>('Card');

  // Checkout Interactive Features States
  const [splitCount, setSplitCount] = useState<number>(1);
  const [promoCode, setPromoCode] = useState<string>('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [isPrinting, setIsPrinting] = useState(false);
  const [printSuccessMessage, setPrintSuccessMessage] = useState<string | null>(null);
  const [paidGuests, setPaidGuests] = useState<boolean[]>([]);

  // Find active order for a table
  const getActiveOrderForTable = (tableNum: string): Order | undefined => {
    return orders.find(o => o.tableNumber === tableNum && o.status !== 'delivered');
  };

  // Sync split guest checkboxes on count change
  useEffect(() => {
    setPaidGuests(new Array(splitCount).fill(false));
  }, [splitCount]);

  const handleCheckoutClick = (table: RestaurantTable) => {
    setSelectedTable(table);
    setIsPaidSuccess(false);
    setIsProcessing(false);
    setSplitCount(1);
    setPromoCode('');
    setAppliedPromo(null);
    setDiscountPercent(0);
    setPaymentMethod('Card');
    setPrintSuccessMessage(null);
  };

  // Apply Coupon Logic
  const handleApplyPromo = (code: string) => {
    const formattedCode = code.toUpperCase().trim();
    if (formattedCode === 'VIP20') {
      setDiscountPercent(20);
      setAppliedPromo('VIP20 (20% Off)');
    } else if (formattedCode === 'WELCOME15') {
      setDiscountPercent(15);
      setAppliedPromo('WELCOME15 (15% Off)');
    } else if (formattedCode === 'HAPPYHOUR') {
      setDiscountPercent(10);
      setAppliedPromo('HAPPYHOUR (10% Off)');
    } else if (formattedCode === 'FREEMEAL') {
      setDiscountPercent(100);
      setAppliedPromo('FREEMEAL (100% Off)');
    } else {
      alert('Invalid Promo Code! Try VIP20, WELCOME15, or HAPPYHOUR.');
      return;
    }
    setPromoCode('');
  };

  // Print Receipt simulator
  const handlePrintReceipt = (orderId: string) => {
    setIsPrinting(true);
    setTimeout(() => {
      setIsPrinting(false);
      setPrintSuccessMessage(`Receipt for ${orderId} successfully sent to cashier terminal thermal printer (EPSON-T88VI).`);
      setTimeout(() => setPrintSuccessMessage(null), 4000);
    }, 1500);
  };

  const processPayment = () => {
    if (!selectedTable) return;
    setIsProcessing(true);

    // Simulate secure network transaction
    setTimeout(() => {
      setIsProcessing(false);
      setIsPaidSuccess(true);

      setTimeout(() => {
        // Complete checkout state logic:
        // 1. Mark table as "dirty" (Needs cleaning)
        // 2. Clear currentGuest and activeBill
        setTables(prev => prev.map(t => 
          t.id === selectedTable.id 
            ? { ...t, status: 'dirty', currentGuest: undefined, activeBill: undefined } 
            : t
        ));

        // 3. Mark the active order as "delivered" (completed) so it adds to revenue!
        const activeOrder = getActiveOrderForTable(selectedTable.number);
        if (activeOrder) {
          setOrders(prev => prev.map(o => 
            o.id === activeOrder.id ? { ...o, status: 'delivered' } : o
          ));
        }

        setSelectedTable(null);
        setIsPaidSuccess(false);
      }, 2000);

    }, 2000);
  };

  const handleCleanTable = (tableId: string) => {
    setTables(prev => prev.map(t => 
      t.id === tableId ? { ...t, status: 'available' } : t
    ));
  };

  // Math Calculations (Aligned with relational schema central tax parameters)
  const subtotal = selectedTable?.activeBill || 0;
  const discountAmount = subtotal * (discountPercent / 100);
  const discountedSubtotal = subtotal - discountAmount;
  const cgstAmount = discountedSubtotal * 0.04; // 4.00% CGST
  const sgstAmount = discountedSubtotal * 0.04; // 4.00% SGST
  const serviceCharge = discountedSubtotal * 0.10; // 10.00% service_charge_pct
  const grandTotal = discountedSubtotal + cgstAmount + sgstAmount + serviceCharge;
  const perGuestTotal = grandTotal / splitCount;

  return (
    <div className="space-y-6 h-full flex flex-col relative">
      
      {/* Toast Alert popup for printing success */}
      <AnimatePresence>
        {printSuccessMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 right-6 z-50 max-w-sm rounded-xl border border-emerald-500/20 bg-zinc-950 p-4 shadow-xl shadow-emerald-500/5 text-xs text-[#f3f4f6] backdrop-blur-md flex items-start space-x-3"
          >
            <div className="h-8 w-8 shrink-0 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <Printer className="h-4.5 w-4.5" />
            </div>
            <div>
              <h5 className="font-bold text-emerald-400">Terminal Print Queue Dispatch</h5>
              <p className="text-[11px] text-zinc-400 mt-1 leading-normal">{printSuccessMessage}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tab Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Billing & POS Checkout</h1>
          <p className="text-sm text-zinc-500">Collect payments, print invoices, apply split-bills, and reset table floor plans</p>
        </div>
        
        {/* Preset Promo Codes Pill */}
        <div className="flex items-center gap-2 bg-orange-500/5 border border-orange-500/10 rounded-lg px-3 py-1.5 text-xs">
          <Tag className="h-4 w-4 text-orange-500" />
          <span className="font-semibold text-orange-400">Promo Offers Active:</span>
          <span className="font-mono bg-orange-500/10 text-orange-500 px-1.5 py-0.5 rounded font-bold">VIP20</span>
          <span className="font-mono bg-orange-500/10 text-orange-500 px-1.5 py-0.5 rounded font-bold">WELCOME15</span>
        </div>
      </div>

      {/* Main Grid: Shows Occupied/Dirty tables needing attention */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 flex-grow">
        {/* Left cols: Active Checkout List */}
        <div className="xl:col-span-2 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Checkout Queue & Table Operations</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tables.filter(t => t.status === 'occupied' || t.status === 'dirty').map(table => {
              const activeOrder = getActiveOrderForTable(table.number);
              return (
                <div 
                  key={table.id}
                  className={`rounded-xl border p-5 bg-white dark:bg-zinc-900 shadow-2xs flex flex-col justify-between hover:scale-101 hover:shadow-md transition-all duration-200
                    ${table.status === 'occupied' ? 'border-zinc-200 dark:border-zinc-800' : 'border-amber-200 dark:border-amber-900/50 bg-amber-50/5'}`}
                >
                  <div>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-base">{table.number}</span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider border
                        ${table.status === 'occupied' 
                          ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/30' 
                          : 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30'}`}>
                        {table.status === 'occupied' ? 'Occupied - Seated' : 'Dirty - Needs Cleaning'}
                      </span>
                    </div>

                    <div className="mt-4 space-y-2">
                      <div className="flex items-center text-xs text-zinc-500">
                        <Users className="h-4 w-4 mr-2 text-zinc-400" />
                        <span>Diners: {table.currentGuest || 'Anonymous Walk-in'}</span>
                      </div>
                      
                      {activeOrder ? (
                        <div className="rounded-lg bg-zinc-50 dark:bg-zinc-950/40 p-2.5 border border-zinc-100 dark:border-zinc-850">
                          <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider mb-1">Active Ticket Items</p>
                          <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-350 truncate">
                            {activeOrder.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                          </p>
                        </div>
                      ) : (
                        <p className="text-xs text-zinc-450 italic">No active dining order (Custom checkout balance)</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-850 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">Subtotal bill</span>
                      <p className="text-lg font-bold text-zinc-850 dark:text-zinc-100">
                        ${table.activeBill ? table.activeBill.toFixed(2) : '0.00'}
                      </p>
                    </div>

                    {table.status === 'occupied' ? (
                      <button 
                        onClick={() => handleCheckoutClick(table)}
                        className="flex items-center space-x-1.5 rounded-lg bg-orange-500 px-4 py-2 text-xs font-bold text-white hover:bg-orange-600 transition-colors shadow-sm"
                      >
                        <Receipt className="h-4 w-4" />
                        <span>Open Checkout POS</span>
                      </button>
                    ) : (
                      <button 
                        onClick={() => handleCleanTable(table.id)}
                        className="flex items-center space-x-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-600 transition-colors shadow-sm"
                      >
                        <Check className="h-4 w-4" />
                        <span>Reset Table (Clean)</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}

            {tables.filter(t => t.status === 'occupied' || t.status === 'dirty').length === 0 && (
              <div className="col-span-2 rounded-xl border border-zinc-200 border-dashed dark:border-zinc-800 p-12 text-center bg-white dark:bg-[#0c0c0e]/50">
                <div className="h-12 w-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 mx-auto">
                  <Utensils className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-bold text-sm text-zinc-800 dark:text-zinc-200">No Active Billing Queue</h3>
                <p className="text-xs text-zinc-400 mt-1.5 max-w-sm mx-auto">
                  Excellent! All tables are either clean and available, or reserved for upcoming dining lists.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right col: Billing Analytics & Quick Tools */}
        <div className="space-y-6">
          
          {/* Quick Stats */}
          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-2xs space-y-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-400">POS Checkout Dashboard</h2>
            
            <div className="space-y-4">
              <div className="rounded-lg bg-zinc-50 dark:bg-zinc-950 p-4 border border-zinc-150 dark:border-zinc-850 flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">Average Ticket</span>
                  <h4 className="text-xl font-extrabold mt-0.5">$65.80</h4>
                </div>
                <div className="h-8 w-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                  <TrendingUp className="h-4.5 w-4.5" />
                </div>
              </div>

              <div className="space-y-3">
                <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider block">Payment Methods Split</span>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>Credit Card</span>
                    <span className="font-bold">62%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-850 overflow-hidden">
                    <div className="h-full bg-orange-500 rounded-full" style={{ width: '62%' }} />
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>Mobile Pay / QR</span>
                    <span className="font-bold">28%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-850 overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: '28%' }} />
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>Cash</span>
                    <span className="font-bold">10%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-850 overflow-hidden">
                    <div className="h-full bg-zinc-400 rounded-full" style={{ width: '10%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Coupons Reference Card */}
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-850 dark:bg-zinc-900/60 text-xs space-y-3">
            <h4 className="font-bold text-zinc-700 dark:text-zinc-300 flex items-center">
              <Info className="h-4 w-4 mr-2 text-orange-500" />
              Cashier Promo Reference
            </h4>
            <div className="divide-y divide-zinc-100 dark:divide-zinc-850">
              <div className="py-2 flex justify-between items-center">
                <span className="font-mono bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-[10px] font-bold text-orange-500">VIP20</span>
                <span className="text-zinc-400 text-[11px]">20% Off for VIP Tier Loyalists</span>
              </div>
              <div className="py-2 flex justify-between items-center">
                <span className="font-mono bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-[10px] font-bold text-orange-500">WELCOME15</span>
                <span className="text-zinc-400 text-[11px]">15% Off for New Sign-up Diners</span>
              </div>
              <div className="py-2 flex justify-between items-center">
                <span className="font-mono bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-[10px] font-bold text-orange-500">HAPPYHOUR</span>
                <span className="text-zinc-400 text-[11px]">10% off on all Drinks and Appetizers</span>
              </div>
              <div className="py-2 flex justify-between items-center">
                <span className="font-mono bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-[10px] font-bold text-red-500">FREEMEAL</span>
                <span className="text-zinc-400 text-[11px]">100% off Comp-Bill Manager Override</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bill Checkout Modal (SaaS POS Terminal screen) */}
      <AnimatePresence>
        {selectedTable && (
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
            
            {/* Modal Box */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="bg-white dark:bg-zinc-950 rounded-2xl max-w-4xl w-full h-[90vh] shadow-2xl flex flex-col overflow-hidden border border-zinc-200 dark:border-zinc-850 relative"
            >
              {/* Header */}
              <div className="h-16 flex justify-between items-center px-6 border-b border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/30 shrink-0">
                <div className="flex items-center space-x-2">
                  <div className="h-8 w-8 rounded-lg bg-orange-500 text-white flex items-center justify-center">
                    <Receipt className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h2 className="text-sm sm:text-base font-extrabold">POS Billing Panel - {selectedTable.number}</h2>
                    <p className="text-[10px] text-zinc-400 mt-0.5">Cashier: Samantha Collins • {new Date().toLocaleDateString()}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedTable(null)}
                  disabled={isProcessing}
                  className="rounded-lg p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-850 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Payment Processing Spinner Screen */}
              <AnimatePresence>
                {isProcessing && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-55 bg-white/95 dark:bg-zinc-950/95 flex flex-col items-center justify-center space-y-4"
                  >
                    <div className="h-12 w-12 rounded-full border-4 border-orange-500 border-t-transparent animate-spin" />
                    <div>
                      <h4 className="font-bold text-sm text-center">Processing SECURE POS payment...</h4>
                      <p className="text-[11px] text-zinc-400 mt-1 text-center font-mono">Deductions routed via terminal gateway (Stripe POS Engine v4)</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Print Receipt Loading Spinner overlay */}
              <AnimatePresence>
                {isPrinting && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-50 bg-white/80 dark:bg-zinc-950/80 flex flex-col items-center justify-center space-y-4"
                  >
                    <div className="h-10 w-10 border-4 border-orange-500 border-dashed rounded-full animate-spin" />
                    <p className="text-xs font-bold font-mono">Sending print directives to kitchen thermal spooler...</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Payment Completed Success Screen */}
              <AnimatePresence>
                {isPaidSuccess && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-55 bg-white dark:bg-zinc-950 flex flex-col items-center justify-center space-y-5 text-center p-6"
                  >
                    <div className="h-16 w-16 rounded-full bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-lg shadow-emerald-500/10">
                      <Check className="h-10 w-10" />
                    </div>
                    <div className="space-y-1 max-w-sm">
                      <h3 className="text-xl font-bold text-zinc-800 dark:text-zinc-100">POS Payment Approved</h3>
                      <p className="text-xs text-zinc-400 font-semibold font-mono">Txn ID: TXN-{Math.floor(1000000 + Math.random() * 9000000)}</p>
                      <p className="text-xs text-zinc-400 mt-2">
                        Authorization complete. Invoice emailed and printed successfully. Table is marked as <span className="font-bold text-amber-500">"dirty"</span> for wait staff reset.
                      </p>
                    </div>
                    
                    <div className="rounded-lg border border-zinc-100 bg-zinc-50 p-3 text-xs text-zinc-500 dark:border-zinc-850 dark:bg-zinc-900 font-bold flex items-center">
                      <Sparkles className="mr-2 h-4 w-4 text-amber-500" />
                      <span>Table reset task dispatched to David Miller (Server)</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Body Content Split */}
              <div className="flex-1 grid grid-cols-1 lg:grid-cols-5 overflow-hidden">
                
                {/* 1. Left: Bill Parameters, Split Billing & Payment Options (3 cols) */}
                <div className="lg:col-span-3 p-6 overflow-y-auto space-y-6 flex flex-col justify-between">
                  <div className="space-y-6">
                    
                    {/* A. Split Bill UI */}
                    <div className="space-y-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-850 rounded-xl p-4">
                      <div className="flex justify-between items-center">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center">
                          <Users className="h-4 w-4 mr-1.5 text-orange-500 animate-pulse" />
                          Split Billing (Equal Share)
                        </h4>
                        {splitCount > 1 && (
                          <span className="bg-orange-500/10 text-orange-500 text-[10px] font-bold px-2 py-0.5 rounded">
                            {splitCount}-Way Division
                          </span>
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between gap-4">
                        <p className="text-[11px] text-zinc-450 leading-normal max-w-[200px]">
                          Divide grand total equally between diners. Displays individual shares.
                        </p>
                        
                        <div className="flex items-center space-x-3 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-1 shrink-0">
                          <button 
                            type="button" 
                            onClick={() => setSplitCount(prev => Math.max(1, prev - 1))}
                            className="w-8 h-8 rounded-md bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-900 dark:hover:bg-zinc-850 flex items-center justify-center font-bold text-sm text-zinc-650"
                          >
                            -
                          </button>
                          <span className="text-sm font-extrabold w-6 text-center">{splitCount}</span>
                          <button 
                            type="button" 
                            onClick={() => setSplitCount(prev => Math.min(8, prev + 1))}
                            className="w-8 h-8 rounded-md bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-900 dark:hover:bg-zinc-850 flex items-center justify-center font-bold text-sm text-zinc-650"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Share checklist visual tool if Split count > 1 */}
                      {splitCount > 1 && (
                        <div className="pt-3 border-t border-zinc-150 dark:border-zinc-800/80 space-y-2">
                          <div className="flex justify-between items-center text-xs font-semibold">
                            <span>Cost per share:</span>
                            <span className="font-bold text-orange-500">${perGuestTotal.toFixed(2)}</span>
                          </div>
                          
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                            {paidGuests.map((isPaid, idx) => (
                              <button 
                                key={idx}
                                type="button"
                                onClick={() => {
                                  setPaidGuests(prev => {
                                    const next = [...prev];
                                    next[idx] = !next[idx];
                                    return next;
                                  });
                                }}
                                className={`py-1.5 px-2 rounded-lg border text-[10px] font-bold flex items-center justify-between transition-all select-none
                                  ${paidGuests[idx] 
                                    ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30' 
                                    : 'bg-white border-zinc-200 text-zinc-450 dark:bg-zinc-950 dark:border-zinc-800'}`}
                              >
                                <span>Guest {idx + 1}</span>
                                {paidGuests[idx] ? (
                                  <Check className="h-3 w-3 text-emerald-500" />
                                ) : (
                                  <div className="h-1.5 w-1.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                                )}
                              </button>
                            ))}
                          </div>
                          
                          <div className="flex items-center text-[10px] text-zinc-450 mt-1">
                            <Info className="h-3 w-3 mr-1 shrink-0" />
                            <span>Select guest blocks above to mark individual checkouts.</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* B. Discount & Coupon Codes UI */}
                    <div className="space-y-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-850 rounded-xl p-4">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center">
                        <Tag className="h-4 w-4 mr-1.5 text-orange-500" />
                        Discounts & Promo Codes
                      </h4>

                      <div className="flex gap-2">
                        <div className="relative flex-grow">
                          <input 
                            type="text" 
                            placeholder="Enter Code (e.g. VIP20)"
                            value={promoCode}
                            onChange={e => setPromoCode(e.target.value)}
                            className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs outline-none focus:border-orange-500 uppercase font-mono font-bold"
                          />
                        </div>
                        <button 
                          type="button"
                          onClick={() => handleApplyPromo(promoCode)}
                          className="bg-zinc-900 hover:bg-zinc-850 text-white dark:bg-zinc-850 dark:hover:bg-zinc-800 font-bold px-4 rounded-lg text-xs transition-colors shrink-0"
                        >
                          Apply
                        </button>
                      </div>

                      {/* Display Applied Promo badge */}
                      {appliedPromo && (
                        <div className="flex items-center justify-between bg-orange-500/5 border border-orange-500/20 rounded-lg p-2.5 text-xs text-orange-500">
                          <div className="flex items-center font-semibold">
                            <Percent className="h-4 w-4 mr-1.5 shrink-0 animate-spin" />
                            <span>Coupon active: <strong className="font-mono">{appliedPromo}</strong></span>
                          </div>
                          <button 
                            type="button" 
                            onClick={() => {
                              setDiscountPercent(0);
                              setAppliedPromo(null);
                            }}
                            className="text-[10px] font-extrabold hover:underline uppercase shrink-0"
                          >
                            Remove
                          </button>
                        </div>
                      )}
                    </div>

                    {/* C. Payment Mode Selector */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Payment Method</h4>
                      
                      <div className="grid grid-cols-3 gap-3">
                        <button 
                          type="button" 
                          onClick={() => setPaymentMethod('Card')}
                          className={`py-3.5 rounded-xl border flex flex-col items-center justify-center space-y-1.5 transition-all duration-200 hover:scale-102
                            ${paymentMethod === 'Card' 
                              ? 'border-orange-500 bg-orange-50/5 text-orange-500 shadow-sm' 
                              : 'border-zinc-200 dark:border-zinc-850 text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-900'}`}
                        >
                          <CreditCard className="h-5 w-5" />
                          <span className="text-xs font-bold">Credit/Debit Card</span>
                        </button>

                        <button 
                          type="button" 
                          onClick={() => setPaymentMethod('Cash')}
                          className={`py-3.5 rounded-xl border flex flex-col items-center justify-center space-y-1.5 transition-all duration-200 hover:scale-102
                            ${paymentMethod === 'Cash' 
                              ? 'border-orange-500 bg-orange-50/5 text-orange-500 shadow-sm' 
                              : 'border-zinc-200 dark:border-zinc-850 text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-900'}`}
                        >
                          <DollarSign className="h-5 w-5" />
                          <span className="text-xs font-bold">Cash Drawer</span>
                        </button>

                        <button 
                          type="button" 
                          onClick={() => setPaymentMethod('Digital')}
                          className={`py-3.5 rounded-xl border flex flex-col items-center justify-center space-y-1.5 transition-all duration-200 hover:scale-102
                            ${paymentMethod === 'Digital' 
                              ? 'border-orange-500 bg-orange-50/5 text-orange-500 shadow-sm' 
                              : 'border-zinc-200 dark:border-zinc-850 text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-900'}`}
                        >
                          <QrCode className="h-5 w-5" />
                          <span className="text-xs font-bold">QR / Mobile Pay</span>
                        </button>
                      </div>
                    </div>

                  </div>

                  {/* POS Bottom Action Buttons */}
                  <div className="border-t border-zinc-100 pt-5 dark:border-zinc-900/50 flex space-x-3 shrink-0">
                    <button 
                      type="button" 
                      onClick={() => setSelectedTable(null)}
                      disabled={isProcessing}
                      className="w-1/3 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 font-bold text-xs hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-550 transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      type="button" 
                      onClick={processPayment}
                      disabled={isProcessing}
                      className="w-2/3 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs shadow-md shadow-orange-500/10 flex items-center justify-center space-x-1.5 transition-transform active:scale-98"
                    >
                      {splitCount > 1 ? (
                        <span>Authorize Split checkout (${perGuestTotal.toFixed(2)} ea)</span>
                      ) : (
                        <span>Collect Full Bill (${grandTotal.toFixed(2)})</span>
                      )}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* 2. Right: Invoice Preview & Styled Receipt (2 cols) */}
                <div className="lg:col-span-2 border-l border-zinc-150 dark:border-zinc-900 p-6 bg-zinc-50/30 dark:bg-zinc-950/20 flex flex-col justify-between overflow-hidden">
                  
                  {/* Styled Thermal Invoice preview */}
                  <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                    
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Invoice Ledger Mockup</span>
                      <button 
                        type="button"
                        onClick={() => handlePrintReceipt(getActiveOrderForTable(selectedTable.number)?.id || 'WALK-IN')}
                        className="text-[10px] font-bold text-orange-500 hover:underline flex items-center gap-1 bg-orange-500/5 border border-orange-500/10 px-2 py-1 rounded"
                      >
                        <Printer className="h-3.5 w-3.5" />
                        Print Terminal Receipt
                      </button>
                    </div>

                    {/* Receipt Physical Container */}
                    <div className="bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 rounded-xl shadow-lg border border-zinc-200 dark:border-zinc-800 p-5 font-mono text-xs relative overflow-hidden flex flex-col justify-between">
                      
                      {/* Top Paper Jagged simulation overlay */}
                      <div className="absolute top-0 inset-x-0 h-1 bg-[linear-gradient(45deg,transparent_33.333%,#f3f4f6_33.333%,#f3f4f6_66.666%,transparent_66.666%)] bg-[size:10px_10px] border-b border-zinc-200 dark:border-zinc-800 hidden dark:block pointer-events-none" />

                      <div className="space-y-4">
                        {/* Header Details */}
                        <div className="text-center pb-3 border-b border-dashed border-zinc-250 dark:border-zinc-800">
                          <h4 className="font-extrabold text-sm tracking-wider uppercase bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">MAXRESTRO BISTRO</h4>
                          <p className="text-[9px] text-zinc-400 mt-1 uppercase font-semibold">104 Pine Avenue, Downtown</p>
                          <p className="text-[9px] text-zinc-400">Tel: +1 (555) 890-4822</p>
                          
                          <div className="mt-3 flex justify-between text-[9px] text-zinc-400 uppercase">
                            <span>Table: {selectedTable.number}</span>
                            <span>Ref: {getActiveOrderForTable(selectedTable.number)?.id || 'W-1049'}</span>
                          </div>
                        </div>

                        {/* Order Items */}
                        <div className="space-y-2 py-1">
                          <div className="flex justify-between font-bold text-[10px] text-zinc-400 uppercase pb-1 border-b border-zinc-100 dark:border-zinc-850">
                            <span>Item Description</span>
                            <span>Total</span>
                          </div>
                          
                          <div className="space-y-1.5 text-[11px]">
                            {getActiveOrderForTable(selectedTable.number)?.items.map((item, idx) => (
                              <div key={idx} className="flex justify-between">
                                <span>{item.quantity}x {item.name}</span>
                                <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                              </div>
                            ))}

                            {/* Fallback if no order items */}
                            {!getActiveOrderForTable(selectedTable.number) && (
                              <div className="flex justify-between">
                                <span>1x Dine-in Custom Seat Reservation</span>
                                <span className="font-bold">${subtotal.toFixed(2)}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Calculations math list */}
                        <div className="border-t border-dashed border-zinc-200 dark:border-zinc-800 pt-3 space-y-1.5 text-[10px] text-zinc-550">
                          <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                          </div>
                          
                          {discountPercent > 0 && (
                            <div className="flex justify-between text-red-500 font-semibold">
                              <span>Promo code discount ({discountPercent}%)</span>
                              <span>-${discountAmount.toFixed(2)}</span>
                            </div>
                          )}

                          <div className="flex justify-between">
                            <span className="flex items-center">CGST <span className="ml-1 text-[8px] font-bold bg-zinc-100 dark:bg-zinc-800 px-1 rounded">4%</span></span>
                            <span>${cgstAmount.toFixed(2)}</span>
                          </div>
                          
                          <div className="flex justify-between">
                            <span className="flex items-center">SGST <span className="ml-1 text-[8px] font-bold bg-zinc-100 dark:bg-zinc-800 px-1 rounded">4%</span></span>
                            <span>${sgstAmount.toFixed(2)}</span>
                          </div>
                          
                          <div className="flex justify-between">
                            <span className="flex items-center">Service Charge <span className="ml-1 text-[8px] font-bold bg-zinc-100 dark:bg-zinc-800 px-1 rounded">10%</span></span>
                            <span>${serviceCharge.toFixed(2)}</span>
                          </div>
                        </div>

                        {/* Grand Total */}
                        <div className="border-t-2 border-dashed border-zinc-250 dark:border-zinc-800 pt-3 flex justify-between items-center text-sm font-extrabold">
                          <span className="uppercase tracking-wider">GRAND TOTAL</span>
                          <span className="text-orange-500">${grandTotal.toFixed(2)}</span>
                        </div>

                        {/* Share breakdown if splitcount > 1 */}
                        {splitCount > 1 && (
                          <div className="bg-zinc-50 dark:bg-zinc-950 p-2.5 rounded-lg border border-zinc-100 dark:border-zinc-850 border-dashed text-[10px] space-y-1">
                            <div className="flex justify-between text-zinc-400 font-bold uppercase">
                              <span>Split Division</span>
                              <span>Share Total</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span>{splitCount}x Equal Shares</span>
                              <span className="font-bold text-orange-500">${perGuestTotal.toFixed(2)} ea</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Barcode & Footer note */}
                      <div className="mt-6 pt-3 border-t border-zinc-100 dark:border-zinc-850 text-center space-y-2">
                        <p className="text-[9px] text-zinc-400 italic">Thank you for dining with us! Come back soon.</p>
                        
                        {/* Mock Barcode */}
                        <div className="flex flex-col items-center justify-center space-y-1">
                          <div className="flex h-7 items-stretch justify-center w-full max-w-[150px] opacity-75">
                            {[1,2,1,4,2,3,1,2,4,1,3,2,1,2,3,1,4,2].map((w, idx) => (
                              <div 
                                key={idx} 
                                className={`bg-zinc-800 dark:bg-zinc-300 ${idx % 2 === 0 ? 'bg-transparent!' : ''}`} 
                                style={{ width: `${w}px` }} 
                              />
                            ))}
                          </div>
                          <span className="text-[8px] font-mono tracking-widest text-zinc-400">001042-492026</span>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* QR Scan Panel if Digital payment selected */}
                  <AnimatePresence>
                    {paymentMethod === 'Digital' && (
                      <motion.div 
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 mt-4 text-[#f3f4f6] text-center space-y-3 shadow-lg relative overflow-hidden"
                      >
                        {/* Scanner sweep line animation */}
                        <div className="absolute inset-x-0 h-0.5 bg-orange-500 top-0 shadow-md shadow-orange-500/50 animate-bounce" />
                        
                        <div className="flex items-center justify-between text-[10px] font-bold text-zinc-400 uppercase">
                          <span>Diner Mobile Scan Checkout</span>
                          <span className="flex items-center text-orange-500">
                            <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse mr-1" />
                            Live Terminal Sync
                          </span>
                        </div>

                        {/* Styled SVG QR Code */}
                        <div className="h-32 w-32 bg-white rounded-lg p-2.5 mx-auto border-2 border-orange-500/20 shadow-md flex items-center justify-center relative">
                          <svg className="h-full w-full text-zinc-950" viewBox="0 0 100 100">
                            {/* QR corners */}
                            <path d="M 0 0 L 25 0 L 25 10 L 10 10 L 10 25 L 0 25 Z" fill="currentColor" />
                            <path d="M 75 0 L 100 0 L 100 25 L 90 25 L 90 10 L 75 10 Z" fill="currentColor" />
                            <path d="M 0 75 L 0 100 L 25 100 L 25 90 L 10 90 L 10 75 Z" fill="currentColor" />
                            <path d="M 75 90 L 90 90 L 90 75 L 100 75 L 100 100 L 75 100 Z" fill="currentColor" />
                            {/* QR boxes */}
                            <rect x="5" y="5" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="4" />
                            <rect x="75" y="5" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="4" />
                            <rect x="5" y="75" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="4" />
                            {/* Inner specs mock patterns */}
                            <path d="M 35 15 L 45 15 M 55 10 L 65 10 M 35 25 L 55 25 M 70 25 L 70 45" stroke="currentColor" strokeWidth="3" />
                            <path d="M 15 35 L 15 55 M 25 45 L 45 45 M 55 35 L 55 55 M 35 65 L 65 65" stroke="currentColor" strokeWidth="3" />
                            <path d="M 75 35 L 85 35 M 75 45 L 85 45 M 75 55 L 95 55" stroke="currentColor" strokeWidth="3" />
                            <path d="M 70 70 L 70 95 M 80 80 L 95 80" stroke="currentColor" strokeWidth="3" />
                            {/* Center glowing logo */}
                            <circle cx="50" cy="50" r="10" fill="#f97316" />
                          </svg>
                        </div>

                        <div className="space-y-1">
                          <p className="text-[11px] font-bold text-zinc-200">Scan to pay with Apple Pay / Venmo</p>
                          <p className="text-[9px] text-zinc-400">Total charge: <strong className="text-orange-400 font-mono">${grandTotal.toFixed(2)}</strong></p>
                        </div>

                        {/* Interactive scan simulator click button */}
                        <button 
                          type="button"
                          onClick={processPayment}
                          className="w-full py-1.5 rounded bg-zinc-900 hover:bg-zinc-850 hover:text-white border border-zinc-800 text-[10px] font-bold uppercase transition-colors"
                        >
                          Simulate Scanner scan success
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
    </div>
  );
}
