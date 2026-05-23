'use client';

import React, { useState } from 'react';
import { 
  Bell, 
  Trash2, 
  CheckCheck, 
  Search, 
  AlertTriangle, 
  Info, 
  CheckCircle2, 
  MessageSquare,
  Sparkles,
  Zap,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NotificationLog {
  id: string;
  title: string;
  message: string;
  type: 'warning' | 'info' | 'success' | 'urgent';
  timestamp: string;
  read: boolean;
}

export default function NotificationsTab() {
  const [notifications, setNotifications] = useState<NotificationLog[]>([
    {
      id: 'notif-1',
      title: 'Critical Inventory Shortage',
      message: 'Ingredient `Wagyu Beef Ribeye` has dropped below the threshold of 20.00kg. Current remaining stock: 18.50kg.',
      type: 'urgent',
      timestamp: '5 mins ago',
      read: false
    },
    {
      id: 'notif-2',
      title: 'VIP Seating Completed',
      message: 'Mr. Investor (VIP Guest) has checked in and been seated at `Table 2`. POS cart initialized with order ID `ORD-9021`.',
      type: 'info',
      timestamp: '15 mins ago',
      read: false
    },
    {
      id: 'notif-3',
      title: 'KDS Shift Roster Audit',
      message: 'Chef Jean-Luc completed the daily shift opening safety checklists on terminal Downtown HQ.',
      type: 'success',
      timestamp: '1 hour ago',
      read: true
    },
    {
      id: 'notif-4',
      title: 'Tax Parameter Synchronization',
      message: 'Multi-branch tax parameters set to 4.00% CGST and 4.00% SGST splits successfully across Downtown and Uptown nodes.',
      type: 'success',
      timestamp: '3 hours ago',
      read: true
    },
    {
      id: 'notif-5',
      title: 'Suppliers Cargo Processed',
      message: 'Bulk cargo invoice raw beef shipment (80.00kg) processed manually by Samantha C. Stock levels incremented.',
      type: 'info',
      timestamp: '5 hours ago',
      read: true
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'warning' | 'info' | 'success' | 'urgent'>('all');

  const filteredNotifs = notifications.filter(n => {
    const matchesSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          n.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || n.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const handleToggleRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: !n.read } : n));
  };

  const handleDeleteNotif = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleTriggerMockAlert = (type: 'warning' | 'info' | 'success' | 'urgent') => {
    const newNotif: NotificationLog = {
      id: `notif-${Date.now()}`,
      title: type === 'warning' ? 'Truffle Oil Warning' : 
             type === 'urgent' ? 'Online Delivery Ping' :
             type === 'success' ? 'Database Backup Complete' : 'Guest Service Alert',
      message: type === 'warning' ? 'Truffle Oil is running low (1.5 Liters remaining).' :
               type === 'urgent' ? 'New Online UberEats checkout order #8892 ($48.00) injected.' :
               type === 'success' ? 'Automated database backups of 15 relational tables synced successfully to S3.' :
               'Customer at Table 4 requested waiter assistance.',
      type,
      timestamp: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const getTypeBadge = (type: NotificationLog['type']) => {
    switch(type) {
      case 'urgent': return 'bg-rose-500/10 border-rose-500/30 text-rose-500 font-bold';
      case 'warning': return 'bg-amber-500/10 border-amber-500/30 text-amber-500 font-bold';
      case 'success': return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500 font-bold';
      case 'info': return 'bg-indigo-500/10 border-indigo-500/30 text-indigo-500 font-bold';
    }
  };

  const getIcon = (type: NotificationLog['type']) => {
    switch(type) {
      case 'urgent': return <AlertTriangle className="h-4 w-4 shrink-0 text-rose-500 animate-bounce" />;
      case 'warning': return <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />;
      case 'success': return <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />;
      case 'info': return <Info className="h-4 w-4 shrink-0 text-indigo-500" />;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-100 dark:border-zinc-900 pb-5">
        <div>
          <h2 className="text-xl font-bold tracking-tight bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">Notifications & System Alerts</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Examine real-time system alerts, stock warnings, VIP reservations, KDS dispatches, and backup journals.</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button 
            onClick={handleMarkAllRead}
            className="px-4 py-2 text-xs font-bold text-zinc-650 dark:text-zinc-350 bg-zinc-100 dark:bg-zinc-900/50 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-900 transition-all flex items-center gap-2 border border-zinc-250 dark:border-zinc-800"
          >
            <CheckCheck className="h-4 w-4" />
            <span>Mark All Read</span>
          </button>
          <button 
            onClick={handleClearAll}
            className="px-4 py-2 text-xs font-bold text-white bg-red-650 rounded-lg hover:bg-red-700 transition-all flex items-center gap-2"
          >
            <Trash2 className="h-4 w-4" />
            <span>Clear Logs</span>
          </button>
        </div>
      </div>

      {/* Quick alert event dispatcher */}
      <div className="p-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl space-y-3 shadow-xs font-semibold text-xs text-zinc-650 dark:text-zinc-350">
        <div className="text-[10px] uppercase font-extrabold tracking-wider text-zinc-450 font-mono">Operations Dispatcher Simulator</div>
        <div className="flex flex-wrap gap-2.5">
          <button 
            onClick={() => handleTriggerMockAlert('urgent')}
            className="px-3.5 py-2 bg-rose-500/10 border border-rose-500/25 rounded-lg text-rose-500 hover:bg-rose-500/15 flex items-center gap-1.5"
          >
            <Zap className="h-3.5 w-3.5 text-rose-500" />
            <span>Trigger Urgent Delivery</span>
          </button>
          <button 
            onClick={() => handleTriggerMockAlert('warning')}
            className="px-3.5 py-2 bg-amber-500/10 border border-amber-500/25 rounded-lg text-amber-500 hover:bg-amber-500/15 flex items-center gap-1.5"
          >
            <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
            <span>Trigger Stock Low Warning</span>
          </button>
          <button 
            onClick={() => handleTriggerMockAlert('success')}
            className="px-3.5 py-2 bg-emerald-500/10 border border-emerald-500/25 rounded-lg text-emerald-500 hover:bg-emerald-500/15 flex items-center gap-1.5"
          >
            <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
            <span>Trigger Backup Success</span>
          </button>
          <button 
            onClick={() => handleTriggerMockAlert('info')}
            className="px-3.5 py-2 bg-indigo-500/10 border border-indigo-500/25 rounded-lg text-indigo-500 hover:bg-indigo-500/15 flex items-center gap-1.5"
          >
            <Info className="h-3.5 w-3.5 text-indigo-500" />
            <span>Trigger Guest Help Alert</span>
          </button>
        </div>
      </div>

      {/* Main Filter & search bar */}
      <div className="p-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl flex flex-col md:flex-row gap-3 items-center justify-between font-semibold text-xs text-zinc-650 dark:text-zinc-350">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search notifications..."
            className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-250 dark:border-zinc-800 rounded-xl px-3 py-2 pl-9 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-zinc-900 dark:text-white"
          />
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-550" />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto shrink-0 justify-end">
          {(['all', 'urgent', 'warning', 'success', 'info'] as const).map(type => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-1.5 rounded-lg border transition-all text-[11px] capitalize
                ${filterType === type 
                  ? 'bg-orange-500 border-orange-500 text-white font-extrabold shadow-sm' 
                  : 'bg-transparent border-zinc-250 dark:border-zinc-800 text-zinc-450 hover:bg-zinc-50 dark:hover:bg-zinc-900'}`}
            >
              {type === 'all' ? 'All Alerts' : type}
            </button>
          ))}
        </div>

      </div>

      {/* Active Alerts List */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredNotifs.map(n => (
            <motion.div
              key={n.id}
              layout
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              whileHover={{ scale: 1.01 }}
              className={`p-4 rounded-2xl border-2 transition-all flex flex-col sm:flex-row justify-between items-start gap-4 font-semibold text-xs text-zinc-650 dark:text-zinc-350 shadow-xs
                ${n.read 
                  ? 'bg-white dark:bg-zinc-950/40 border-zinc-200/60 dark:border-zinc-900/60 opacity-70' 
                  : 'bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-900 shadow-md shadow-orange-500/2'}`}
            >
              <div className="flex gap-3.5 w-full sm:w-auto shrink-0">
                <div className={`h-8 w-8 rounded-lg border-2 flex items-center justify-center shrink-0 ${getTypeBadge(n.type)}`}>
                  {getIcon(n.type)}
                </div>
                <div className="space-y-1 max-w-xl">
                  <div className="flex items-center gap-2">
                    <h4 className="font-extrabold text-xs text-zinc-900 dark:text-white leading-tight">{n.title}</h4>
                    {!n.read && (
                      <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-ping" />
                    )}
                  </div>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-normal">{n.message}</p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto shrink-0 font-semibold text-[10px]">
                
                <div className="flex items-center gap-1 text-zinc-450 font-bold">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{n.timestamp}</span>
                </div>

                <div className="flex gap-1.5">
                  <button
                    onClick={() => handleToggleRead(n.id)}
                    className="px-2.5 py-1.5 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg text-zinc-450 hover:text-orange-500 transition-colors"
                  >
                    {n.read ? 'Unread' : 'Read'}
                  </button>
                  <button
                    onClick={() => handleDeleteNotif(n.id)}
                    className="p-1.5 border border-zinc-250 dark:border-zinc-800 text-zinc-400 hover:text-red-500 hover:bg-red-500/5 rounded-lg transition-all"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

              </div>
            </motion.div>
          ))}

          {filteredNotifs.length === 0 && (
            <motion.div
              layout
              className="py-16 text-center text-zinc-450 italic bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl"
            >
              No system notifications logs found. Try triggering mock dispatch alerts in the simulator header.
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
