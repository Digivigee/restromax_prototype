'use client';

import React, { useState, useMemo } from 'react';
import {
  Search, Plus, X, Mail, Phone, Star, TrendingUp, Users,
  ChevronRight, Heart, Award, ShoppingBag, Calendar, MapPin,
  StickyNote, RefreshCw, Cake, Crown, Diamond, Shield,
  Zap, ArrowUpRight, Clock, CheckCircle, RotateCcw,
  Filter, MoreVertical, Copy, Trash2, Edit3, Bell,
  Sparkles, Gift, BarChart3, UserCheck, DollarSign,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Customer, CustomerOrder } from '@/data/mockData';

interface CustomersTabProps {
  customers: Customer[];
  setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>;
}

// ─── Tier config ──────────────────────────────────────────────────────────────
const TIER_CONFIG = {
  Bronze:   { icon: Shield,  color: 'text-orange-500',   bg: 'bg-orange-950/40 border-orange-800/40',   gradient: 'from-orange-900/20 to-orange-950',  label: 'Bronze',   pts: 500  },
  Silver:   { icon: Star,    color: 'text-zinc-300',     bg: 'bg-zinc-800/60 border-zinc-600/40',       gradient: 'from-zinc-800/30 to-zinc-900',       label: 'Silver',   pts: 1000 },
  Gold:     { icon: Crown,   color: 'text-amber-400',    bg: 'bg-amber-950/40 border-amber-700/40',     gradient: 'from-amber-900/20 to-amber-950',     label: 'Gold',     pts: 2000 },
  Platinum: { icon: Diamond, color: 'text-cyan-400',     bg: 'bg-cyan-950/40 border-cyan-800/40',       gradient: 'from-cyan-900/20 to-cyan-950',       label: 'Platinum', pts: 5000 },
};

// ─── Loyalty progress bar ─────────────────────────────────────────────────────
function LoyaltyBar({ customer }: { customer: Customer }) {
  const tiers = ['Bronze', 'Silver', 'Gold', 'Platinum'] as const;
  const tierIdx = tiers.indexOf(customer.tier);
  const nextTier = tiers[tierIdx + 1];
  const nextPts = nextTier ? TIER_CONFIG[nextTier].pts : TIER_CONFIG[customer.tier].pts;
  const prevPts = TIER_CONFIG[customer.tier].pts;
  const pct = nextTier
    ? Math.min(100, Math.round(((customer.loyaltyPoints - (prevPts * 0.5)) / (nextPts - prevPts * 0.5)) * 100))
    : 100;

  const cfg = TIER_CONFIG[customer.tier];

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-[10px] font-bold">
        <span className={cfg.color}>{customer.loyaltyPoints.toLocaleString()} pts</span>
        <span className="text-zinc-600">{nextTier ? `${nextPts.toLocaleString()} for ${nextTier}` : 'Max Tier'}</span>
      </div>
      <div className="h-2 w-full rounded-full bg-zinc-900 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className={`h-full rounded-full ${
            customer.tier === 'Platinum' ? 'bg-gradient-to-r from-cyan-500 to-teal-400' :
            customer.tier === 'Gold' ? 'bg-gradient-to-r from-amber-500 to-yellow-400' :
            customer.tier === 'Silver' ? 'bg-gradient-to-r from-zinc-400 to-zinc-300' :
            'bg-gradient-to-r from-orange-600 to-orange-400'
          }`}
        />
      </div>
    </div>
  );
}

// ─── VIP + Tier badge ─────────────────────────────────────────────────────────
function TierBadge({ tier, size = 'sm' }: { tier: Customer['tier']; size?: 'sm' | 'md' }) {
  const cfg = TIER_CONFIG[tier];
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-bold uppercase tracking-wider ${cfg.bg} ${cfg.color}
      ${size === 'md' ? 'text-[11px] px-2.5 py-1' : 'text-[9px]'}`}>
      <Icon className={size === 'md' ? 'h-3 w-3' : 'h-2.5 w-2.5'} />
      {cfg.label}
    </span>
  );
}

// ─── Repeat customer indicator ────────────────────────────────────────────────
function RepeatIndicator({ visits }: { visits: number }) {
  if (visits >= 20) return (
    <span className="inline-flex items-center gap-1 text-[9px] font-bold text-purple-400 bg-purple-950/40 border border-purple-800/40 rounded-full px-2 py-0.5">
      <Sparkles className="h-2.5 w-2.5" /> Loyal Regular
    </span>
  );
  if (visits >= 10) return (
    <span className="inline-flex items-center gap-1 text-[9px] font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 rounded-full px-2 py-0.5">
      <RotateCcw className="h-2.5 w-2.5" /> Repeat Diner
    </span>
  );
  if (visits >= 5) return (
    <span className="inline-flex items-center gap-1 text-[9px] font-bold text-blue-400 bg-blue-950/40 border border-blue-800/40 rounded-full px-2 py-0.5">
      <RefreshCw className="h-2.5 w-2.5" /> Returning
    </span>
  );
  return (
    <span className="inline-flex items-center gap-1 text-[9px] font-bold text-zinc-500 bg-zinc-900 border border-zinc-800 rounded-full px-2 py-0.5">
      <UserCheck className="h-2.5 w-2.5" /> New Guest
    </span>
  );
}

