'use client';

import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  ShoppingBag, 
  Users, 
  Clock, 
  AlertTriangle,
  ArrowUpRight,
  ChevronRight,
  Coffee,
  DollarSign,
  PlusCircle,
  Receipt,
  BellRing,
  Sparkles,
  Zap,
  CheckCircle2,
  Calendar,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Order, MenuItem, RestaurantTable, InventoryItem, StaffMember, AttendanceRecord } from '@/data/mockData';

// Custom high-fidelity Animated Counter component using requestAnimationFrame
function AnimatedCounter({ value, prefix = "", suffix = "", duration = 1000 }: { value: number; prefix?: string; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) {
      setCount(end);
      return;
    }
    
    const startTime = performance.now();
    let animationFrameId: number;
    
    const updateCount = (currentTime: number) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      // easeOutQuad curve: progress * (2 - progress)
      const easedProgress = progress * (2 - progress);
      
      setCount(easedProgress * end);
      
      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateCount);
      } else {
        setCount(end);
      }
    };
    
    animationFrameId = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(animationFrameId);
  }, [value, duration]);
  
  const formatted = typeof value === 'number' && !Number.isInteger(value) 
    ? count.toFixed(2) 
    : Math.floor(count).toLocaleString();
    
  return <span>{prefix}{formatted}{suffix}</span>;
}

interface DashboardNotification {
  id: number;
  text: string;
  read: boolean;
  type: string;
}

interface OverviewTabProps {
  orders: Order[];
  menuItems: MenuItem[];
  tables: RestaurantTable[];
  inventory: InventoryItem[];
  staff: StaffMember[];
  attendance: AttendanceRecord[];
  setActiveTab: (tab: string) => void;
  triggerNotification?: (text: string, type: 'warning' | 'info' | 'success') => void;
  notifications: DashboardNotification[];
}

