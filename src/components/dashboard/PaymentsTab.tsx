'use client';

import React, { useState } from 'react';
import { 
  CreditCard, 
  Wallet, 
  DollarSign, 
  Search, 
  QrCode, 
  RefreshCw, 
  TrendingUp, 
  CheckCircle,
  FileText,
  Percent,
  Activity,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Transaction {
  id: string;
  table: string;
  guest: string;
  amount: number;
  method: 'card' | 'apple-pay' | 'cash' | 'venmo';
  timestamp: string;
  promoApplied?: string;
  discountPct?: number;
  status: 'completed' | 'refunded' | 'failed';
}

export default function PaymentsTab() {
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: 'TXN-80921',
      table: 'Table 2',
      guest: 'Mr. Investor (VIP)',
      amount: 190.00,
      method: 'apple-pay',
      timestamp: '12 mins ago',
      promoApplied: 'VIP20',
      discountPct: 20,
      status: 'completed'
    },
    {
      id: 'TXN-80920',
      table: 'Table 5',
      guest: 'Albert Einstein',
      amount: 86.40,
      method: 'card',
      timestamp: '45 mins ago',
      promoApplied: 'HAPPYHOUR',
      discountPct: 10,
      status: 'completed'
    },
    {
      id: 'TXN-80919',
      table: 'Table 1',
      guest: 'Alan Turing',
      amount: 120.50,
      method: 'cash',
      timestamp: '1.5 hours ago',
      status: 'completed'
    },
    {
      id: 'TXN-80918',
      table: 'Table 3',
      guest: 'Marie Curie',
      amount: 64.00,
      method: 'venmo',
      timestamp: '3 hours ago',
      promoApplied: 'WELCOME15',
      discountPct: 15,
      status: 'completed'
    },
    {
      id: 'TXN-80917',
      table: 'Table 8',
      guest: 'Stephen Hawking',
      amount: 245.00,
      method: 'card',
      timestamp: '5 hours ago',
      status: 'completed'
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterMethod, setFilterMethod] = useState<'all' | 'card' | 'apple-pay' | 'cash' | 'venmo'>('all');
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditMessage, setAuditMessage] = useState('');

  const filteredTransactions = transactions.filter(txn => {
    const matchesSearch = txn.guest.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          txn.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          txn.table.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMethod = filterMethod === 'all' || txn.method === filterMethod;
    return matchesSearch && matchesMethod;
  });

  const triggerDrawerAudit = () => {
    setIsAuditing(true);
    setAuditMessage('');
    setTimeout(() => {
      setIsAuditing(false);
      setAuditMessage("Success: Re-balanced Cash Drawer. Ledger balance matched physical assets perfectly! ($2,450.00 base active)");
    }, 1500);
  };

  const getMethodBadge = (method: Transaction['method']) => {
    switch(method) {
      case 'card': return '💳 Credit Card';
      case 'apple-pay': return '🍏 Apple Pay';
      case 'cash': return '💵 Liquid Cash';
      case 'venmo': return '📱 Venmo QR';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-100 dark:border-zinc-900 pb-5">
        <div>
          <h2 className="text-xl font-bold tracking-tight bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">Payments & Drawer Ledgers</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Track transaction histories, audit cash drawer levels, examine discount promo usage, and check out payment gateways.</p>
        </div>
        <button 
          onClick={triggerDrawerAudit}
          disabled={isAuditing}
          className="px-4 py-2 text-xs font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-700 active:scale-95 disabled:opacity-50 transition-all flex items-center gap-2 shadow-lg shadow-purple-600/10"
        >
          <RefreshCw className={`h-4 w-4 ${isAuditing ? 'animate-spin' : ''}`} />
          <span>Audit Cash Drawer</span>
        </button>
      </div>

      {/* Audit Success Alert */}
      <AnimatePresence>
        {auditMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-bold rounded-xl flex items-center gap-2"
          >
            <CheckCircle className="h-4.5 w-4.5 shrink-0" />
            <span>{auditMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Payment method summary grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        <div className="p-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
            <DollarSign className="h-4.5 w-4.5" />
          </div>
          <div>
            <div className="text-[9px] uppercase font-extrabold text-zinc-450 tracking-wider font-mono">Today's Transactions</div>
            <div className="text-base font-black mt-0.5">
              ${transactions.reduce((acc, curr) => acc + curr.amount, 0).toFixed(2)}
            </div>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-indigo-500/10 text-indigo-500 flex items-center justify-center shrink-0">
            <CreditCard className="h-4.5 w-4.5" />
          </div>
          <div>
            <div className="text-[9px] uppercase font-extrabold text-zinc-450 tracking-wider font-mono">Card Volume</div>
            <div className="text-base font-black mt-0.5 text-indigo-500">
              ${transactions.filter(t => t.method === 'card').reduce((acc, curr) => acc + curr.amount, 0).toFixed(2)}
            </div>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
            <Wallet className="h-4.5 w-4.5" />
          </div>
          <div>
            <div className="text-[9px] uppercase font-extrabold text-zinc-450 tracking-wider font-mono">Cash Vault Balance</div>
            <div className="text-base font-black mt-0.5 text-emerald-500">$2,450.00 Base</div>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-purple-500/10 text-purple-500 flex items-center justify-center shrink-0">
            <QrCode className="h-4.5 w-4.5" />
          </div>
          <div>
            <div className="text-[9px] uppercase font-extrabold text-zinc-450 tracking-wider font-mono">Contactless POS</div>
            <div className="text-base font-black mt-0.5 text-purple-500">
              ${transactions.filter(t => t.method === 'apple-pay' || t.method === 'venmo').reduce((acc, curr) => acc + curr.amount, 0).toFixed(2)}
            </div>
          </div>
        </div>

      </div>

      {/* Filtering Toolbar */}
      <div className="p-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl flex flex-col md:flex-row gap-3 items-center justify-between font-semibold text-xs text-zinc-650 dark:text-zinc-350">
        
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by ID, Guest, Table..."
            className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-250 dark:border-zinc-800 rounded-xl px-3 py-2 pl-9 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-zinc-900 dark:text-white"
          />
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-550" />
        </div>

        {/* Payment filters */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto shrink-0 justify-end">
          {(['all', 'card', 'apple-pay', 'cash', 'venmo'] as const).map(method => (
            <button
              key={method}
              onClick={() => setFilterMethod(method)}
              className={`px-3 py-1.5 rounded-lg border transition-all text-[11px] capitalize
                ${filterMethod === method 
                  ? 'bg-orange-500 border-orange-500 text-white font-extrabold shadow-sm' 
                  : 'bg-transparent border-zinc-250 dark:border-zinc-800 text-zinc-450 hover:bg-zinc-50 dark:hover:bg-zinc-900'}`}
            >
              {method === 'all' ? 'All Methods' : method.replace('-', ' ')}
            </button>
          ))}
        </div>

      </div>

      {/* Transaction History Data Grid */}
      <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto w-full scrollbar-thin">
          <table className="w-full text-[11px] border-collapse">
            <thead>
              <tr className="bg-zinc-50 dark:bg-zinc-900/30 text-zinc-400 dark:text-zinc-500 uppercase font-mono border-b border-zinc-150 dark:border-zinc-900 text-left">
                <th className="p-4 font-bold">Transaction ID</th>
                <th className="p-4 font-bold">Guest & Table</th>
                <th className="p-4 font-bold">Checkout Method</th>
                <th className="p-4 font-bold">Timestamp</th>
                <th className="p-4 font-bold text-center">Promo Coupon</th>
                <th className="p-4 font-bold text-right">Settled Amount</th>
                <th className="p-4 font-bold text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map(txn => (
                <tr 
                  key={txn.id}
                  className="border-b border-zinc-100 dark:border-zinc-900/50 hover:bg-zinc-50/50 dark:hover:bg-zinc-900/20 transition-all font-medium text-zinc-800 dark:text-zinc-200"
                >
                  <td className="p-4 font-mono font-bold text-orange-500 dark:text-orange-400">{txn.id}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                      <div>
                        <span className="font-extrabold block text-xs">{txn.guest}</span>
                        <span className="text-[10px] text-zinc-450">{txn.table}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 font-bold">{getMethodBadge(txn.method)}</td>
                  <td className="p-4 text-zinc-450 font-bold">{txn.timestamp}</td>
                  <td className="p-4 text-center">
                    {txn.promoApplied ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold bg-purple-500/10 text-purple-400 border border-purple-500/15">
                        <Percent className="h-3 w-3 shrink-0" />
                        {txn.promoApplied} (-{txn.discountPct}%)
                      </span>
                    ) : (
                      <span className="text-zinc-550">—</span>
                    )}
                  </td>
                  <td className="p-4 text-right font-black text-xs text-zinc-900 dark:text-white">
                    ${txn.amount.toFixed(2)}
                  </td>
                  <td className="p-4 text-center">
                    <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 uppercase tracking-wide">
                      {txn.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredTransactions.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-zinc-450 italic bg-transparent">
                    No matching transaction ledgers detected.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