// ─── Avatar initials fallback ─────────────────────────────────────────────────
function Avatar({ customer, size = 10 }: { customer: Customer; size?: number }) {
  const initials = customer.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const tierColors: Record<Customer['tier'], string> = {
    Bronze: 'from-orange-700 to-orange-500',
    Silver: 'from-zinc-600 to-zinc-400',
    Gold: 'from-amber-600 to-yellow-400',
    Platinum: 'from-cyan-600 to-teal-400',
  };
  return customer.avatar ? (
    <img src={customer.avatar} alt={customer.name}
      className={`h-${size} w-${size} rounded-xl object-cover border border-zinc-800`} />
  ) : (
    <div className={`h-${size} w-${size} rounded-xl bg-gradient-to-br ${tierColors[customer.tier]} flex items-center justify-center border border-zinc-800`}>
      <span className="text-white font-black text-sm">{initials}</span>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function CustomersTab({ customers, setCustomers }: CustomersTabProps) {
  const [search, setSearch] = useState('');
  const [filterTier, setFilterTier] = useState<Customer['tier'] | 'All'>('All');
  const [filterVIP, setFilterVIP] = useState<'All' | 'VIP' | 'Regular'>('All');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [profileTab, setProfileTab] = useState<'overview' | 'orders' | 'loyalty' | 'notes'>('overview');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [editNote, setEditNote] = useState('');
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  // Add form
  const [form, setForm] = useState({ name: '', email: '', phone: '', isVIP: false, birthday: '', branch: '' });

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 2800); };

  // ── Analytics ─────────────────────────────────────────────────────────────
  const analytics = useMemo(() => {
    const total = customers.length;
    const vipCount = customers.filter(c => c.isVIP).length;
    const totalRevenue = customers.reduce((s, c) => s + c.totalSpent, 0);
    const avgSpend = total > 0 ? totalRevenue / total : 0;
    const avgLoyalty = total > 0 ? Math.round(customers.reduce((s, c) => s + c.loyaltyPoints, 0) / total) : 0;
    const repeatGuests = customers.filter(c => c.visits >= 5).length;
    const platCount = customers.filter(c => c.tier === 'Platinum').length;
    return { total, vipCount, totalRevenue, avgSpend, avgLoyalty, repeatGuests, platCount };
  }, [customers]);

  // ── Filtered list ─────────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    return customers
      .filter(c => {
        const q = search.toLowerCase();
        if (q && !c.name.toLowerCase().includes(q) && !c.email.toLowerCase().includes(q) && !c.phone.includes(q)) return false;
        if (filterTier !== 'All' && c.tier !== filterTier) return false;
        if (filterVIP === 'VIP' && !c.isVIP) return false;
        if (filterVIP === 'Regular' && c.isVIP) return false;
        return true;
      })
      .sort((a, b) => b.totalSpent - a.totalSpent);
  }, [customers, search, filterTier, filterVIP]);

  // ── Actions ───────────────────────────────────────────────────────────────
  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const nc: Customer = {
      id: `c-${Date.now()}`, name: form.name, email: form.email, phone: form.phone,
      visits: 1, totalSpent: 0, loyaltyPoints: 50, isVIP: form.isVIP,
      tier: 'Bronze', joinDate: new Date().toISOString().slice(0, 10),
      lastVisit: new Date().toISOString().slice(0, 10),
      birthday: form.birthday, branch: form.branch || undefined,
      notes: '', orderHistory: [],
    };
    setCustomers(prev => [nc, ...prev]);
    setIsAddOpen(false);
    setForm({ name: '', email: '', phone: '', isVIP: false, birthday: '', branch: '' });
    showToast(`✓ ${nc.name} registered with 50 welcome points!`);
  };

  const toggleVIP = (id: string) => {
    setCustomers(prev => prev.map(c => {
      if (c.id !== id) return c;
      const updated = { ...c, isVIP: !c.isVIP };
      if (selectedCustomer?.id === id) setSelectedCustomer(updated);
      return updated;
    }));
    showToast('VIP status updated');
  };

  const deleteCustomer = (id: string) => {
    setCustomers(prev => prev.filter(c => c.id !== id));
    if (selectedCustomer?.id === id) setSelectedCustomer(null);
    setMenuOpenId(null);
    showToast('Customer removed');
  };

  const saveNote = () => {
    if (!selectedCustomer) return;
    setCustomers(prev => prev.map(c => c.id === selectedCustomer.id ? { ...c, notes: editNote } : c));
    setSelectedCustomer(prev => prev ? { ...prev, notes: editNote } : prev);
    setIsEditingNote(false);
    showToast('Notes saved');
  };

  const addLoyaltyPoints = (id: string, pts: number) => {
    setCustomers(prev => prev.map(c => {
      if (c.id !== id) return c;
      const updated = { ...c, loyaltyPoints: c.loyaltyPoints + pts };
      if (selectedCustomer?.id === id) setSelectedCustomer(updated);
      return updated;
    }));
    showToast(`+${pts} loyalty points added`);
  };

  const openProfile = (c: Customer) => {
    setSelectedCustomer(c);
    setEditNote(c.notes || '');
    setProfileTab('overview');
  };

  // ─────────────────────────────────────────────────────────────────────────────

  return (
    <div className="space-y-6">

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="fixed top-5 right-5 z-[100] flex items-center gap-2 rounded-xl border border-emerald-800/50 bg-emerald-950/90 px-4 py-3 text-sm font-bold text-emerald-300 shadow-2xl backdrop-blur-md">
            <CheckCircle className="h-4 w-4 shrink-0" /> {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Header ──────────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
              <Users className="h-4 w-4 text-orange-400" />
            </div>
            Customer CRM
          </h1>
          <p className="text-sm text-zinc-500 mt-1">Patron profiles, loyalty tiers, order histories & VIP management</p>
        </div>
        <button onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-orange-600 transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.45)]">
          <Plus className="h-4 w-4" /> Register Diner
        </button>
      </div>

      {/* ── Analytics Strip ──────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {[
          { label: 'Total Patrons', value: analytics.total, icon: Users, color: 'text-orange-400', iconBg: 'bg-orange-950/40 border-orange-800/40' },
          { label: 'VIP Members', value: analytics.vipCount, icon: Crown, color: 'text-amber-400', iconBg: 'bg-amber-950/40 border-amber-800/40' },
          { label: 'Repeat Guests', value: analytics.repeatGuests, icon: RotateCcw, color: 'text-purple-400', iconBg: 'bg-purple-950/40 border-purple-800/40' },
          { label: 'Lifetime Revenue', value: `$${analytics.totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-emerald-400', iconBg: 'bg-emerald-950/40 border-emerald-800/40' },
          { label: 'Avg. Spend', value: `$${analytics.avgSpend.toFixed(0)}`, icon: TrendingUp, color: 'text-blue-400', iconBg: 'bg-blue-950/40 border-blue-800/40' },
          { label: 'Avg. Points', value: analytics.avgLoyalty.toLocaleString(), icon: Award, color: 'text-cyan-400', iconBg: 'bg-cyan-950/40 border-cyan-800/40' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 flex items-center justify-between">
            <div>
              <p className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">{s.label}</p>
              <h3 className={`text-lg font-black mt-0.5 ${s.color}`}>{s.value}</h3>
            </div>
            <div className={`h-9 w-9 rounded-lg border flex items-center justify-center ${s.iconBg}`}>
              <s.icon className={`h-4 w-4 ${s.color}`} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Filters + View Toggle ─────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-600" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, email or phone…"
            className="w-full rounded-lg border border-zinc-800 bg-zinc-950 py-2 pl-9 pr-4 text-xs text-white placeholder-zinc-700 outline-none focus:border-orange-500 transition-all" />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* VIP filter */}
          {(['All', 'VIP', 'Regular'] as const).map(f => (
            <button key={f} onClick={() => setFilterVIP(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all
                ${filterVIP === f ? 'bg-orange-500/10 border-orange-500/40 text-orange-400' : 'border-zinc-800 text-zinc-600 hover:border-zinc-700 hover:text-zinc-400'}`}>
              {f}
            </button>
          ))}

          {/* Tier filter */}
          <select value={filterTier} onChange={e => setFilterTier(e.target.value as any)}
            className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs text-zinc-400 outline-none focus:border-orange-500 cursor-pointer">
            <option value="All">All Tiers</option>
            <option value="Platinum">Platinum</option>
            <option value="Gold">Gold</option>
            <option value="Silver">Silver</option>
            <option value="Bronze">Bronze</option>
          </select>

          {/* View toggle */}
          <div className="flex rounded-lg border border-zinc-800 overflow-hidden">
            {(['cards', 'table'] as const).map(v => (
              <button key={v} onClick={() => setViewMode(v)}
                className={`px-3 py-1.5 text-xs font-bold transition-all capitalize
                  ${viewMode === v ? 'bg-zinc-800 text-white' : 'text-zinc-600 hover:text-zinc-400'}`}>
                {v}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════════════════
          CARDS VIEW
          ════════════════════════════════════════════════════════════════════════ */}
      {viewMode === 'cards' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence>
            {filtered.map((c, i) => {
              const cfg = TIER_CONFIG[c.tier];
              const TierIcon = cfg.icon;
              return (
                <motion.div key={c.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: i * 0.04 }}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/60 overflow-hidden cursor-pointer hover:border-zinc-700 transition-all group relative"
                  onClick={() => openProfile(c)}>

                  {/* Tier gradient top bar */}
                  <div className={`h-1 w-full bg-gradient-to-r ${
                    c.tier === 'Platinum' ? 'from-cyan-500 to-teal-400' :
                    c.tier === 'Gold' ? 'from-amber-500 to-yellow-400' :
                    c.tier === 'Silver' ? 'from-zinc-400 to-zinc-300' :
                    'from-orange-600 to-orange-400'}`} />

                  <div className="p-4">
                    {/* Header row */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="relative shrink-0">
                          <Avatar customer={c} size={10} />
                          {c.isVIP && (
                            <div className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-amber-500 border-2 border-zinc-950 flex items-center justify-center">
                              <Crown className="h-2 w-2 text-white" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white truncate">{c.name}</p>
                          <p className="text-[10px] text-zinc-600 truncate">{c.email}</p>
                        </div>
                      </div>

                      {/* Menu dots */}
                      <button
                        onClick={e => { e.stopPropagation(); setMenuOpenId(menuOpenId === c.id ? null : c.id); }}
                        className="p-1 rounded-lg text-zinc-700 hover:text-zinc-300 hover:bg-zinc-800 transition-colors shrink-0">
                        <MoreVertical className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Dropdown menu */}
                    <AnimatePresence>
                      {menuOpenId === c.id && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="absolute top-12 right-3 z-30 bg-zinc-950 border border-zinc-800 rounded-xl shadow-2xl py-1 w-40"
                          onClick={e => e.stopPropagation()}
                        >
                          {[
                            { icon: Edit3, label: 'View Profile', action: () => { openProfile(c); setMenuOpenId(null); } },
                            { icon: Heart, label: c.isVIP ? 'Revoke VIP' : 'Make VIP', action: () => { toggleVIP(c.id); setMenuOpenId(null); } },
                            { icon: Gift, label: 'Add 100 pts', action: () => { addLoyaltyPoints(c.id, 100); setMenuOpenId(null); } },
                            { icon: Copy, label: 'Copy Email', action: () => { navigator.clipboard?.writeText(c.email); showToast('Email copied'); setMenuOpenId(null); } },
                            { icon: Trash2, label: 'Remove', action: () => deleteCustomer(c.id) },
                          ].map((item, idx) => (
                            <button key={idx} onClick={item.action}
                              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold transition-colors hover:bg-zinc-900
                                ${item.label === 'Remove' ? 'text-red-400' : 'text-zinc-300'}`}>
                              <item.icon className="h-3.5 w-3.5" />
                              {item.label}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      <TierBadge tier={c.tier} />
                      <RepeatIndicator visits={c.visits} />
                    </div>

                    {/* Stats row */}
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      {[
                        { label: 'Visits', value: c.visits, icon: Calendar },
                        { label: 'Spent', value: `$${(c.totalSpent / 1000).toFixed(1)}k`, icon: DollarSign },
                        { label: 'Points', value: c.loyaltyPoints.toLocaleString(), icon: Award },
                      ].map(s => (
                        <div key={s.label} className="rounded-lg bg-zinc-950/60 border border-zinc-800 p-2 text-center">
                          <p className={`text-xs font-black ${cfg.color}`}>{s.value}</p>
                          <p className="text-[8px] text-zinc-700 font-bold uppercase mt-0.5">{s.label}</p>
                        </div>
                      ))}
                    </div>

                    {/* Loyalty bar */}
                    <LoyaltyBar customer={c} />

                    {/* Last visit */}
                    <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-zinc-800/60">
                      <div className="flex items-center gap-1 text-[10px] text-zinc-600">
                        <Clock className="h-3 w-3" />
                        Last: {c.lastVisit}
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-orange-500 group-hover:text-orange-400 font-bold">
                        Profile <ChevronRight className="h-3 w-3" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="col-span-full rounded-xl border border-dashed border-zinc-800 p-12 text-center">
              <Users className="h-8 w-8 text-zinc-700 mx-auto mb-2" />
              <p className="text-xs text-zinc-600">No customers match your filters</p>
            </div>
          )}
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════════
          TABLE VIEW
          ════════════════════════════════════════════════════════════════════════ */}
      {viewMode === 'table' && (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="border-b border-zinc-800 bg-zinc-950/60">
                <tr className="text-[10px] font-bold uppercase tracking-widest text-zinc-600">
                  <th className="py-3 px-4 text-left">Patron</th>
                  <th className="py-3 px-4 text-left">Tier</th>
                  <th className="py-3 px-4 text-left">Visits</th>
                  <th className="py-3 px-4 text-left">Total Spent</th>
                  <th className="py-3 px-4 text-left">Loyalty Pts</th>
                  <th className="py-3 px-4 text-left">Last Visit</th>
                  <th className="py-3 px-4 text-left">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900">
                {filtered.map(c => (
                  <motion.tr key={c.id} layout
                    className="hover:bg-zinc-900/50 transition-colors cursor-pointer"
                    onClick={() => openProfile(c)}>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <Avatar customer={c} size={8} />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold text-zinc-200">{c.name}</span>
                            {c.isVIP && <Crown className="h-3 w-3 text-amber-400" />}
                          </div>
                          <p className="text-[10px] text-zinc-600">{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4"><TierBadge tier={c.tier} /></td>
                    <td className="py-3 px-4 font-mono text-zinc-300">{c.visits}</td>
                    <td className="py-3 px-4 font-mono text-emerald-400 font-bold">${c.totalSpent.toFixed(2)}</td>
                    <td className="py-3 px-4">
                      <span className="flex items-center gap-1 font-mono text-amber-400">
                        <Award className="h-3 w-3" />{c.loyaltyPoints.toLocaleString()}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-zinc-500 font-mono">{c.lastVisit}</td>
                    <td className="py-3 px-4"><RepeatIndicator visits={c.visits} /></td>
                    <td className="py-3 px-4 text-right" onClick={e => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1.5">
                        <button onClick={() => toggleVIP(c.id)}
                          className={`p-1.5 rounded-lg border transition-all ${c.isVIP ? 'border-amber-800/50 text-amber-400 bg-amber-950/30' : 'border-zinc-800 text-zinc-600 hover:text-amber-400'}`}>
                          <Heart className={`h-3 w-3 ${c.isVIP ? 'fill-amber-400' : ''}`} />
                        </button>
                        <button onClick={() => openProfile(c)}
                          className="p-1.5 rounded-lg border border-zinc-800 text-zinc-600 hover:text-orange-400 hover:border-orange-800/50 transition-all">
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════════
          CUSTOMER PROFILE DRAWER
          ════════════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {selectedCustomer && (
          <>
            {/* Backdrop */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={() => { setSelectedCustomer(null); setMenuOpenId(null); }} />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-zinc-950 border-l border-zinc-800 overflow-y-auto shadow-2xl"
            >
              {/* Profile hero */}
              <div className={`relative px-6 pt-6 pb-5 bg-gradient-to-br ${TIER_CONFIG[selectedCustomer.tier].gradient}`}>
                {/* Header bar */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Customer Profile</span>
                  <button onClick={() => setSelectedCustomer(null)}
                    className="p-1.5 rounded-lg border border-zinc-800 text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors">
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Avatar + name */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Avatar customer={selectedCustomer} size={16} />
                    {selectedCustomer.isVIP && (
                      <div className="absolute -top-1.5 -right-1.5 h-6 w-6 rounded-full bg-amber-500 border-2 border-zinc-950 flex items-center justify-center shadow-lg">
                        <Crown className="h-3 w-3 text-white" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-lg font-black text-white">{selectedCustomer.name}</h2>
                    <p className="text-xs text-zinc-500 truncate">{selectedCustomer.email}</p>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      <TierBadge tier={selectedCustomer.tier} size="md" />
                      {selectedCustomer.isVIP && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-700/50 bg-amber-950/40 px-2.5 py-1 text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                          <Sparkles className="h-3 w-3" /> VIP
                        </span>
                      )}
                      <RepeatIndicator visits={selectedCustomer.visits} />
                    </div>
                  </div>
                </div>

                {/* Quick stats */}
                <div className="grid grid-cols-3 gap-2 mt-4">
                  {[
                    { label: 'Visits', value: selectedCustomer.visits, color: 'text-white' },
                    { label: 'Total Spent', value: `$${selectedCustomer.totalSpent.toFixed(0)}`, color: 'text-emerald-400' },
                    { label: 'Points', value: selectedCustomer.loyaltyPoints.toLocaleString(), color: 'text-amber-400' },
                  ].map(s => (
                    <div key={s.label} className="rounded-xl bg-zinc-950/50 border border-zinc-800/60 p-3 text-center">
                      <p className={`text-base font-black ${s.color}`}>{s.value}</p>
                      <p className="text-[9px] text-zinc-600 font-bold uppercase mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>

                {/* Loyalty progress */}
                <div className="mt-4">
                  <LoyaltyBar customer={selectedCustomer} />
                </div>
              </div>

              {/* Contact bar */}
              <div className="flex gap-2 px-5 py-3 border-b border-zinc-800 bg-zinc-950">
                {[
                  { icon: Phone, label: selectedCustomer.phone },
                  { icon: Mail, label: selectedCustomer.email.split('@')[0] },
                ].map(ct => (
                  <div key={ct.label} className="flex items-center gap-2 text-xs text-zinc-500">
                    <ct.icon className="h-3.5 w-3.5 text-zinc-600 shrink-0" />
                    <span className="truncate">{ct.label}</span>
                  </div>
                ))}
                {selectedCustomer.branch && (
                  <div className="flex items-center gap-1.5 text-xs text-zinc-600 ml-auto">
                    <MapPin className="h-3 w-3" />
                    <span>{selectedCustomer.branch}</span>
                  </div>
                )}
              </div>

              {/* Sub-tabs */}
              <div className="flex border-b border-zinc-800 text-xs bg-zinc-950 sticky top-0 z-10">
                {([
                  { key: 'overview', label: 'Overview',    icon: UserCheck },
                  { key: 'orders',   label: 'Orders',      icon: ShoppingBag },
                  { key: 'loyalty',  label: 'Loyalty',     icon: Award },
                  { key: 'notes',    label: 'Notes',       icon: StickyNote },
                ] as const).map(t => (
                  <button key={t.key} onClick={() => setProfileTab(t.key)}
                    className={`flex items-center gap-1.5 px-4 py-3 font-bold border-b-2 transition-all flex-1 justify-center
                      ${profileTab === t.key ? 'border-orange-500 text-orange-400' : 'border-transparent text-zinc-600 hover:text-zinc-400'}`}>
                    <t.icon className="h-3.5 w-3.5" />{t.label}
                  </button>
                ))}
              </div>

              <div className="p-5 space-y-4">

                {/* ── Overview ──────────────────────────────────────────────── */}
                {profileTab === 'overview' && (
                  <div className="space-y-4">
                    {/* Details grid */}
                    <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 divide-y divide-zinc-800">
                      {[
                        { icon: Calendar, label: 'Member Since', value: selectedCustomer.joinDate },
                        { icon: Clock, label: 'Last Visit', value: selectedCustomer.lastVisit },
                        { icon: Star, label: 'Favourite Dish', value: selectedCustomer.favoriteItem || '—' },
                        ...(selectedCustomer.birthday ? [{ icon: Cake, label: 'Birthday', value: selectedCustomer.birthday }] : []),
                        ...(selectedCustomer.branch ? [{ icon: MapPin, label: 'Home Branch', value: selectedCustomer.branch }] : []),
                        { icon: Phone, label: 'Phone', value: selectedCustomer.phone },
                      ].map(row => (
                        <div key={row.label} className="flex items-center gap-3 px-4 py-3">
                          <row.icon className="h-4 w-4 text-zinc-600 shrink-0" />
                          <span className="text-xs text-zinc-600 w-28 shrink-0">{row.label}</span>
                          <span className="text-xs text-zinc-300 font-semibold">{row.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* VIP toggle */}
                    <button onClick={() => toggleVIP(selectedCustomer.id)}
                      className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border font-bold text-xs transition-all
                        ${selectedCustomer.isVIP
                          ? 'border-amber-800/50 bg-amber-950/20 text-amber-400 hover:bg-amber-950/30'
                          : 'border-zinc-800 text-zinc-400 hover:border-amber-800/50 hover:text-amber-400'}`}>
                      <Heart className={`h-3.5 w-3.5 ${selectedCustomer.isVIP ? 'fill-amber-400' : ''}`} />
                      {selectedCustomer.isVIP ? 'Revoke VIP Status' : 'Promote to VIP'}
                    </button>
                  </div>
                )}

                {/* ── Order History ──────────────────────────────────────────── */}
                {profileTab === 'orders' && (
                  <div className="space-y-3">
                    {(selectedCustomer.orderHistory?.length ?? 0) === 0 ? (
                      <div className="rounded-xl border border-dashed border-zinc-800 p-8 text-center">
                        <ShoppingBag className="h-7 w-7 text-zinc-700 mx-auto mb-2" />
                        <p className="text-xs text-zinc-600">No order history recorded</p>
                      </div>
                    ) : selectedCustomer.orderHistory!.map((order, i) => (
                      <motion.div key={order.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
                        className="rounded-xl border border-zinc-800 bg-zinc-900/40 overflow-hidden">
                        <div className={`h-0.5 w-full ${order.status === 'refunded' ? 'bg-red-500' : 'bg-emerald-500'}`} />
                        <div className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-mono text-zinc-600 bg-zinc-950 border border-zinc-800 rounded px-2 py-0.5">{order.id}</span>
                              <span className={`text-[9px] font-bold uppercase rounded-full px-2 py-0.5 border
                                ${order.status === 'refunded'
                                  ? 'border-red-800/50 bg-red-950/40 text-red-400'
                                  : 'border-emerald-800/50 bg-emerald-950/40 text-emerald-400'}`}>
                                {order.status}
                              </span>
                            </div>
                            <span className="text-xs font-black text-white">${order.total.toFixed(2)}</span>
                          </div>
                          <p className="text-[10px] text-zinc-600 mb-1.5 font-mono">{order.date}</p>
                          <div className="space-y-1">
                            {order.items.map((item, j) => (
                              <div key={j} className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                                <div className="h-1 w-1 rounded-full bg-zinc-700 shrink-0" />
                                {item}
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                    <div className="rounded-xl border border-zinc-800 bg-zinc-900/20 p-4">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-zinc-600 font-bold">{selectedCustomer.visits} total visits recorded</span>
                        <span className="text-emerald-400 font-black">${selectedCustomer.totalSpent.toFixed(2)} lifetime</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* ── Loyalty Points ─────────────────────────────────────────── */}
                {profileTab === 'loyalty' && (
                  <div className="space-y-4">
                    {/* Points display */}
                    <div className={`rounded-2xl border p-5 text-center ${TIER_CONFIG[selectedCustomer.tier].bg} bg-gradient-to-br ${TIER_CONFIG[selectedCustomer.tier].gradient}`}>
                      <div className={`text-5xl font-black ${TIER_CONFIG[selectedCustomer.tier].color} mb-1`}>
                        {selectedCustomer.loyaltyPoints.toLocaleString()}
                      </div>
                      <p className="text-xs text-zinc-500 font-bold">Loyalty Points</p>
                      <div className="mt-3">
                        <LoyaltyBar customer={selectedCustomer} />
                      </div>
                    </div>

                    {/* Tier progress */}
                    <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-4">
                      <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-3">Tier Journey</p>
                      <div className="flex items-center justify-between">
                        {(['Bronze', 'Silver', 'Gold', 'Platinum'] as const).map((t, i) => {
                          const cfg = TIER_CONFIG[t];
                          const Icon = cfg.icon;
                          const isActive = t === selectedCustomer.tier;
                          const isPast = ['Bronze', 'Silver', 'Gold', 'Platinum'].indexOf(t) < ['Bronze', 'Silver', 'Gold', 'Platinum'].indexOf(selectedCustomer.tier);
                          return (
                            <React.Fragment key={t}>
                              <div className={`flex flex-col items-center gap-1 ${isActive ? cfg.color : isPast ? 'text-zinc-500' : 'text-zinc-700'}`}>
                                <div className={`h-9 w-9 rounded-xl border flex items-center justify-center ${isActive ? cfg.bg : isPast ? 'border-zinc-700 bg-zinc-800/30' : 'border-zinc-800 bg-zinc-950'}`}>
                                  <Icon className="h-4 w-4" />
                                </div>
                                <span className="text-[9px] font-bold uppercase">{t}</span>
                              </div>
                              {i < 3 && <div className={`flex-1 h-px mx-1 ${isPast ? 'bg-zinc-600' : 'bg-zinc-800'}`} />}
                            </React.Fragment>
                          );
                        })}
                      </div>
                    </div>

                    {/* Point rewards grid */}
                    <div>
                      <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-2">Rewards Catalogue</p>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { label: 'Free Appetizer', pts: 200, icon: '🥗' },
                          { label: 'Free Dessert', pts: 300, icon: '🍫' },
                          { label: '10% Off Bill', pts: 500, icon: '🏷️' },
                          { label: 'Free Main Course', pts: 800, icon: '🍽️' },
                        ].map(reward => {
                          const canRedeem = selectedCustomer.loyaltyPoints >= reward.pts;
                          return (
                            <div key={reward.label} className={`rounded-xl border p-3 ${canRedeem ? 'border-emerald-800/40 bg-emerald-950/20' : 'border-zinc-800 bg-zinc-900/30'}`}>
                              <div className="text-xl mb-1">{reward.icon}</div>
                              <p className={`text-xs font-bold ${canRedeem ? 'text-zinc-200' : 'text-zinc-500'}`}>{reward.label}</p>
                              <div className="flex items-center justify-between mt-1">
                                <span className={`text-[10px] font-mono ${canRedeem ? 'text-amber-400' : 'text-zinc-700'}`}>{reward.pts} pts</span>
                                {canRedeem && <CheckCircle className="h-3 w-3 text-emerald-500" />}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Add points */}
                    <div>
                      <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-2">Manually Award Points</p>
                      <div className="flex gap-2 flex-wrap">
                        {[50, 100, 250, 500].map(pts => (
                          <button key={pts} onClick={() => addLoyaltyPoints(selectedCustomer.id, pts)}
                            className="flex-1 min-w-0 py-2 rounded-xl border border-amber-800/40 bg-amber-950/20 text-amber-400 text-xs font-bold hover:bg-amber-950/40 transition-all">
                            +{pts}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* ── Notes ─────────────────────────────────────────────────── */}
                {profileTab === 'notes' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Staff Notes & Preferences</p>
                      {!isEditingNote ? (
                        <button onClick={() => setIsEditingNote(true)}
                          className="flex items-center gap-1 text-[10px] font-bold text-orange-400 hover:text-orange-300">
                          <Edit3 className="h-3 w-3" /> Edit
                        </button>
                      ) : (
                        <div className="flex gap-2">
                          <button onClick={saveNote} className="text-[10px] font-bold text-emerald-400 hover:text-emerald-300">Save</button>
                          <button onClick={() => { setIsEditingNote(false); setEditNote(selectedCustomer.notes || ''); }} className="text-[10px] font-bold text-zinc-600">Cancel</button>
                        </div>
                      )}
                    </div>

                    {isEditingNote ? (
                      <textarea value={editNote} onChange={e => setEditNote(e.target.value)}
                        rows={6}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-xs text-zinc-200 placeholder-zinc-700 outline-none focus:border-orange-500 resize-none leading-relaxed"
                        placeholder="Enter notes about this customer's preferences, allergies, special occasions…"
                      />
                    ) : (
                      <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-4 min-h-[100px]">
                        {selectedCustomer.notes ? (
                          <p className="text-xs text-zinc-300 leading-relaxed whitespace-pre-wrap">{selectedCustomer.notes}</p>
                        ) : (
                          <div className="flex flex-col items-center justify-center h-16 text-zinc-700">
                            <StickyNote className="h-6 w-6 mb-1" />
                            <p className="text-xs">No notes yet. Click Edit to add.</p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Alert tags */}
                    <div>
                      <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-2">Quick Flags</p>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { label: '🚨 Shellfish Allergy', color: 'border-red-800/50 bg-red-950/20 text-red-400' },
                          { label: '🥗 Vegetarian', color: 'border-emerald-800/50 bg-emerald-950/20 text-emerald-400' },
                          { label: '💺 Prefers Booth', color: 'border-blue-800/50 bg-blue-950/20 text-blue-400' },
                          { label: '🎂 Birthday: ' + (selectedCustomer.birthday || '—'), color: 'border-pink-800/50 bg-pink-950/20 text-pink-400' },
                        ].filter(t => {
                          if (t.label.includes('Shellfish') && !selectedCustomer.notes?.toLowerCase().includes('shellfish')) return false;
                          if (t.label.includes('Vegetarian') && !selectedCustomer.notes?.toLowerCase().includes('vegetarian')) return false;
                          return true;
                        }).concat([
                          { label: '🎂 Birthday: ' + (selectedCustomer.birthday || '—'), color: 'border-pink-800/50 bg-pink-950/20 text-pink-400' },
                        ].filter(() => !!selectedCustomer.birthday)).map((tag, j) => (
                          <span key={j} className={`inline-flex items-center text-[10px] font-bold rounded-full px-3 py-1.5 border ${tag.color}`}>
                            {tag.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ════════════════════════════════════════════════════════════════════════
          ADD CUSTOMER MODAL
          ════════════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {isAddOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl overflow-hidden"
            >
              <div className="h-1 w-full bg-gradient-to-r from-orange-500 to-amber-400" />
              <div className="p-6">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-base font-black text-white flex items-center gap-2">
                    <Plus className="h-4 w-4 text-orange-400" /> Register New Diner
                  </h2>
                  <button onClick={() => setIsAddOpen(false)} className="p-1.5 rounded-lg border border-zinc-800 text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors">
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <form onSubmit={handleAdd} className="space-y-4">
                  {[
                    { label: 'Full Name *', key: 'name', type: 'text', placeholder: 'e.g. John Coltrane' },
                    { label: 'Email Address *', key: 'email', type: 'email', placeholder: 'john@coltrane.com' },
                    { label: 'Phone Number *', key: 'phone', type: 'text', placeholder: '+1 (555) 000-1234' },
                    { label: 'Birthday (optional)', key: 'birthday', type: 'date', placeholder: '' },
                    { label: 'Home Branch (optional)', key: 'branch', type: 'text', placeholder: 'e.g. Downtown HQ' },
                  ].map(f => (
                    <div key={f.key}>
                      <label className="block text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-1.5">{f.label}</label>
                      <input
                        type={f.type}
                        required={f.label.includes('*')}
                        value={(form as any)[f.key]}
                        onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                        placeholder={f.placeholder}
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2.5 text-xs text-white placeholder-zinc-700 outline-none focus:border-orange-500 transition-all"
                      />
                    </div>
                  ))}

                  <div className="flex items-center gap-3 p-3 rounded-xl border border-zinc-800 bg-zinc-900/40">
                    <input type="checkbox" id="addVIPCheck" checked={form.isVIP} onChange={e => setForm(prev => ({ ...prev, isVIP: e.target.checked }))}
                      className="h-4 w-4 rounded border-zinc-700 text-amber-500 outline-none cursor-pointer" />
                    <label htmlFor="addVIPCheck" className="flex items-center gap-1.5 text-xs font-semibold text-zinc-400 cursor-pointer">
                      <Crown className="h-3.5 w-3.5 text-amber-400" /> Enroll as VIP Member
                    </label>
                  </div>

                  <div className="flex gap-3 pt-1">
                    <button type="button" onClick={() => setIsAddOpen(false)}
                      className="flex-1 py-2.5 rounded-xl border border-zinc-800 text-zinc-400 font-bold text-xs hover:bg-zinc-900 transition-all">
                      Cancel
                    </button>
                    <button type="submit"
                      className="flex-1 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)]">
                      Register Diner
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
