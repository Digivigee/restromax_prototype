'use client';

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Receipt, 
  Utensils, 
  Package, 
  Users, 
  Calendar, 
  DollarSign, 
  BarChart3, 
  Heart, 
  Megaphone, 
  Settings,
  Menu as MenuIcon,
  X,
  Search,
  Bell,
  ChevronDown,
  Sun,
  Moon,
  LogOut,
  User,
  Building2,
  Sparkles,
  Database,
  Lock,
  Play,
  CheckCircle,
  HelpCircle,
  ChevronRight,
  ChevronLeft,
  KeyRound,
  Eye,
  Server,
  Grid,
  CreditCard,
  GitBranch
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Import datasets
import { 
  initialMenuItems, 
  initialOrders, 
  initialTables, 
  initialInventory, 
  initialStaff, 
  initialAttendance, 
  initialSalary, 
  initialCustomers, 
  initialCampaigns,
  Order
} from '@/data/mockData';

// Import Tabs components
import OverviewTab from '@/components/dashboard/OverviewTab';
import OrdersTab from '@/components/dashboard/OrdersTab';
import BillingTab from '@/components/dashboard/BillingTab';
import MenuTab from '@/components/dashboard/MenuTab';
import InventoryTab from '@/components/dashboard/InventoryTab';
import StaffTab from '@/components/dashboard/StaffTab';
import AttendanceTab from '@/components/dashboard/AttendanceTab';
import SalaryTab from '@/components/dashboard/SalaryTab';
import ReportsTab from '@/components/dashboard/ReportsTab';
import CustomersTab from '@/components/dashboard/CustomersTab';
import MarketingTab from '@/components/dashboard/MarketingTab';
import SettingsTab from '@/components/dashboard/SettingsTab';
import SuperAdminTab from '@/components/dashboard/SuperAdminTab';
import BranchesTab from '@/components/dashboard/BranchesTab';
import TablesTab from '@/components/dashboard/TablesTab';
import PaymentsTab from '@/components/dashboard/PaymentsTab';
import VariantsTab from '@/components/dashboard/VariantsTab';
import NotificationsTab from '@/components/dashboard/NotificationsTab';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true); // Default to gorgeous dark mode!

  // Mobile navigation drawer toggle for bottom menu items
  const [mobileMenuExpanded, setMobileMenuExpanded] = useState(false);

  // Relational SaaS State Systems
  const [menuItems, setMenuItems] = useState(initialMenuItems);
  const [orders, setOrders] = useState(initialOrders);
  const [tables, setTables] = useState(initialTables);
  const [inventory, setInventory] = useState(initialInventory);
  const [staff, setStaff] = useState(initialStaff);
  const [attendance, setAttendance] = useState(initialAttendance);
  const [salary, setSalary] = useState(initialSalary);
  const [customers, setCustomers] = useState(initialCustomers);
  const [campaigns, setCampaigns] = useState(initialCampaigns);
  const [settings, setSettings] = useState({
    restaurantName: 'MaxRestro Bistro',
    address: '104 Pine Avenue, Downtown',
    phone: '+1 (555) 890-4822',
    taxRate: 8,
    serviceFee: 10,
    receiptHeader: 'Welcome to MaxRestro Bistro!',
    receiptFooter: 'Thank you for dining with us! Come back soon.',
    currency: 'USD'
  });

  // Location selector states
  const [selectedBranch, setSelectedBranch] = useState('MaxRestro - Downtown Bistro');
  const [isBranchDropdownOpen, setIsBranchDropdownOpen] = useState(false);
  const branches = [
    'MaxRestro - Downtown Bistro',
    'MaxRestro - Uptown Lounge',
    'MaxRestro - Westside Cafe'
  ];

  // Notification center states
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Wagyu Beef Ribeye level is critically low (18.5kg)', read: false, type: 'warning' },
    { id: 2, text: 'New Reservation: Table 2 at 7:30 PM (Charles Darwin)', read: false, type: 'info' },
    { id: 3, text: 'Daily Shift checklist completed by Chef Jean-Luc', read: true, type: 'success' }
  ]);

  // Profile selector states
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // --- MOCK SECURITY AUTH LOCK SCREEN STATE ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authEmail, setAuthEmail] = useState('admin@maxrestro.com');
  const [authPassword, setAuthPassword] = useState('••••••••');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authError, setAuthError] = useState('');

  // --- INTERACTIVE GUIDED INVESTOR TOUR HUD SYSTEM ---
  const [activeTourStep, setActiveTourStep] = useState(1);
  const [isTourMinimized, setIsTourMinimized] = useState(false);
  const [tourDismissed, setTourDismissed] = useState(false);

  const tourSteps = [
    {
      step: 1,
      title: "Lock Screen Login Gate",
      description: "Experience the glassmorphic multi-tenant SaaS login gate. Mapped fields are loaded automatically for rapid onboarding.",
      actionLabel: "Authenticate Portal",
      trigger: () => {
        setIsLoggedIn(false);
        setMobileOpen(false);
      }
    },
    {
      step: 2,
      title: "Executive Overview Panel",
      description: "Analyze key restaurant KPIs, daily sales trajectories, busy schedules, and core multi-branch outlet performance indicators.",
      actionLabel: "Explore Dashboard",
      trigger: () => {
        setIsLoggedIn(true);
        setActiveTab('dashboard');
        setMobileOpen(false);
      }
    },
    {
      step: 3,
      title: "POS Live Order Cart",
      description: "Generate culinary tickets. We will auto-inject Wagyu Beef Ribeye and Signature Tiramisu directly to the KDS queues.",
      actionLabel: "Inject POS Cart Items",
      trigger: () => {
        setIsLoggedIn(true);
        setActiveTab('orders');
        setMobileOpen(false);
        
        // Auto Inject a new POS order to show off the system!
        const ordId = `ORD-9021`;
        const exists = orders.some(o => o.id === ordId);
        if (!exists) {
          const newOrder: Order = {
            id: ordId,
            guestName: "Mr. Investor (VIP)",
            tableNumber: "Table 2",
            items: [
              { name: "Wagyu Beef Ribeye", quantity: 2, price: 89.00 },
              { name: "Signature Tiramisu", quantity: 1, price: 12.00 }
            ],
            totalPrice: 190.00,
            timePlaced: "Just now",
            timestamp: Date.now(),
            status: "pending",
            type: "dine-in",
            notes: "Please prepare medium-rare. Highlight on guided investor demo ticket!"
          };
          setOrders(prev => [newOrder, ...prev]);

          // Also set Table 2 to occupied with $190 active bill
          setTables(prev => prev.map(t => 
            t.number === "Table 2" 
              ? { ...t, status: 'occupied', currentGuest: "Mr. Investor (VIP)", activeBill: 190.00 } 
              : t
          ));

          addNotification("POS Automated Injection: Synced VIP order to kitchen queue!", "success");
        }
      }
    },
    {
      step: 4,
      title: "Taxes & Split Invoicing",
      description: "Examine POS billing checkouts. Auto-divides bills equally and displays the 4.00% Central and State GST (CGST/SGST) tax splits.",
      actionLabel: "Examine Bill Splitting",
      trigger: () => {
        setIsLoggedIn(true);
        setActiveTab('billing');
        setMobileOpen(false);
      }
    },
    {
      step: 5,
      title: "Cargo Stock Procurement",
      description: "Highlight critically low ingredient reserves. Prevents operational errors by flagging ingredient levels.",
      actionLabel: "Inspect Ingredients",
      trigger: () => {
        setIsLoggedIn(true);
        setActiveTab('inventory');
        setMobileOpen(false);
      }
    },
    {
      step: 6,
      title: "Staff Performance KPI Sheets",
      description: "Orchestrate employee records. Tracks general performance metrics, ratings, active hours, and staff records.",
      actionLabel: "Inspect Staff Profile",
      trigger: () => {
        setIsLoggedIn(true);
        setActiveTab('staff');
        setMobileOpen(false);
      }
    },
    {
      step: 7,
      title: "Attendance Network Logs",
      description: "Verify clock-in security indices. Logs exact terminal IP addresses and highlights late checkins in real-time.",
      actionLabel: "Verify IP Logs",
      trigger: () => {
        setIsLoggedIn(true);
        setActiveTab('attendance');
        setMobileOpen(false);
      }
    },
    {
      step: 8,
      title: "ACH Wire Payroll Salary",
      description: "Process monthly employee salary transactions. Displays visual direct wire verification alerts.",
      actionLabel: "Trigger ACH Payroll",
      trigger: () => {
        setIsLoggedIn(true);
        setActiveTab('salary');
        setMobileOpen(false);
      }
    },
    {
      step: 9,
      title: "SaaS Database Super Admin",
      description: "Explore the visual relation explorer mapping all 15 Eraser tables, trigger DB vacuum compactors, and execute active SQL presets.",
      actionLabel: "Open SQL Explorer",
      trigger: () => {
        setIsLoggedIn(true);
        setActiveTab('super_admin');
        setMobileOpen(false);
      }
    }
  ];

  const handleNextTourStep = () => {
    if (activeTourStep < tourSteps.length) {
      const nextStepIndex = activeTourStep + 1;
      setActiveTourStep(nextStepIndex);
      tourSteps[nextStepIndex - 1].trigger();
    } else {
      setTourDismissed(true);
      addNotification("Demo Complete! Thank you for reviewing MaxRestro SaaS.", "success");
    }
  };

  const handlePrevTourStep = () => {
    if (activeTourStep > 1) {
      const prevStepIndex = activeTourStep - 1;
      setActiveTourStep(prevStepIndex);
      tourSteps[prevStepIndex - 1].trigger();
    }
  };

  const handleRunActiveStepAction = () => {
    tourSteps[activeTourStep - 1].trigger();
  };

  // Simulated Login Authentication Flow
  const handleLockScreenLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    setAuthError('');

    setTimeout(() => {
      setIsAuthenticating(false);
      setIsLoggedIn(true);
      
      // Auto advance tour step if currently on step 1
      if (activeTourStep === 1) {
        setActiveTourStep(2);
        tourSteps[1].trigger();
      }
      
      addNotification("Welcome back! Samantha Collins authenticated successfully.", "success");
    }, 750);
  };

  // Initialize Dark/Light theme class
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Handle mobile route changing collapse
  useEffect(() => {
    setMobileOpen(false);
  }, [activeTab]);

  const toggleNotificationRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const addNotification = (text: string, type: 'warning' | 'info' | 'success' = 'info') => {
    setNotifications(prev => [
      { id: Date.now(), text, read: false, type },
      ...prev
    ]);
  };

  // Sidebar items config
  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'branches', label: 'Branches', icon: Building2 },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'tables', label: 'Tables', icon: Grid },
    { id: 'billing', label: 'Billing', icon: Receipt },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'menu', label: 'Menu', icon: Utensils },
    { id: 'variants', label: 'Variants', icon: GitBranch },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'staff', label: 'Staff', icon: Users },
    { id: 'attendance', label: 'Attendance', icon: Calendar },
    { id: 'salary', label: 'Salary', icon: DollarSign },
    { id: 'customers', label: 'Customers', icon: Heart },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'marketing', label: 'Marketing', icon: Megaphone },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'super_admin', label: 'Super Admin', icon: Database }
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-zinc-50 text-zinc-900 dark:bg-[#070709] dark:text-[#f3f4f6] font-sans antialiased overflow-x-hidden relative pb-24 lg:pb-0">
      
      {/* ========================================================
          A. LOCK SCREEN LOGIN OVERLAY (MULTITENANT SaaS GATE)
          ======================================================== */}
      <AnimatePresence>
        {!isLoggedIn && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-45 bg-[#070709]/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            {/* Glowing background highlights */}
            <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl animate-pulse pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse pointer-events-none" />

            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-full max-w-md bg-zinc-950/60 border border-zinc-800/40 p-8 rounded-2xl shadow-2xl relative overflow-hidden backdrop-blur-xl"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600" />
              
              <div className="text-center space-y-2 mb-6">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white font-extrabold shadow-lg shadow-orange-500/20">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">MaxRestro SaaS Central</h2>
                <p className="text-xs text-zinc-400">Authenticate restaurant branch credentials to access cluster database.</p>
              </div>

              <form onSubmit={handleLockScreenLoginSubmit} className="space-y-4 font-semibold text-xs">
                
                {/* Branch location info pill */}
                <div className="p-2.5 bg-orange-500/5 border border-orange-500/10 rounded-lg flex items-center justify-between text-[10px] text-orange-400">
                  <span className="flex items-center gap-1.5"><Building2 className="h-3.5 w-3.5" /> Tenant: Downtown Bistro</span>
                  <span className="font-mono bg-orange-500/10 px-2 py-0.5 rounded font-bold">14.2 MB DB</span>
                </div>

                <div className="space-y-1">
                  <label className="block text-zinc-400 font-bold">User Identity Email</label>
                  <div className="relative">
                    <input 
                      type="email" 
                      required
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      placeholder="manager@maxrestro.com"
                      className="w-full rounded-lg border border-zinc-800 bg-black/40 px-3.5 py-2 pl-9 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-white font-medium"
                    />
                    <User className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="block text-zinc-400 font-bold">Security Password Hash</label>
                    <span className="text-[10px] text-zinc-500 font-normal">Pre-filled credentials</span>
                  </div>
                  <div className="relative">
                    <input 
                      type="password" 
                      required
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-lg border border-zinc-800 bg-black/40 px-3.5 py-2 pl-9 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-white font-medium"
                    />
                    <KeyRound className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isAuthenticating}
                  className="w-full py-2.5 rounded-lg bg-orange-500 text-white font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/10 flex items-center justify-center space-x-2 text-xs"
                >
                  {isAuthenticating ? (
                    <>
                      <div className="h-4.5 w-4.5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      <span>Verifying credential signatures...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="h-4 w-4" />
                      <span>Secure Demo Authentication</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-1 text-[10px] text-zinc-550 border-t border-zinc-900 pt-3">
                  <Server className="h-3 w-3" />
                  <span>PostgreSQL 16 Cluster • Mapped ERD Fields Verified</span>
                </div>

              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================
          B. 1. Sidebar Container (Desktop Layout)
          ======================================================== */}
      <aside 
        className={`hidden lg:flex flex-col border-r border-zinc-200 bg-white dark:border-zinc-900 dark:bg-[#0c0c0e] transition-all duration-350 sticky top-0 h-screen overflow-y-auto z-30
          ${sidebarCollapsed ? 'w-20' : 'w-64'}`}
      >
        {/* Brand header */}
        <div className="h-16 flex items-center px-6 border-b border-zinc-200 dark:border-zinc-900 justify-between">
          <div className="flex items-center space-x-3 overflow-hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500 text-white font-bold shrink-0 shadow-md shadow-orange-500/20">
              <Sparkles className="h-5 w-5" />
            </div>
            {!sidebarCollapsed && (
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent truncate">
                MaxRestro
              </span>
            )}
          </div>
        </div>

        {/* Sidebar Navigation items */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {sidebarItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            // Highlight color special for Super Admin
            const activeColorClass = item.id === 'super_admin' 
              ? 'bg-purple-600 text-white shadow-xs'
              : 'bg-orange-500 text-white shadow-xs';
            
            const hoverColorClass = item.id === 'super_admin'
              ? 'dark:hover:text-purple-400 text-purple-650'
              : 'group-hover:text-orange-500';

            return (
              <button
                key={item.id}
                onClick={() => {
                  if (isLoggedIn) {
                    setActiveTab(item.id);
                  } else {
                    addNotification("Security Lock: Please authenticate login card before exploring tabs.", "warning");
                  }
                }}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all relative group active:scale-97
                  ${isActive 
                    ? activeColorClass 
                    : 'text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100/50 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900/50'}`}
              >
                <Icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-white' : `text-zinc-400 dark:text-zinc-500 ${hoverColorClass}`}`} />
                {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                
                {/* Collapsed Tooltip */}
                {sidebarCollapsed && (
                  <div className="absolute left-full ml-4 px-2 py-1 bg-zinc-900 text-white rounded text-xs opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap font-bold shadow-md">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Brand footer control */}
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-900">
          <button 
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="w-full flex items-center justify-center p-2 rounded-lg border border-zinc-200 dark:border-zinc-850 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors text-xs font-semibold text-zinc-500"
          >
            {sidebarCollapsed ? 'Expand' : 'Collapse Sidebar'}
          </button>
        </div>
      </aside>

      {/* ========================================================
          B. 2. Responsive Mobile Drawer (Hamburger Menu)
          ======================================================== */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            {/* Overlay background */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            />
            
            {/* Drawer layout */}
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-64 max-w-xs bg-white dark:bg-[#0c0c0e] h-full flex flex-col z-50 border-r border-zinc-200 dark:border-zinc-900"
            >
              <div className="h-16 flex items-center px-6 border-b border-zinc-200 dark:border-zinc-900 justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500 text-white font-bold">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <span className="font-bold text-lg text-orange-500">MaxRestro</span>
                </div>
                <button onClick={() => setMobileOpen(false)} className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-850 rounded">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
                {sidebarItems.map(item => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  
                  const activeColorClass = item.id === 'super_admin'
                    ? 'bg-purple-650 text-white'
                    : 'bg-orange-500 text-white';

                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        if (isLoggedIn) {
                          setActiveTab(item.id);
                        } else {
                          addNotification("Security Lock: Please authenticate login card before exploring tabs.", "warning");
                        }
                      }}
                      className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all
                        ${isActive 
                          ? activeColorClass 
                          : 'text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100/50 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900/50'}`}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================
          C. Main Content Viewport Area
          ======================================================== */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Navbar */}
        <header className="h-16 border-b border-zinc-200 bg-white dark:border-zinc-900 dark:bg-[#0c0c0e] px-4 sm:px-6 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center space-x-4">
            {/* Hamburger menu (mobile) */}
            <button 
              onClick={() => setMobileOpen(true)}
              className="p-1.5 rounded-lg border border-zinc-200 hover:bg-zinc-50 md:hidden dark:border-zinc-800 dark:hover:bg-zinc-900"
            >
              <MenuIcon className="h-5 w-5" />
            </button>

            {/* Restaurant selector dropdown */}
            <div className="relative shrink-0">
              <button 
                onClick={() => setIsBranchDropdownOpen(!isBranchDropdownOpen)}
                className="flex items-center space-x-2 rounded-lg border border-zinc-200 bg-transparent px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                <Building2 className="h-4 w-4 text-orange-500" />
                <span className="max-w-[130px] sm:max-w-none truncate">{selectedBranch}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              
              <AnimatePresence>
                {isBranchDropdownOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 mt-2 w-64 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 rounded-xl shadow-xl z-50 overflow-hidden"
                  >
                    <div className="px-3 py-2 text-[10px] uppercase font-bold text-zinc-400 border-b border-zinc-50 dark:border-zinc-900">
                      Select Location
                    </div>
                    {branches.map((b, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setSelectedBranch(b);
                          setIsBranchDropdownOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-xs font-semibold hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors block
                          ${selectedBranch === b ? 'text-orange-500 bg-orange-50/5' : 'text-zinc-755 dark:text-zinc-350'}`}
                      >
                        {b}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Desktop styled search bar */}
            <div className="relative hidden lg:block w-72">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input 
                type="text" 
                placeholder="Search panel... (⌘K)"
                className="w-full rounded-lg border border-zinc-200 bg-transparent py-1.5 pl-9 pr-4 text-xs dark:border-zinc-800 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
              />
            </div>
          </div>

          <div className="flex items-center space-x-3.5">
            {/* Dark/Light mode toggle */}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg border border-zinc-200 hover:bg-zinc-50 dark:border-zinc-850 dark:hover:bg-zinc-900 text-zinc-500 hover:text-orange-500 transition-colors"
              title="Toggle Light/Dark Theme"
            >
              {darkMode ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>

            {/* Notification Center */}
            <div className="relative">
              <button 
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="p-2 rounded-lg border border-zinc-200 hover:bg-zinc-50 dark:border-zinc-850 dark:hover:bg-zinc-900 text-zinc-550 relative transition-colors"
              >
                <Bell className="h-4.5 w-4.5" />
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                )}
              </button>

              <AnimatePresence>
                {isNotifOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-80 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 rounded-xl shadow-xl z-50 overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-zinc-50 dark:border-zinc-900 flex justify-between items-center bg-zinc-50/50 dark:bg-zinc-900/50">
                      <span className="text-xs font-bold">Alert Feed Center</span>
                      {notifications.length > 0 && (
                        <button 
                          onClick={clearNotifications}
                          className="text-[10px] font-bold text-orange-500 hover:underline"
                        >
                          Clear all
                        </button>
                      )}
                    </div>
                    
                    <div className="divide-y divide-zinc-50 dark:divide-zinc-900 max-h-64 overflow-y-auto">
                      {notifications.map(n => (
                        <div 
                          key={n.id} 
                          onClick={() => toggleNotificationRead(n.id)}
                          className={`p-3 text-xs cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors
                            ${!n.read ? 'bg-orange-50/5 font-semibold' : 'text-zinc-500'}`}
                        >
                          <div className="flex justify-between items-start">
                            <p className="pr-4 leading-normal">{n.text}</p>
                            {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0 mt-1" />}
                          </div>
                        </div>
                      ))}

                      {notifications.length === 0 && (
                        <div className="p-6 text-center text-zinc-400 text-xs italic">
                          No notifications today.
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center space-x-2.5 p-1 rounded-full border border-zinc-200 hover:bg-zinc-50 dark:border-zinc-850 dark:hover:bg-zinc-900 cursor-pointer"
              >
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=60" 
                  alt="Samantha Collins" 
                  className="h-7 w-7 rounded-full object-cover border border-zinc-100 shrink-0"
                />
                <span className="hidden sm:inline text-xs font-bold text-zinc-700 dark:text-zinc-300 pr-1.5">
                  Samantha
                </span>
              </button>

              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-56 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 rounded-xl shadow-xl z-50 overflow-hidden"
                  >
                    <div className="p-4 border-b border-zinc-100 dark:border-zinc-900 flex items-center space-x-3">
                      <img 
                        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=60" 
                        alt="Samantha Collins" 
                        className="h-10 w-10 rounded-full object-cover shrink-0"
                      />
                      <div>
                        <h4 className="text-xs font-bold">Samantha Collins</h4>
                        <p className="text-[10px] text-zinc-400 font-normal">General Store Manager</p>
                      </div>
                    </div>

                    <div className="p-1.5 space-y-0.5">
                      <button 
                        onClick={() => {
                          setActiveTab('settings');
                          setIsProfileOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 text-xs hover:bg-zinc-50 dark:hover:bg-zinc-900 rounded-lg flex items-center space-x-2.5 text-zinc-700 dark:text-zinc-300 font-semibold"
                      >
                        <User className="h-4 w-4 text-zinc-450" />
                        <span>Profile & Settings</span>
                      </button>
                      
                      <button 
                        onClick={() => {
                          setIsLoggedIn(false);
                          setIsProfileOpen(false);
                          setActiveTourStep(1);
                        }}
                        className="w-full text-left px-3 py-2 text-xs hover:bg-red-50 text-red-500 rounded-lg flex items-center space-x-2.5 font-semibold"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Lock Console Portal</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* B. 3. Visual Skeleton Sweep Loader (Renders if user logs in first time) */}
        
        {/* Main content viewport area */}
        <main className="flex-grow p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto overflow-x-auto overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="h-full"
            >
              {activeTab === 'dashboard' && (
                <OverviewTab 
                  orders={orders} 
                  menuItems={menuItems} 
                  tables={tables} 
                  inventory={inventory} 
                  staff={staff}
                  attendance={attendance}
                  setActiveTab={setActiveTab}
                  triggerNotification={addNotification}
                  notifications={notifications}
                />
              )}
              {activeTab === 'branches' && (
                <BranchesTab />
              )}
              {activeTab === 'orders' && (
                <OrdersTab 
                  orders={orders} 
                  setOrders={setOrders} 
                  menuItems={menuItems} 
                  tables={tables} 
                  setTables={setTables}
                />
              )}
              {activeTab === 'tables' && (
                <TablesTab 
                  tables={tables}
                  setTables={setTables}
                />
              )}
              {activeTab === 'billing' && (
                <BillingTab 
                  tables={tables} 
                  setTables={setTables} 
                  orders={orders} 
                  setOrders={setOrders} 
                />
              )}
              {activeTab === 'payments' && (
                <PaymentsTab />
              )}
              {activeTab === 'menu' && (
                <MenuTab 
                  menuItems={menuItems} 
                  setMenuItems={setMenuItems} 
                />
              )}
              {activeTab === 'variants' && (
                <VariantsTab />
              )}
              {activeTab === 'inventory' && (
                <InventoryTab 
                  inventory={inventory} 
                  setInventory={setInventory} 
                />
              )}
              {activeTab === 'staff' && (
                <StaffTab 
                  staff={staff} 
                  setStaff={setStaff} 
                />
              )}
              {activeTab === 'attendance' && (
                <AttendanceTab 
                  staff={staff}
                  attendance={attendance} 
                  setAttendance={setAttendance} 
                />
              )}
              {activeTab === 'salary' && (
                <SalaryTab 
                  salary={salary} 
                  setSalary={setSalary} 
                />
              )}
              {activeTab === 'reports' && (
                <ReportsTab 
                  settings={settings} 
                />
              )}
              {activeTab === 'customers' && (
                <CustomersTab 
                  customers={customers} 
                  setCustomers={setCustomers} 
                />
              )}
              {activeTab === 'notifications' && (
                <NotificationsTab />
              )}
              {activeTab === 'marketing' && (
                <MarketingTab 
                  campaigns={campaigns} 
                  setCampaigns={setCampaigns} 
                />
              )}
              {activeTab === 'settings' && (
                <SettingsTab 
                  settings={settings} 
                  setSettings={setSettings} 
                />
              )}
              {activeTab === 'super_admin' && (
                <SuperAdminTab />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>{/* End flex-1 content area */}

      {/* Mobile Floating Bottom Navigation (lg:hidden) */}
      <div className="lg:hidden fixed bottom-3 inset-x-3 bg-white/80 dark:bg-zinc-950/85 backdrop-blur-md border border-zinc-200/40 dark:border-zinc-800/40 rounded-2xl h-16 flex items-center justify-between px-4 shadow-lg">
        <button
          onClick={() => { if (isLoggedIn) setActiveTab('dashboard'); }}
          className={`flex flex-col items-center justify-center flex-1 py-1 ${activeTab === 'dashboard' ? 'text-orange-500' : 'text-zinc-400 dark:text-zinc-550'}`}
        >
          <LayoutDashboard className="h-5 w-5" />
          <span className="text-[9px] font-bold mt-0.5">Home</span>
        </button>
        <button
          onClick={() => { if (isLoggedIn) setActiveTab('orders'); }}
          className={`flex flex-col items-center justify-center flex-1 py-1 ${activeTab === 'orders' ? 'text-orange-500' : 'text-zinc-400 dark:text-zinc-550'}`}
        >
          <ShoppingBag className="h-5 w-5" />
          <span className="text-[9px] font-bold mt-0.5">Orders</span>
        </button>
        <button
          onClick={() => { if (isLoggedIn) setActiveTab('billing'); }}
          className={`flex flex-col items-center justify-center flex-1 py-1 ${activeTab === 'billing' ? 'text-orange-500' : 'text-zinc-400 dark:text-zinc-550'}`}
        >
          <Receipt className="h-5 w-5" />
          <span className="text-[9px] font-bold mt-0.5">Billing</span>
        </button>
        <button
          onClick={() => { if (isLoggedIn) setActiveTab('super_admin'); }}
          className={`flex flex-col items-center justify-center flex-1 py-1 ${activeTab === 'super_admin' ? 'text-purple-500' : 'text-zinc-400 dark:text-zinc-550'}`}
        >
          <Database className="h-5 w-5" />
          <span className="text-[9px] font-bold mt-0.5">Admin</span>
        </button>
        <button
          onClick={() => setMobileMenuExpanded(!mobileMenuExpanded)}
          className={`flex flex-col items-center justify-center flex-1 py-1 ${mobileMenuExpanded ? 'text-orange-500' : 'text-zinc-400 dark:text-zinc-550'}`}
        >
          <MenuIcon className="h-5 w-5" />
          <span className="text-[9px] font-bold mt-0.5">More</span>
        </button>
      </div>

      {/* Mobile More Options Drawer */}
      <AnimatePresence>
        {mobileMenuExpanded && (
          <div className="fixed inset-0 z-50 md:hidden flex flex-col justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuExpanded(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-850 rounded-t-2xl p-6 relative z-55 max-h-[80vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center pb-4 border-b border-zinc-100 dark:border-zinc-900 mb-4 shrink-0">
                <span className="text-xs uppercase font-extrabold text-zinc-400 tracking-wider">Restaurant Modules Drawer</span>
                <button onClick={() => setMobileMenuExpanded(false)} className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 font-bold text-center text-xs">
                {sidebarItems.map(item => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        if (isLoggedIn) {
                          setActiveTab(item.id);
                          setMobileMenuExpanded(false);
                        } else {
                          addNotification("Security Lock: Please authenticate login card before exploring tabs.", "warning");
                        }
                      }}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all active:scale-95
                        ${isActive 
                          ? 'border-orange-500 bg-orange-500/10 text-orange-500' 
                          : 'border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/30 text-zinc-650'}`}
                    >
                      <Icon className="h-5 w-5 shrink-0" />
                      <span className="text-[10px] mt-1.5 truncate w-full">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================
          E. INTERACTIVE GUIDED INVESTOR TOUR HUD BAR (COLLAPSIBLE)
          ======================================================== */}
      {!tourDismissed && (
        <div className="fixed bottom-20 md:bottom-5 right-4 z-50 select-none">
          <AnimatePresence initial={false}>
            {isTourMinimized ? (
              // Minimized HUD button
              <motion.button
                layoutId="tour-hud-box"
                onClick={() => setIsTourMinimized(false)}
                className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-purple-600 p-3 rounded-full text-white shadow-2xl hover:scale-105 active:scale-95 transition-transform"
                title="Expand Investor Guided Tour Guide"
              >
                <HelpCircle className="h-5 w-5 animate-pulse" />
                <span className="text-xs font-bold pr-1">Investor Demo Tour ({activeTourStep}/{tourSteps.length})</span>
              </motion.button>
            ) : (
              // Expanded HUD console card
              <motion.div
                layoutId="tour-hud-box"
                className="w-[92vw] sm:w-96 bg-zinc-950/95 border border-orange-500/30 text-white rounded-2xl p-4.5 shadow-2xl shadow-orange-500/15 relative overflow-hidden backdrop-blur-md"
              >
                {/* Floating small orange glowing sphere */}
                <div className="absolute -top-10 -left-10 w-20 h-20 bg-orange-500/10 rounded-full blur-xl pointer-events-none" />

                {/* HUD Header */}
                <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                  <div className="flex items-center space-x-1.5 text-orange-400 font-extrabold text-xs">
                    <Sparkles className="h-4.5 w-4.5 text-orange-500 animate-spin" />
                    <span>Guided Investor Demo HUD</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <button 
                      onClick={() => setIsTourMinimized(true)}
                      className="p-1 hover:bg-zinc-900 text-zinc-400 hover:text-white rounded"
                      title="Minimize HUD Console"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => setTourDismissed(true)}
                      className="p-1 hover:bg-zinc-900 text-zinc-400 hover:text-red-500 rounded"
                      title="Dismiss Tour Guide"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* HUD Step Body */}
                <div className="mt-3.5 space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-bold text-zinc-450 uppercase font-mono">
                    <span>Active progression</span>
                    <span className="text-orange-400">{activeTourStep} / {tourSteps.length}</span>
                  </div>

                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-orange-500/20 text-orange-400 font-mono text-[10px]">
                      {activeTourStep}
                    </span>
                    {tourSteps[activeTourStep - 1].title}
                  </h4>

                  <p className="text-[11px] text-zinc-350 leading-relaxed min-h-[48px]">
                    {tourSteps[activeTourStep - 1].description}
                  </p>
                </div>

                {/* HUD Navigation Footer controls */}
                <div className="mt-4 pt-3 border-t border-zinc-900 flex justify-between items-center">
                  <div className="flex space-x-1 shrink-0">
                    <button 
                      onClick={handlePrevTourStep}
                      disabled={activeTourStep === 1}
                      className="p-1.5 rounded-lg border border-zinc-800 bg-transparent text-zinc-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
                      title="Previous Step"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={handleNextTourStep}
                      className="p-1.5 rounded-lg border border-zinc-800 bg-transparent text-zinc-400 hover:text-white transition-colors"
                      title="Next Step / Skip"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Execute Auto Step Trigger button */}
                  <button
                    onClick={handleRunActiveStepAction}
                    className="flex items-center space-x-1.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-[10px] px-3.5 py-2 rounded-lg transition-transform active:scale-95 shadow-md shadow-orange-500/10 uppercase"
                  >
                    <Play className="h-3 w-3 fill-white" />
                    <span>{tourSteps[activeTourStep - 1].actionLabel}</span>
                  </button>
                </div>

                {/* HUD Simple progress bar */}
                <div className="w-full bg-zinc-900 h-1 mt-3 rounded-full overflow-hidden">
                  <div 
                    className="bg-orange-500 h-full transition-all duration-350"
                    style={{ width: `${(activeTourStep / tourSteps.length) * 100}%` }}
                  />
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

    </div>
  );
}