export default function OverviewTab({ 
  orders, 
  menuItems, 
  tables, 
  inventory, 
  staff,
  attendance,
  setActiveTab,
  triggerNotification,
  notifications
}: OverviewTabProps) {
  
  const [activeChartFilter, setActiveChartFilter] = useState<'hourly' | 'weekly'>('hourly');

  // Calculate live dynamic metrics from shared context
  const todayRevenue = orders
    .filter(o => o.status === 'delivered')
    .reduce((sum, o) => sum + o.totalPrice, 0) + 1480.00; // Curated starting baseline

  const totalOrdersCount = orders.length + 118; // Standard daily order count baseline
  const activeOrdersCount = orders.filter(o => o.status !== 'delivered').length;
  
  const occupiedTablesCount = tables.filter(t => t.status === 'occupied').length;
  const occupancyRate = Math.round((occupiedTablesCount / tables.length) * 100);
  
  const lowStockCount = inventory.filter(i => i.status === 'low-stock' || i.status === 'out-of-stock').length;

  const staffPresentCount = attendance.filter(a => a.status === 'Present' || a.status === 'Late').length;

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
  } as const;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06
      }
    }
  } as const;

  // Dispatch a random realistic restaurant operation event notification
  const handleSimulateEvent = () => {
    const mockEvents = [
      { text: "New takeaway order placed by Diana Prince ($42.50)", type: "success" as const },
      { text: "Alert: Ingredient 'A5 Wagyu Beef' level is below 15kg", type: "warning" as const },
      { text: "VIP Customer Eleanor Vance clocked in at Table 8", type: "info" as const },
      { text: "Table 12 billing checkout request printed", type: "info" as const },
      { text: "Supplier Restock: Belgian Dark Chocolate delivered successfully", type: "success" as const },
      { text: "Chef Jean-Luc requested shift clock log review", type: "warning" as const },
      { text: "Online reservation: Arthur Pendragon (Party of 6) at 8:00 PM", type: "success" as const }
    ];
    
    const randomEvent = mockEvents[Math.floor(Math.random() * mockEvents.length)];
    if (triggerNotification) {
      triggerNotification(randomEvent.text, randomEvent.type);
    }
  };

  // Sparkline coordinates for cards
  const sparklineRevenue = "10,85 40,70 70,80 100,50 130,65 160,35 190,45 220,20 250,30 280,10 310,15";
  const sparklineOrders = "10,75 40,55 70,70 100,40 130,65 160,45 190,50 220,25 250,35 280,15 310,20";

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-6"
    >
      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-zinc-900 to-zinc-650 dark:from-white dark:to-zinc-400 bg-clip-text text-transparent">
            Welcome Back, Samantha
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-semibold mt-0.5">
            Here is the live operations status of your restaurant for today.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Live System Sync</span>
        </div>
      </div>

      {/* Main KPI Stats grid (5 Columns) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        
        {/* Card 1: Revenue */}
        <motion.div 
          variants={cardVariants}
          className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs transition-all hover:shadow-md dark:border-zinc-900 dark:bg-[#0c0c0e] glowing-card"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Today's Sales</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-orange-600 dark:bg-orange-950/40 dark:text-orange-400">
              <DollarSign className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold tracking-tight">
              <AnimatedCounter value={todayRevenue} prefix="$" />
            </h3>
            <p className="mt-1 flex items-center text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="mr-0.5 h-3 w-3" />
              <span>+14.2%</span>
              <span className="ml-1 text-zinc-400 font-normal">from yesterday</span>
            </p>
          </div>
          {/* Micro sparkline */}
          <div className="mt-4 h-8 w-full overflow-hidden">
            <svg className="h-full w-full" viewBox="0 0 320 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f97316" stopOpacity="0.25"/>
                  <stop offset="100%" stopColor="#f97316" stopOpacity="0.0"/>
                </linearGradient>
              </defs>
              <path d={`M10,100 L${sparklineRevenue} L310,100 Z`} fill="url(#revGrad)" />
              <polyline fill="none" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" points={sparklineRevenue} />
            </svg>
          </div>
        </motion.div>

        {/* Card 2: Total Orders */}
        <motion.div 
          variants={cardVariants}
          className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs transition-all hover:shadow-md dark:border-zinc-900 dark:bg-[#0c0c0e] glowing-card"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Total Orders</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400">
              <ShoppingBag className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold tracking-tight">
              <AnimatedCounter value={totalOrdersCount} />
            </h3>
            <p className="mt-1 flex items-center text-[10px] font-semibold text-blue-600 dark:text-blue-400">
              <Clock className="mr-0.5 h-3 w-3" />
              <span>{activeOrdersCount} in active queue</span>
            </p>
          </div>
          {/* Micro sparkline */}
          <div className="mt-4 h-8 w-full overflow-hidden">
            <svg className="h-full w-full" viewBox="0 0 320 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="ordGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.25"/>
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0"/>
                </linearGradient>
              </defs>
              <path d={`M10,100 L${sparklineOrders} L310,100 Z`} fill="url(#ordGrad)" />
              <polyline fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" points={sparklineOrders} />
            </svg>
          </div>
        </motion.div>

        {/* Card 3: Active Tables */}
        <motion.div 
          variants={cardVariants}
          className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs transition-all hover:shadow-md dark:border-zinc-900 dark:bg-[#0c0c0e] glowing-card"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Active Tables</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
              <Users className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold tracking-tight">
              <AnimatedCounter value={occupancyRate} suffix="%" />
            </h3>
            <p className="mt-1 flex items-center text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
              <span>{occupiedTablesCount} of {tables.length} tables active</span>
            </p>
          </div>
          {/* Custom progress slider */}
          <div className="mt-5">
            <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${occupancyRate}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full rounded-full bg-emerald-500" 
              />
            </div>
          </div>
        </motion.div>

        {/* Card 4: Low Stock Warnings */}
        <motion.div 
          variants={cardVariants}
          className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs transition-all hover:shadow-md dark:border-zinc-900 dark:bg-[#0c0c0e] glowing-card"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Low Stock Alerts</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400">
              <AlertTriangle className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold tracking-tight">
              <AnimatedCounter value={lowStockCount} />
            </h3>
            <p className="mt-1 flex items-center text-[10px] font-semibold text-red-500">
              <span>Require replenishing</span>
            </p>
          </div>
          <div className="mt-4 flex justify-end">
            <button 
              onClick={() => setActiveTab('inventory')}
              className="flex items-center text-[10px] font-bold text-orange-500 hover:text-orange-600 dark:hover:text-orange-400 hover:underline"
            >
              <span>Verify Items</span>
              <ChevronRight className="ml-0.5 h-3 w-3" />
            </button>
          </div>
        </motion.div>

        {/* Card 5: Staff Present */}
        <motion.div 
          variants={cardVariants}
          className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs transition-all hover:shadow-md dark:border-zinc-900 dark:bg-[#0c0c0e] glowing-card"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Staff On Duty</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400">
              <CheckCircle2 className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold tracking-tight">
              <AnimatedCounter value={staffPresentCount} />
            </h3>
            <p className="mt-1 flex items-center text-[10px] font-semibold text-purple-600 dark:text-purple-400">
              <span>Of {staff.filter(s => s.status === 'Active').length} active roster</span>
            </p>
          </div>
          <div className="mt-4 flex justify-end">
            <button 
              onClick={() => setActiveTab('attendance')}
              className="flex items-center text-[10px] font-bold text-orange-500 hover:text-orange-600 dark:hover:text-orange-400 hover:underline"
            >
              <span>Shift Logs</span>
              <ChevronRight className="ml-0.5 h-3 w-3" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Quick Action Buttons Row */}
      <motion.div 
        variants={cardVariants}
        className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-900 dark:bg-[#0c0c0e]"
      >
        <div className="flex items-center space-x-2 border-b border-zinc-100 pb-3 dark:border-zinc-800">
          <Zap className="h-4.5 w-4.5 text-orange-500" />
          <h2 className="text-sm font-bold tracking-tight">Manager Quick Actions</h2>
        </div>
        
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          
          <button 
            onClick={() => setActiveTab('orders')}
            className="flex flex-col items-center justify-center p-3 rounded-lg border border-zinc-100 hover:border-orange-500/30 hover:bg-orange-50/5 transition-all text-center group cursor-pointer dark:border-zinc-850"
          >
            <PlusCircle className="h-5 w-5 text-orange-500 group-hover:scale-110 transition-transform" />
            <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 mt-2">New POS Order</span>
          </button>

          <button 
            onClick={() => setActiveTab('billing')}
            className="flex flex-col items-center justify-center p-3 rounded-lg border border-zinc-100 hover:border-emerald-500/30 hover:bg-emerald-50/5 transition-all text-center group cursor-pointer dark:border-zinc-850"
          >
            <Receipt className="h-5 w-5 text-emerald-500 group-hover:scale-110 transition-transform" />
            <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 mt-2">Check Out Table</span>
          </button>

          <button 
            onClick={() => setActiveTab('menu')}
            className="flex flex-col items-center justify-center p-3 rounded-lg border border-zinc-100 hover:border-blue-500/30 hover:bg-blue-50/5 transition-all text-center group cursor-pointer dark:border-zinc-850"
          >
            <Coffee className="h-5 w-5 text-blue-500 group-hover:scale-110 transition-transform" />
            <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 mt-2">Manage Menu</span>
          </button>

          <button 
            onClick={() => setActiveTab('attendance')}
            className="flex flex-col items-center justify-center p-3 rounded-lg border border-zinc-100 hover:border-purple-500/30 hover:bg-purple-50/5 transition-all text-center group cursor-pointer dark:border-zinc-850"
          >
            <Clock className="h-5 w-5 text-purple-500 group-hover:scale-110 transition-transform" />
            <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 mt-2">Clock Shift</span>
          </button>

          <button 
            onClick={() => setActiveTab('customers')}
            className="flex flex-col items-center justify-center p-3 rounded-lg border border-zinc-100 hover:border-pink-500/30 hover:bg-pink-50/5 transition-all text-center group cursor-pointer dark:border-zinc-850"
          >
            <Users className="h-5 w-5 text-pink-500 group-hover:scale-110 transition-transform" />
            <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 mt-2">Register Patron</span>
          </button>

          <button 
            onClick={handleSimulateEvent}
            className="flex flex-col items-center justify-center p-3 rounded-lg border border-dashed border-orange-500/30 bg-orange-500/5 hover:bg-orange-500/10 hover:border-orange-500 transition-all text-center group cursor-pointer"
          >
            <BellRing className="h-5 w-5 text-orange-500 group-hover:animate-bounce" />
            <span className="text-[11px] font-extrabold text-orange-500 mt-2">Trigger Live Alert</span>
          </button>
        </div>
      </motion.div>

      {/* Analytics Main Revenue Chart Card */}
      <motion.div 
        variants={cardVariants}
        className="rounded-xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-900 dark:bg-[#0c0c0e]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800 gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-4.5 w-4.5 text-orange-500" />
              <h2 className="text-base font-bold tracking-tight">Dine-in Traffic & Sales Revenue Flow</h2>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">Real-time analytical trends showing customer counts vs register bills</p>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Legend indicators */}
            <div className="flex items-center space-x-3 text-xs">
              <div className="flex items-center font-semibold">
                <span className="h-2 w-2 rounded-full bg-orange-500 mr-1.5" />
                <span>Sales ($)</span>
              </div>
              <div className="flex items-center font-semibold">
                <span className="h-2 w-2 rounded-full bg-blue-500 mr-1.5" />
                <span>Diners Count</span>
              </div>
            </div>
            {/* Filter buttons */}
            <div className="flex items-center border border-zinc-150 dark:border-zinc-850 rounded-lg p-0.5 overflow-hidden text-[10px] font-bold">
              <button 
                onClick={() => setActiveChartFilter('hourly')}
                className={`px-2.5 py-1.5 rounded-md transition-all cursor-pointer
                  ${activeChartFilter === 'hourly' 
                    ? 'bg-zinc-150 dark:bg-zinc-850 text-orange-500' 
                    : 'text-zinc-450 hover:text-zinc-600'}`}
              >
                Hourly
              </button>
              <button 
                onClick={() => setActiveChartFilter('weekly')}
                className={`px-2.5 py-1.5 rounded-md transition-all cursor-pointer
                  ${activeChartFilter === 'weekly' 
                    ? 'bg-zinc-150 dark:bg-zinc-850 text-orange-500' 
                    : 'text-zinc-450 hover:text-zinc-600'}`}
              >
                Daily (Weekly)
              </button>
            </div>
          </div>
        </div>

        {/* High-Fidelity Custom SVG Analytics Graph */}
        <div className="mt-6 h-60 w-full overflow-hidden relative">
          <svg className="h-full w-full" viewBox="0 0 600 240" preserveAspectRatio="none">
            <defs>
              {/* Sales Gradient */}
              <linearGradient id="salesAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f97316" stopOpacity="0.25"/>
                <stop offset="100%" stopColor="#f97316" stopOpacity="0.0"/>
              </linearGradient>
              {/* Diners Gradient */}
              <linearGradient id="dinersAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.15"/>
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0"/>
              </linearGradient>
            </defs>

            {/* Grid Lines */}
            <line x1="0" y1="40" x2="600" y2="40" stroke="#f4f4f5" strokeOpacity="0.08" strokeDasharray="3" className="stroke-zinc-200 dark:stroke-zinc-800" />
            <line x1="0" y1="90" x2="600" y2="90" stroke="#f4f4f5" strokeOpacity="0.08" strokeDasharray="3" className="stroke-zinc-200 dark:stroke-zinc-800" />
            <line x1="0" y1="140" x2="600" y2="140" stroke="#f4f4f5" strokeOpacity="0.08" strokeDasharray="3" className="stroke-zinc-200 dark:stroke-zinc-800" />
            <line x1="0" y1="190" x2="600" y2="190" stroke="#f4f4f5" strokeOpacity="0.08" strokeDasharray="3" className="stroke-zinc-200 dark:stroke-zinc-800" />

            <AnimatePresence mode="wait">
              {activeChartFilter === 'hourly' ? (
                <motion.g
                  key="hourly-data"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Sales Curve Area */}
                  <path d="M10,240 L10,200 L90,160 L170,120 L250,150 L330,80 L410,130 L490,40 L590,90 L590,240 Z" fill="url(#salesAreaGrad)" />
                  {/* Sales Curve Line */}
                  <polyline fill="none" stroke="#f97316" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" points="10,200 90,160 170,120 250,150 330,80 410,130 490,40 590,90" />
                  
                  {/* Diners Curve Area */}
                  <path d="M10,240 L10,210 L90,195 L170,140 L250,180 L330,120 L410,160 L490,90 L590,140 L590,240 Z" fill="url(#dinersAreaGrad)" />
                  {/* Diners Curve Line */}
                  <polyline fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" points="10,210 90,195 170,140 250,180 330,120 410,160 490,90 590,140" />

                  {/* Hotspots / Peak markers */}
                  {/* Lunch Rush */}
                  <circle cx="170" cy="120" r="5" fill="#f97316" className="animate-ping" />
                  <circle cx="170" cy="120" r="4" fill="#f97316" stroke="#fff" strokeWidth="1.5" />
                  {/* Dinner Rush */}
                  <circle cx="490" cy="40" r="5" fill="#f97316" className="animate-ping" />
                  <circle cx="490" cy="40" r="4" fill="#f97316" stroke="#fff" strokeWidth="1.5" />
                </motion.g>
              ) : (
                <motion.g
                  key="weekly-data"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Sales Curve Area */}
                  <path d="M10,240 L10,180 L90,190 L170,110 L250,140 L330,90 L410,70 L490,30 L590,50 L590,240 Z" fill="url(#salesAreaGrad)" />
                  {/* Sales Curve Line */}
                  <polyline fill="none" stroke="#f97316" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" points="10,180 90,190 170,110 250,140 330,90 410,70 490,30 590,50" />
                  
                  {/* Diners Curve Area */}
                  <path d="M10,240 L10,200 L90,210 L170,135 L250,165 L330,115 L410,105 L490,75 L590,95 L590,240 Z" fill="url(#dinersAreaGrad)" />
                  {/* Diners Curve Line */}
                  <polyline fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" points="10,200 90,210 170,135 250,165 330,115 410,105 490,75 590,95" />

                  {/* Peak Friday / Sat Markers */}
                  <circle cx="490" cy="30" r="5" fill="#f97316" className="animate-ping" />
                  <circle cx="490" cy="30" r="4" fill="#f97316" stroke="#fff" strokeWidth="1.5" />
                </motion.g>
              )}
            </AnimatePresence>
          </svg>
          
          {/* Overlay tooltip helpers */}
          <div className="absolute top-10 left-[27%] rounded-md bg-zinc-950 text-[10px] font-bold text-white px-2 py-1 shadow-lg pointer-events-none hidden md:block">
            Lunch Rush: 1:30 PM
          </div>
          <div className="absolute top-3 right-[16%] rounded-md bg-zinc-950 text-[10px] font-bold text-white px-2 py-1 shadow-lg pointer-events-none hidden md:block">
            Dinner Rush: 8:15 PM
          </div>
        </div>

        {/* X axis labels */}
        <div className="mt-3 flex justify-between px-2 text-[10px] font-bold text-zinc-400 tracking-wider">
          {activeChartFilter === 'hourly' ? (
            <>
              <span>11:00 AM</span>
              <span>01:00 PM</span>
              <span>03:00 PM</span>
              <span>05:00 PM</span>
              <span>07:00 PM</span>
              <span>09:00 PM</span>
              <span>11:00 PM</span>
            </>
          ) : (
            <>
              <span>Monday</span>
              <span>Tuesday</span>
              <span>Wednesday</span>
              <span>Thursday</span>
              <span>Friday</span>
              <span>Saturday</span>
              <span>Sunday</span>
            </>
          )}
        </div>
      </motion.div>

      {/* Middle Layout section: Recent Orders, Top Selling Dishes, and Alerts Ticker */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        
        {/* Column 1: Recent Orders Stream */}
        <motion.div 
          variants={cardVariants}
          className="rounded-xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-900 dark:bg-[#0c0c0e] flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
              <div>
                <h2 className="text-sm font-bold tracking-tight">Recent Orders Activity</h2>
                <p className="text-[11px] text-zinc-400 mt-0.5">Track live tickets and KDS statuses</p>
              </div>
              <button 
                onClick={() => setActiveTab('orders')}
                className="flex items-center text-[10px] font-bold text-orange-500 hover:underline cursor-pointer shrink-0"
              >
                <span>POS</span>
                <ArrowUpRight className="ml-0.5 h-3 w-3" />
              </button>
            </div>

            <div className="mt-4 divide-y divide-zinc-50 dark:divide-zinc-900">
              {orders.slice(0, 4).map((order) => (
                <div key={order.id} className="flex items-center justify-between py-2.5 hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30 px-1 rounded-lg transition-colors">
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <div className="flex h-9 w-9 flex-col items-center justify-center rounded-lg bg-zinc-50 border border-zinc-200/50 dark:bg-zinc-800/40 dark:border-zinc-850 text-center font-bold shrink-0">
                      <span className="text-[8px] text-zinc-455 uppercase leading-none mt-1">T</span>
                      <span className="text-xs text-zinc-700 dark:text-zinc-300 leading-none mb-1 mt-0.5">{order.tableNumber.replace('Table ', '')}</span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center space-x-1.5">
                        <span className="font-semibold text-[11px] text-zinc-850 dark:text-zinc-100 truncate max-w-[80px]">{order.guestName}</span>
                        <span className={`inline-flex items-center rounded-full px-1.5 py-0.2 text-[8px] font-bold border uppercase tracking-wide shrink-0
                          ${order.status === 'pending' ? 'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/40' : ''}
                          ${order.status === 'preparing' ? 'bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/40' : ''}
                          ${order.status === 'ready' ? 'bg-purple-50 text-purple-600 border-purple-200 dark:bg-purple-950/20 dark:text-purple-400 dark:border-purple-900/40' : ''}
                          ${order.status === 'delivered' ? 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/40' : ''}
                        `}>
                          {order.status}
                        </span>
                      </div>
                      <p className="text-[10px] text-zinc-450 truncate max-w-[120px] mt-0.5">
                        {order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[11px] font-bold text-zinc-850 dark:text-zinc-100">${order.totalPrice.toFixed(2)}</span>
                    <p className="text-[8px] text-zinc-400 mt-0.5">{order.timePlaced}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-zinc-100 dark:border-zinc-800 pt-4 mt-4 flex justify-between items-center text-[10px] font-bold text-zinc-400 shrink-0">
            <span>{orders.length} Active Bills</span>
            <button 
              onClick={() => setActiveTab('orders')}
              className="text-orange-500 hover:underline cursor-pointer"
            >
              Order List →
            </button>
          </div>
        </motion.div>

        {/* Column 2: Popular Items List */}
        <motion.div 
          variants={cardVariants}
          className="rounded-xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-900 dark:bg-[#0c0c0e] flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
              <div>
                <h2 className="text-sm font-bold tracking-tight">Top Selling Dishes</h2>
                <p className="text-[11px] text-zinc-400 mt-0.5">Most ordered menu items today</p>
              </div>
              <Coffee className="h-4.5 w-4.5 text-orange-500 shrink-0" />
            </div>

            <div className="mt-4 space-y-3.5">
              {menuItems.filter(i => i.popular).slice(0, 4).map((item, idx) => (
                <div key={item.id} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <div className="flex items-center space-x-1.5 min-w-0">
                      <span className="font-extrabold text-zinc-450 shrink-0">{idx + 1}.</span>
                      <span className="text-zinc-700 dark:text-zinc-300 truncate">{item.name}</span>
                    </div>
                    <span className="text-[10px] text-zinc-450 font-bold shrink-0">{24 - idx * 4} sales</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${100 - idx * 20}%` }}
                      transition={{ duration: 0.8, delay: idx * 0.1 }}
                      className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-500" 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-zinc-100 dark:border-zinc-800 pt-4 mt-4 flex justify-between items-center text-[10px] font-bold text-zinc-400 shrink-0">
            <span>Daily Menu Standings</span>
            <button 
              onClick={() => setActiveTab('menu')}
              className="text-orange-500 hover:underline cursor-pointer"
            >
              Menu Index →
            </button>
          </div>
        </motion.div>

        {/* Column 3: Live System Alerts Ticker (Notifications Panel) */}
        <motion.div 
          variants={cardVariants}
          className="rounded-xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-900 dark:bg-[#0c0c0e] flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
              <div>
                <h2 className="text-sm font-bold tracking-tight">System Alerts & Logs</h2>
                <p className="text-[11px] text-zinc-400 mt-0.5">Real-time operations ticker feed</p>
              </div>
              <div className="relative shrink-0">
                <BellRing className="h-4.5 w-4.5 text-orange-500" />
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                  </span>
                )}
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <AnimatePresence initial={false}>
                {notifications.slice(0, 4).map((notif) => {
                  const getAlertIcon = (type: string) => {
                    switch (type) {
                      case 'warning':
                        return <span className="h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />;
                      case 'success':
                        return <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />;
                      default:
                        return <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />;
                    }
                  };
                  return (
                    <motion.div 
                      key={notif.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex items-start space-x-2 py-1.5 border-b border-zinc-50 dark:border-zinc-900/50 last:border-b-0 text-[11px] text-zinc-650 dark:text-zinc-350"
                    >
                      <div className="mt-1.5 shrink-0">{getAlertIcon(notif.type)}</div>
                      <div className="min-w-0">
                        <p className="leading-snug text-zinc-800 dark:text-zinc-200 font-medium truncate max-w-[190px]">{notif.text}</p>
                        <span className="text-[8px] font-bold text-zinc-400 font-mono tracking-wide uppercase">Real-Time</span>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {notifications.length === 0 && (
                <div className="py-12 text-center text-zinc-400 italic text-[11px]">
                  No system warnings or triggers fired. Click "Trigger Live Alert" to push.
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-zinc-100 dark:border-zinc-800 pt-4 mt-4 flex justify-between items-center text-[10px] font-bold text-zinc-400 shrink-0">
            <span>{notifications.filter(n => !n.read).length} Pending Actions</span>
            <button 
              onClick={() => setActiveTab('notifications')}
              className="text-orange-500 hover:underline cursor-pointer"
            >
              Alert Console →
            </button>
          </div>
        </motion.div>
      </div>

      {/* Row 3: Live Floor plan miniature */}
      <motion.div 
        variants={cardVariants}
        className="rounded-xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-900 dark:bg-[#0c0c0e]"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800 gap-2">
          <div>
            <div className="flex items-center space-x-2">
              <Layers className="h-4.5 w-4.5 text-orange-500" />
              <h2 className="text-sm font-bold tracking-tight">Interactive Floor plan Map</h2>
            </div>
            <p className="text-[11px] text-zinc-400 mt-0.5">Real-time seated layout and clean status per table</p>
          </div>
          
          <div className="flex items-center flex-wrap gap-x-4 gap-y-2 text-[10px] font-bold text-zinc-400 tracking-wide uppercase">
            <div className="flex items-center"><span className="mr-1.5 h-2 w-2 rounded-full bg-emerald-500"/> Available</div>
            <div className="flex items-center"><span className="mr-1.5 h-2 w-2 rounded-full bg-red-500"/> Occupied</div>
            <div className="flex items-center"><span className="mr-1.5 h-2 w-2 rounded-full bg-purple-500"/> Reserved</div>
            <div className="flex items-center"><span className="mr-1.5 h-2 w-2 rounded-full bg-amber-500"/> Dirty</div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {tables.slice(0, 6).map((table) => (
            <div 
              key={table.id}
              onClick={() => setActiveTab('billing')}
              className={`cursor-pointer rounded-lg border p-4 text-center transition-all hover:scale-102 hover:shadow-xs active:scale-98
                ${table.status === 'available' ? 'border-emerald-200 bg-emerald-50/5 dark:border-emerald-900/50 dark:bg-emerald-950/10' : ''}
                ${table.status === 'occupied' ? 'border-red-200 bg-red-50/5 dark:border-red-900/50 dark:bg-red-950/10' : ''}
                ${table.status === 'reserved' ? 'border-purple-200 bg-purple-50/5 dark:border-purple-900/50 dark:bg-purple-950/10' : ''}
                ${table.status === 'dirty' ? 'border-amber-200 bg-amber-50/5 dark:border-amber-900/50 dark:bg-amber-950/10' : ''}
              `}
            >
              <h4 className="text-xs font-extrabold text-zinc-800 dark:text-zinc-200">{table.number}</h4>
              <p className="text-[10px] text-zinc-450 mt-1">Capacity: {table.capacity}</p>
              
              <span className={`mt-2.5 inline-flex items-center rounded-full px-2.5 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wide
                ${table.status === 'available' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' : ''}
                ${table.status === 'occupied' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' : ''}
                ${table.status === 'reserved' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400' : ''}
                ${table.status === 'dirty' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400' : ''}
              `}>
                {table.status}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
