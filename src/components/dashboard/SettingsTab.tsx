'use client';

import React, { useState } from 'react';
import { 
  Settings, 
  Receipt, 
  Percent, 
  MapPin, 
  Phone, 
  Sparkles,
  Save,
  Coffee,
  Check,
  Building2,
  Bell,
  CreditCard,
  Layers,
  Plus,
  Trash2,
  ExternalLink,
  ShieldAlert,
  DollarSign,
  HelpCircle,
  Volume2,
  Moon,
  Sun,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SettingsTabProps {
  settings: {
    restaurantName: string;
    address: string;
    phone: string;
    taxRate: number;
    serviceFee: number;
    receiptHeader: string;
    receiptFooter: string;
    currency: string;
  };
  setSettings: React.Dispatch<React.SetStateAction<any>>;
}

interface Branch {
  id: string;
  name: string;
  location: string;
  phone: string;
  isActive: boolean;
}

export default function SettingsTab({ settings, setSettings }: SettingsTabProps) {
  // Active settings configuration tab
  const [activeConfigTab, setActiveConfigTab] = useState<'info' | 'branches' | 'tax' | 'theme' | 'notifications' | 'subscription'>('info');
  
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [testBuzzerTriggered, setTestBuzzerTriggered] = useState(false);

  // Logo uploader state simulation
  const [logoUploading, setLogoUploading] = useState(false);
  const [logoProgress, setLogoProgress] = useState(0);
  const [logoUrl, setLogoUrl] = useState('https://images.unsplash.com/photo-1552566626-52f8b828add9?w=100&auto=format&fit=crop&q=80');

  // Branch Settings Local State
  const [branches, setBranches] = useState<Branch[]>([
    { id: 'br-1', name: 'Downtown Bistro (Main)', location: '120 Park Ave, New York', phone: '+1 (555) 234-5678', isActive: true },
    { id: 'br-2', name: 'Uptown Lounge', location: '850 Madison Ave, New York', phone: '+1 (555) 345-6789', isActive: true },
    { id: 'br-3', name: 'Westside Cafe', location: '240 Columbus Ave, New York', phone: '+1 (555) 456-7890', isActive: true }
  ]);

  const [newBranchName, setNewBranchName] = useState('');
  const [newBranchLocation, setNewBranchLocation] = useState('');
  const [newBranchPhone, setNewBranchPhone] = useState('');
  const [branchAlert, setBranchAlert] = useState(false);

  // Theme Local Settings State
  const [selectedTheme, setSelectedTheme] = useState<'orange' | 'ruby' | 'emerald' | 'indigo'>('orange');
  const [borderRoundness, setBorderRoundness] = useState<number>(8);
  const [typography, setTypography] = useState<'Outfit' | 'Inter' | 'Playfair'>('Outfit');

  // Notification Local settings
  const [notifyBuzzer, setNotifyBuzzer] = useState(true);
  const [notifyDailyReports, setNotifyDailyReports] = useState(true);
  const [notifySirenAlert, setNotifySirenAlert] = useState(false);
  const [notifyVipSms, setNotifyVipSms] = useState(true);

  // Subscription Local Settings State
  const [currentPlan, setCurrentPlan] = useState<'Lite' | 'Growth' | 'Enterprise'>('Growth');
  const [upgradeLoading, setUpgradeLoading] = useState(false);
  const [upgradeSuccess, setUpgradeSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const triggerTestBuzzer = () => {
    setTestBuzzerTriggered(true);
    setTimeout(() => setTestBuzzerTriggered(false), 2500);
  };

  const handleLogoUpload = () => {
    if (logoUploading) return;
    setLogoUploading(true);
    setLogoProgress(0);
    
    const interval = setInterval(() => {
      setLogoProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setLogoUploading(false);
          setLogoUrl('https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=100&auto=format&fit=crop&q=80');
          return 100;
        }
        return prev + 20;
      });
    }, 150);
  };

  const handleAddBranch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBranchName.trim() || !newBranchLocation.trim()) return;

    const newBr: Branch = {
      id: `br-${Math.floor(100 + Math.random() * 900)}`,
      name: newBranchName,
      location: newBranchLocation,
      phone: newBranchPhone || '+1 (555) 000-0000',
      isActive: true
    };

    setBranches(prev => [...prev, newBr]);
    setNewBranchName('');
    setNewBranchLocation('');
    setNewBranchPhone('');
    setBranchAlert(true);
    setTimeout(() => setBranchAlert(false), 2500);
  };

  const toggleBranch = (id: string) => {
    setBranches(prev => prev.map(b => b.id === id ? { ...b, isActive: !b.isActive } : b));
  };

  const deleteBranch = (id: string) => {
    setBranches(prev => prev.filter(b => b.id !== id));
  };

  const handleUpgrade = (tier: 'Lite' | 'Growth' | 'Enterprise') => {
    if (tier === currentPlan) return;
    setUpgradeLoading(true);
    
    setTimeout(() => {
      setCurrentPlan(tier);
      setUpgradeLoading(false);
      setUpgradeSuccess(true);
      setTimeout(() => setUpgradeSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">System Settings</h1>
          <p className="text-sm text-zinc-500">Configure global restaurant settings, tax matrices, light-dark features, and subscription plans.</p>
        </div>
      </div>

      {/* Grid: Forms & Live Receipt Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Columns (SaaS Config Center) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* SaaS Horizontal Sub-navigation Switcher */}
          <div className="flex overflow-x-auto gap-2 bg-zinc-950/80 p-1.5 rounded-xl border border-zinc-800 scrollbar-none">
            <button 
              onClick={() => setActiveConfigTab('info')}
              className={`flex items-center space-x-2 px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all shrink-0
                ${activeConfigTab === 'info' 
                  ? 'bg-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.3)]' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'}`}
            >
              <Settings className="h-3.5 w-3.5" />
              <span>Restaurant Info</span>
            </button>

            <button 
              onClick={() => setActiveConfigTab('branches')}
              className={`flex items-center space-x-2 px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all shrink-0
                ${activeConfigTab === 'branches' 
                  ? 'bg-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.3)]' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'}`}
            >
              <Building2 className="h-3.5 w-3.5" />
              <span>Branches</span>
            </button>

            <button 
              onClick={() => setActiveConfigTab('tax')}
              className={`flex items-center space-x-2 px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all shrink-0
                ${activeConfigTab === 'tax' 
                  ? 'bg-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.3)]' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'}`}
            >
              <Percent className="h-3.5 w-3.5" />
              <span>Tax & Receipt</span>
            </button>

            <button 
              onClick={() => setActiveConfigTab('theme')}
              className={`flex items-center space-x-2 px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all shrink-0
                ${activeConfigTab === 'theme' 
                  ? 'bg-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.3)]' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'}`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Theme Override</span>
            </button>

            <button 
              onClick={() => setActiveConfigTab('notifications')}
              className={`flex items-center space-x-2 px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all shrink-0
                ${activeConfigTab === 'notifications' 
                  ? 'bg-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.3)]' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'}`}
            >
              <Bell className="h-3.5 w-3.5" />
              <span>Buzzer Alerts</span>
            </button>

            <button 
              onClick={() => setActiveConfigTab('subscription')}
              className={`flex items-center space-x-2 px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all shrink-0
                ${activeConfigTab === 'subscription' 
                  ? 'bg-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.3)]' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'}`}
            >
              <CreditCard className="h-3.5 w-3.5" />
              <span>SaaS Subscription</span>
            </button>
          </div>

          {/* Config form workspace wrapper */}
          <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-6 shadow-2xl relative overflow-hidden">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeConfigTab}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.15 }}
              >
                {/* ======================= RESTAURANT INFO ======================= */}
                {activeConfigTab === 'info' && (
                  <form onSubmit={handleSave} className="space-y-6">
                    <div className="border-b border-zinc-800 pb-3 flex justify-between items-center">
                      <div>
                        <h2 className="text-base font-bold text-white">Restaurant Profile Credentials</h2>
                        <p className="text-xs text-zinc-500">Configure global restaurant names and visual branding details.</p>
                      </div>
                      <span className="text-[10px] text-zinc-500 font-mono">Store UUID: 2cb88586-restro</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                      {/* Logo Uploader */}
                      <div className="space-y-3">
                        <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider">Restaurant Brand Logo</label>
                        <div className="flex flex-col items-center p-4 bg-zinc-950/80 rounded-xl border border-zinc-850 space-y-3">
                          <img src={logoUrl} alt="Store logo" className="h-16 w-16 rounded-full object-cover border border-zinc-800 shadow-[0_0_15px_rgba(0,0,0,0.3)]" />
                          <button
                            type="button"
                            onClick={handleLogoUpload}
                            disabled={logoUploading}
                            className="text-[10px] font-bold text-orange-500 hover:text-orange-400 border border-orange-500/20 px-3 py-1.5 rounded bg-orange-500/5 hover:bg-orange-500/10 transition-all disabled:opacity-50"
                          >
                            {logoUploading ? 'Uploading...' : 'Change Logo'}
                          </button>

                          {logoUploading && (
                            <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-orange-50 h-full transition-all duration-150" style={{ width: `${logoProgress}%` }} />
                            </div>
                          )}
                        </div>
                      </div>

                      {/* General Profile fields */}
                      <div className="md:col-span-2 space-y-4">
                        <div>
                          <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-2">Restaurant Name</label>
                          <input 
                            type="text" 
                            value={settings.restaurantName}
                            onChange={e => setSettings((prev: any) => ({ ...prev, restaurantName: e.target.value }))}
                            className="w-full rounded-lg border border-zinc-800 bg-zinc-950/60 px-3.5 py-2 text-xs text-white outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-2">Global Currency</label>
                            <select
                              value={settings.currency}
                              onChange={e => setSettings((prev: any) => ({ ...prev, currency: e.target.value }))}
                              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-300 outline-hidden focus:border-orange-500"
                            >
                              <option value="USD">USD ($)</option>
                              <option value="EUR">EUR (€)</option>
                              <option value="GBP">GBP (£)</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-2">Store Contact Phone</label>
                            <input 
                              type="text" 
                              value={settings.phone}
                              onChange={e => setSettings((prev: any) => ({ ...prev, phone: e.target.value }))}
                              className="w-full rounded-lg border border-zinc-800 bg-zinc-950/60 px-3.5 py-2 text-xs text-white outline-hidden focus:border-orange-500"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-2">Physical HQ Address</label>
                          <input 
                            type="text" 
                            value={settings.address}
                            onChange={e => setSettings((prev: any) => ({ ...prev, address: e.target.value }))}
                            className="w-full rounded-lg border border-zinc-800 bg-zinc-950/60 px-3.5 py-2 text-xs text-white outline-hidden focus:border-orange-500"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-zinc-850 flex justify-end">
                      <button 
                        type="submit"
                        className="flex items-center space-x-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 px-4 py-2 text-xs font-bold text-white transition-all shadow-lg shadow-orange-500/10"
                      >
                        {saveSuccess ? (
                          <>
                            <Check className="h-4 w-4" />
                            <span>Configuration Saved!</span>
                          </>
                        ) : (
                          <>
                            <Save className="h-4 w-4" />
                            <span>Save Profile Info</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}

                {/* ======================= BRANCH SETTINGS ======================= */}
                {activeConfigTab === 'branches' && (
                  <div className="space-y-6">
                    <div className="border-b border-zinc-800 pb-3 flex justify-between items-center">
                      <div>
                        <h2 className="text-base font-bold text-white">Multi-Location Branch Settings</h2>
                        <p className="text-xs text-zinc-500">Configure distinct outlet addresses, phone routers, and local availability.</p>
                      </div>
                      <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-0.5 rounded-md">
                        {branches.filter(b => b.isActive).length} active branches
                      </span>
                    </div>

                    {/* Notification Alert for Branch Synced */}
                    <AnimatePresence>
                      {branchAlert && (
                        <motion.div 
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="bg-emerald-950/30 text-emerald-400 border border-emerald-500/25 p-3 rounded-lg text-xs font-bold flex items-center"
                        >
                          <Check className="h-4 w-4 mr-2" />
                          <span>Branch location synchronized and mapped successfully in global database!</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Branches List */}
                    <div className="space-y-3">
                      {branches.map(br => (
                        <div 
                          key={br.id}
                          className={`rounded-xl border p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all
                            ${br.isActive ? 'border-zinc-800 bg-zinc-950/40' : 'border-zinc-900 bg-zinc-900/10 opacity-60'}`}
                        >
                          <div className="space-y-1">
                            <h4 className="text-xs font-bold text-white flex items-center">
                              <Building2 className="h-3.5 w-3.5 mr-1.5 text-orange-500" />
                              {br.name}
                            </h4>
                            <div className="flex flex-wrap items-center gap-x-3 text-[10px] text-zinc-500 font-sans">
                              <span className="flex items-center"><MapPin className="h-3 w-3 mr-1" /> {br.location}</span>
                              <span className="flex items-center"><Phone className="h-3 w-3 mr-1" /> {br.phone}</span>
                            </div>
                          </div>

                          <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
                            {/* Branch Active Switch */}
                            <button
                              onClick={() => toggleBranch(br.id)}
                              type="button"
                              className={`relative w-8 h-4 rounded-full transition-colors duration-200 outline-hidden
                                ${br.isActive ? 'bg-orange-500' : 'bg-zinc-800'}`}
                            >
                              <span 
                                className={`absolute top-0.5 left-0.5 bg-white w-3 h-3 rounded-full shadow-xs transition-transform duration-200
                                  ${br.isActive ? 'translate-x-4' : 'translate-x-0'}`}
                              />
                            </button>

                            {/* Delete Branch */}
                            <button 
                              onClick={() => deleteBranch(br.id)}
                              type="button"
                              className="p-1.5 rounded-lg border border-zinc-850 hover:bg-rose-500/10 hover:border-rose-500/20 text-zinc-500 hover:text-rose-400 transition-colors"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Add Branch Inline Form */}
                    <form onSubmit={handleAddBranch} className="bg-zinc-950/80 border border-zinc-850 rounded-xl p-4 space-y-4">
                      <h4 className="text-xs font-black uppercase text-zinc-400 tracking-wider">Register New Location Outlet</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          required
                          value={newBranchName}
                          onChange={e => setNewBranchName(e.target.value)}
                          placeholder="Branch Name (e.g. Westside Cafe)"
                          className="rounded-lg border border-zinc-850 bg-zinc-900 py-1.5 px-3 text-xs text-white placeholder-zinc-500 outline-hidden focus:border-orange-500"
                        />
                        <input
                          type="text"
                          required
                          value={newBranchLocation}
                          onChange={e => setNewBranchLocation(e.target.value)}
                          placeholder="Physical Address"
                          className="rounded-lg border border-zinc-850 bg-zinc-900 py-1.5 px-3 text-xs text-white placeholder-zinc-500 outline-hidden focus:border-orange-500"
                        />
                        <input
                          type="text"
                          value={newBranchPhone}
                          onChange={e => setNewBranchPhone(e.target.value)}
                          placeholder="Branch Phone Number"
                          className="rounded-lg border border-zinc-850 bg-zinc-900 py-1.5 px-3 text-xs text-white placeholder-zinc-500 outline-hidden focus:border-orange-500"
                        />
                      </div>
                      <div className="flex justify-end pt-1">
                        <button
                          type="submit"
                          className="flex items-center space-x-1 px-3.5 py-1.5 rounded bg-orange-500 hover:bg-orange-600 text-[10px] font-black uppercase text-white shadow-md shadow-orange-500/10 transition-all"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Link Outlet Location</span>
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* ======================= TAX & RECEIPTS ======================= */}
                {activeConfigTab === 'tax' && (
                  <form onSubmit={handleSave} className="space-y-6">
                    <div className="border-b border-zinc-800 pb-3 flex justify-between items-center">
                      <div>
                        <h2 className="text-base font-bold text-white">VAT Taxes & Receipt Headers</h2>
                        <p className="text-xs text-zinc-500">Configure global tax rates, defaults gratuity values, and thermal receipt outputs.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Taxes */}
                      <div>
                        <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-2">Sales Tax VAT (%)</label>
                        <input 
                          type="number" 
                          step="0.01"
                          value={settings.taxRate}
                          onChange={e => setSettings((prev: any) => ({ ...prev, taxRate: Number(e.target.value) }))}
                          className="w-full rounded-lg border border-zinc-800 bg-zinc-950/60 px-3.5 py-2 text-xs text-white outline-hidden focus:border-orange-500"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-2">Default Service Fee (%)</label>
                        <input 
                          type="number" 
                          step="0.01"
                          value={settings.serviceFee}
                          onChange={e => setSettings((prev: any) => ({ ...prev, serviceFee: Number(e.target.value) }))}
                          className="w-full rounded-lg border border-zinc-800 bg-zinc-950/60 px-3.5 py-2 text-xs text-white outline-hidden focus:border-orange-500"
                        />
                      </div>

                      {/* Header and Footers */}
                      <div className="sm:col-span-2 border-t border-zinc-850 pt-5 space-y-4">
                        <div>
                          <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-2">Thermal Receipt Welcome Header</label>
                          <input 
                            type="text" 
                            value={settings.receiptHeader}
                            onChange={e => setSettings((prev: any) => ({ ...prev, receiptHeader: e.target.value }))}
                            className="w-full rounded-lg border border-zinc-800 bg-zinc-950/60 px-3.5 py-2 text-xs text-white outline-hidden focus:border-orange-500"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-2">Thermal Receipt Goodbye Footer</label>
                          <textarea 
                            value={settings.receiptFooter}
                            onChange={e => setSettings((prev: any) => ({ ...prev, receiptFooter: e.target.value }))}
                            rows={3}
                            maxLength={160}
                            className="w-full rounded-lg border border-zinc-800 bg-zinc-950/60 px-3.5 py-2 text-xs text-white outline-hidden focus:border-orange-500 resize-none font-sans"
                          />
                          <span className="text-[10px] text-zinc-500 italic mt-1 block">Maximum 160 characters. Renders at the bottom of the bill.</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-zinc-850 flex justify-end">
                      <button 
                        type="submit"
                        className="flex items-center space-x-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 px-4 py-2 text-xs font-bold text-white transition-all shadow-lg shadow-orange-500/10"
                      >
                        {saveSuccess ? (
                          <>
                            <Check className="h-4 w-4" />
                            <span>Taxes Saved!</span>
                          </>
                        ) : (
                          <>
                            <Save className="h-4 w-4" />
                            <span>Save Tax Settings</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}

                {/* ======================= THEME SETTINGS ======================= */}
                {activeConfigTab === 'theme' && (
                  <form onSubmit={handleSave} className="space-y-6">
                    <div className="border-b border-zinc-800 pb-3 flex justify-between items-center">
                      <div>
                        <h2 className="text-base font-bold text-white">Visual Customization Overrides</h2>
                        <p className="text-xs text-zinc-500">Customize dashboard accent styles, typography, and card border radiuses.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Theme colors accent */}
                      <div className="space-y-2">
                        <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider">Brand Theme Accent Color</label>
                        <div className="grid grid-cols-4 gap-2.5">
                          {(['orange', 'ruby', 'emerald', 'indigo'] as const).map(color => (
                            <button
                              key={color}
                              type="button"
                              onClick={() => setSelectedTheme(color)}
                              className={`h-11 rounded-lg border-2 flex items-center justify-center transition-all capitalize text-[10px] font-black
                                ${color === 'orange' ? 'bg-orange-500/10 text-orange-400 border-orange-500/30' : ''}
                                ${color === 'ruby' ? 'bg-rose-500/10 text-rose-400 border-rose-500/30' : ''}
                                ${color === 'emerald' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : ''}
                                ${color === 'indigo' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30' : ''}
                                ${selectedTheme === color ? 'ring-2 ring-white scale-95 border-transparent shadow-lg' : 'hover:scale-105'}`}
                            >
                              {color}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Typography */}
                      <div>
                        <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-2">Corporate Typography Font</label>
                        <select 
                          value={typography}
                          onChange={e => setTypography(e.target.value as any)}
                          className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-300 outline-hidden focus:border-orange-500"
                        >
                          <option value="Outfit">Outfit (Gourmet Accent - Default)</option>
                          <option value="Inter">Inter (High-Density Corporate)</option>
                          <option value="Playfair">Playfair Display (Premium Fine-Dining)</option>
                        </select>
                      </div>

                      {/* Border roundness slider */}
                      <div className="sm:col-span-2 border-t border-zinc-850 pt-5 space-y-3">
                        <div className="flex justify-between items-center">
                          <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider">UI Component Roundness (Radius)</label>
                          <span className="text-xs font-mono font-bold text-orange-500">{borderRoundness}px</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="20"
                          value={borderRoundness}
                          onChange={e => setBorderRoundness(Number(e.target.value))}
                          className="w-full h-1 bg-zinc-850 rounded-lg appearance-none cursor-pointer accent-orange-500"
                        />
                        <div className="flex justify-between text-[9px] text-zinc-500 font-bold uppercase font-mono">
                          <span>0px (Retro Square)</span>
                          <span>8px (Growth Plus - Default)</span>
                          <span>20px (Organic Pill)</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-zinc-850 flex justify-end">
                      <button 
                        type="submit"
                        className="flex items-center space-x-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 px-4 py-2 text-xs font-bold text-white transition-all shadow-lg shadow-orange-500/10"
                      >
                        {saveSuccess ? (
                          <>
                            <Check className="h-4 w-4" />
                            <span>Theme Applied!</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-4 w-4 animate-pulse" />
                            <span>Save Theme Overrides</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}

                {/* ======================= BUZZER ALERTS & NOTIFICATIONS ======================= */}
                {activeConfigTab === 'notifications' && (
                  <div className="space-y-6">
                    <div className="border-b border-zinc-800 pb-3 flex justify-between items-center">
                      <div>
                        <h2 className="text-base font-bold text-white">Buzzer Webhooks & Sound Triggers</h2>
                        <p className="text-xs text-zinc-500">Configure pager buzzers, low-stock sound alerts, and ledgers notifications.</p>
                      </div>
                    </div>

                    {/* Test Sound Notification representation */}
                    <AnimatePresence>
                      {testBuzzerTriggered && (
                        <motion.div 
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="bg-orange-950/30 text-orange-400 border border-orange-500/20 p-3 rounded-lg text-xs font-bold flex items-center justify-between"
                        >
                          <span className="flex items-center">
                            <Volume2 className="h-4.5 w-4.5 mr-2 text-orange-500 animate-bounce" />
                            🔊 🚨 <span className="font-mono text-[10px] ml-1 bg-orange-500/15 px-1 py-0.5 rounded text-white">[BEEEEP BEEEEP]</span> Thermal Printer Pager Dispatch simulated successfully!
                          </span>
                          <span className="text-[10px] text-zinc-500 italic">Volume: High</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Settings Toggles */}
                    <div className="space-y-3">
                      <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-4 flex justify-between items-center">
                        <div className="space-y-0.5">
                          <h4 className="text-xs font-bold text-white">Buzz thermal printer on incoming orders</h4>
                          <p className="text-[10px] text-zinc-500">Automatically dispatches buzzer triggers to POS paper spools.</p>
                        </div>
                        <button
                          onClick={() => setNotifyBuzzer(!notifyBuzzer)}
                          type="button"
                          className={`relative w-8 h-4 rounded-full transition-colors duration-200 outline-hidden
                            ${notifyBuzzer ? 'bg-orange-500' : 'bg-zinc-800'}`}
                        >
                          <span className={`absolute top-0.5 left-0.5 bg-white w-3 h-3 rounded-full transition-transform duration-200 ${notifyBuzzer ? 'translate-x-4' : 'translate-x-0'}`} />
                        </button>
                      </div>

                      <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-4 flex justify-between items-center">
                        <div className="space-y-0.5">
                          <h4 className="text-xs font-bold text-white">Email daily operations ledger reports to owners</h4>
                          <p className="text-[10px] text-zinc-500">Automate end-of-day general ledger exports to executive mail servers.</p>
                        </div>
                        <button
                          onClick={() => setNotifyDailyReports(!notifyDailyReports)}
                          type="button"
                          className={`relative w-8 h-4 rounded-full transition-colors duration-200 outline-hidden
                            ${notifyDailyReports ? 'bg-orange-500' : 'bg-zinc-800'}`}
                        >
                          <span className={`absolute top-0.5 left-0.5 bg-white w-3 h-3 rounded-full transition-transform duration-200 ${notifyDailyReports ? 'translate-x-4' : 'translate-x-0'}`} />
                        </button>
                      </div>

                      <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-4 flex justify-between items-center">
                        <div className="space-y-0.5">
                          <h4 className="text-xs font-bold text-white">Siren overlay when ingredients hit warning limits</h4>
                          <p className="text-[10px] text-zinc-500">Flash full-screen warning panels inside the ERP inventory console.</p>
                        </div>
                        <button
                          onClick={() => setNotifySirenAlert(!notifySirenAlert)}
                          type="button"
                          className={`relative w-8 h-4 rounded-full transition-colors duration-200 outline-hidden
                            ${notifySirenAlert ? 'bg-orange-500' : 'bg-zinc-800'}`}
                        >
                          <span className={`absolute top-0.5 left-0.5 bg-white w-3 h-3 rounded-full transition-transform duration-200 ${notifySirenAlert ? 'translate-x-4' : 'translate-x-0'}`} />
                        </button>
                      </div>

                      <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-4 flex justify-between items-center">
                        <div className="space-y-0.5">
                          <h4 className="text-xs font-bold text-white">SMS alerts for VIP customer dine-in reservation</h4>
                          <p className="text-[10px] text-zinc-500">Send direct pager SMS buzzes when Gold Tier VIP patrons check-in.</p>
                        </div>
                        <button
                          onClick={() => setNotifyVipSms(!notifyVipSms)}
                          type="button"
                          className={`relative w-8 h-4 rounded-full transition-colors duration-200 outline-hidden
                            ${notifyVipSms ? 'bg-orange-500' : 'bg-zinc-800'}`}
                        >
                          <span className={`absolute top-0.5 left-0.5 bg-white w-3 h-3 rounded-full transition-transform duration-200 ${notifyVipSms ? 'translate-x-4' : 'translate-x-0'}`} />
                        </button>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-zinc-850 flex justify-end space-x-3">
                      <button
                        type="button"
                        onClick={triggerTestBuzzer}
                        className="inline-flex items-center space-x-1.5 rounded-lg border border-zinc-800 bg-zinc-950 hover:bg-zinc-900 text-xs font-bold text-zinc-300 px-4 py-2 transition-all"
                      >
                        <Volume2 className="h-4 w-4 text-zinc-500" />
                        <span>Test Thermal Pager Sound</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* ======================= SAAS SUBSCRIPTION PLANS ======================= */}
                {activeConfigTab === 'subscription' && (
                  <div className="space-y-6">
                    <div className="border-b border-zinc-800 pb-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <h2 className="text-base font-bold text-white">SaaS Billing & Plan Matrix</h2>
                        <p className="text-xs text-zinc-500">Modify billing schedules, obtain API keys, and review plan ceilings.</p>
                      </div>
                      <div className="flex items-center space-x-2 bg-zinc-950/80 border border-zinc-800 px-3 py-1 rounded-md text-[10px] font-bold">
                        <span className="text-zinc-500">Active Tier:</span>
                        <span className="text-orange-500 font-black uppercase">{currentPlan} Plan</span>
                      </div>
                    </div>

                    {/* Subscription billing success alert */}
                    <AnimatePresence>
                      {upgradeSuccess && (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          className="bg-gradient-to-r from-orange-500 to-amber-500 text-white p-4 rounded-xl text-xs font-bold flex items-center shadow-lg shadow-orange-500/20"
                        >
                          <Award className="h-5 w-5 mr-2 animate-bounce" />
                          <span>Congratulations! Your SaaS plan has been synced. Enjoy comprehensive multi-location matrices and offline database cache syncing immediately!</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Billing upgrade prompt/banner */}
                    {currentPlan !== 'Enterprise' && (
                      <div className="rounded-xl border border-orange-500/20 bg-orange-500/5 p-4 flex items-start gap-3 shadow-[inset_0_0_20px_rgba(249,115,22,0.02)]">
                        <ShieldAlert className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <h4 className="text-xs font-bold text-white">Upgrade Prompt: Expand your restaurant network globally</h4>
                          <p className="text-[10px] text-zinc-400 leading-relaxed font-sans font-medium">
                            Running more than 3 locations? Upgrade to <span className="text-orange-400 font-bold">Enterprise Prime</span> to unlock infinite location routing, automated chef pagers, custom webhook syncing, and priority 24/7 account management. Get 2 months free with annual billing!
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Billing plan cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
                      {/* Bistro Lite */}
                      <div className={`rounded-xl border p-5 flex flex-col justify-between transition-all
                        ${currentPlan === 'Lite' ? 'border-orange-500 bg-zinc-900/40 ring-1 ring-orange-500' : 'border-zinc-800 bg-zinc-950/20 hover:border-zinc-700'}`}>
                        <div>
                          <div className="flex justify-between items-center mb-4">
                            <span className="text-[10px] font-black uppercase text-zinc-500 tracking-wider font-bold">Bistro Lite</span>
                            {currentPlan === 'Lite' && <span className="text-[8px] bg-orange-500/10 text-orange-400 px-1.5 py-0.5 rounded-md font-bold">Active</span>}
                          </div>
                          
                          <div className="flex items-baseline space-x-1 mb-4">
                            <span className="text-2xl font-black text-white font-mono">$29</span>
                            <span className="text-[10px] text-zinc-500">/ month</span>
                          </div>

                          <ul className="space-y-2.5 text-[10px] text-zinc-400 font-sans border-t border-zinc-900 pt-4">
                            <li className="flex items-center"><Check className="h-3.5 w-3.5 mr-1.5 text-emerald-400 shrink-0" /> Basic POS Checkout</li>
                            <li className="flex items-center"><Check className="h-3.5 w-3.5 mr-1.5 text-emerald-400 shrink-0" /> 1 Location outlet</li>
                            <li className="flex items-center"><Check className="h-3.5 w-3.5 mr-1.5 text-emerald-400 shrink-0" /> 200 orders / month limit</li>
                            <li className="flex items-center text-zinc-650"><Check className="h-3.5 w-3.5 mr-1.5 text-zinc-800 shrink-0" /> No AI Marketing features</li>
                            <li className="flex items-center text-zinc-650"><Check className="h-3.5 w-3.5 mr-1.5 text-zinc-800 shrink-0" /> No Recipe Management ERP</li>
                          </ul>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleUpgrade('Lite')}
                          disabled={upgradeLoading || currentPlan === 'Lite'}
                          className={`mt-6 w-full py-2 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all
                            ${currentPlan === 'Lite' 
                              ? 'bg-zinc-900 text-zinc-500 border border-zinc-850 cursor-default' 
                              : 'bg-zinc-950 border border-zinc-800 text-zinc-400 hover:bg-zinc-900 hover:text-white'}`}
                        >
                          {currentPlan === 'Lite' ? 'Current Tier' : 'Downgrade to Lite'}
                        </button>
                      </div>

                      {/* Growth Plus */}
                      <div className={`rounded-xl border p-5 flex flex-col justify-between transition-all relative overflow-hidden
                        ${currentPlan === 'Growth' ? 'border-orange-500 bg-zinc-900/40 ring-1 ring-orange-500' : 'border-zinc-800 bg-zinc-950/20 hover:border-zinc-700'}`}>
                        {/* Glow effect */}
                        <div className="absolute -right-12 -top-12 h-20 w-20 rounded-full bg-orange-500/10 blur-xl" />
                        
                        <div>
                          <div className="flex justify-between items-center mb-4">
                            <span className="text-[10px] font-black uppercase text-orange-500 tracking-wider font-bold">Growth Plus</span>
                            {currentPlan === 'Growth' && <span className="text-[8px] bg-orange-500 text-white px-2 py-0.5 rounded-full font-bold shadow-[0_0_10px_rgba(249,115,22,0.4)]">Active Plan</span>}
                          </div>
                          
                          <div className="flex items-baseline space-x-1 mb-4">
                            <span className="text-2xl font-black text-white font-mono">$79</span>
                            <span className="text-[10px] text-zinc-500">/ month</span>
                          </div>

                          <ul className="space-y-2.5 text-[10px] text-zinc-400 font-sans border-t border-zinc-900 pt-4">
                            <li className="flex items-center"><Check className="h-3.5 w-3.5 mr-1.5 text-emerald-400 shrink-0" /> Infinite POS checkouts</li>
                            <li className="flex items-center"><Check className="h-3.5 w-3.5 mr-1.5 text-emerald-400 shrink-0" /> Up to 3 Branch outlets</li>
                            <li className="flex items-center"><Check className="h-3.5 w-3.5 mr-1.5 text-emerald-400 shrink-0" /> Complete Recipe ERP Console</li>
                            <li className="flex items-center"><Check className="h-3.5 w-3.5 mr-1.5 text-emerald-400 shrink-0" /> CRM Loyalty points increments</li>
                            <li className="flex items-center"><Check className="h-3.5 w-3.5 mr-1.5 text-emerald-400 shrink-0" /> AI Marketing Command Console</li>
                          </ul>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleUpgrade('Growth')}
                          disabled={upgradeLoading || currentPlan === 'Growth'}
                          className={`mt-6 w-full py-2 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all
                            ${currentPlan === 'Growth' 
                              ? 'bg-zinc-900 text-zinc-500 border border-zinc-850 cursor-default' 
                              : 'bg-orange-500 text-white hover:bg-orange-600 shadow-md shadow-orange-500/10'}`}
                        >
                          {currentPlan === 'Growth' ? 'Current Tier' : 'Select Growth'}
                        </button>
                      </div>

                      {/* Enterprise Prime */}
                      <div className={`rounded-xl border p-5 flex flex-col justify-between transition-all relative overflow-hidden
                        ${currentPlan === 'Enterprise' ? 'border-orange-500 bg-zinc-900/40 ring-1 ring-orange-500' : 'border-zinc-800 bg-zinc-950/20 hover:border-orange-500/40'}`}>
                        {/* Glow effect */}
                        <div className="absolute -right-12 -top-12 h-20 w-20 rounded-full bg-amber-500/10 blur-xl" />

                        <div>
                          <div className="flex justify-between items-center mb-4">
                            <span className="text-[10px] font-black uppercase text-amber-400 tracking-wider flex items-center font-bold">
                              <Award className="h-3.5 w-3.5 mr-1 animate-pulse" /> Enterprise Prime
                            </span>
                            {currentPlan === 'Enterprise' && <span className="text-[8px] bg-amber-500 text-white px-2 py-0.5 rounded-full font-bold shadow-[0_0_10px_rgba(245,158,11,0.4)]">Active Plan</span>}
                          </div>
                          
                          <div className="flex items-baseline space-x-1 mb-4">
                            <span className="text-2xl font-black text-white font-mono">$199</span>
                            <span className="text-[10px] text-zinc-500">/ month</span>
                          </div>

                          <ul className="space-y-2.5 text-[10px] text-zinc-400 font-sans border-t border-zinc-900 pt-4">
                            <li className="flex items-center font-bold text-white"><Check className="h-3.5 w-3.5 mr-1.5 text-amber-400 shrink-0" /> Infinite Branch outlets</li>
                            <li className="flex items-center"><Check className="h-3.5 w-3.5 mr-1.5 text-emerald-400 shrink-0" /> Custom API Access Tokens</li>
                            <li className="flex items-center"><Check className="h-3.5 w-3.5 mr-1.5 text-emerald-400 shrink-0" /> Automated Chef Pager Webhooks</li>
                            <li className="flex items-center"><Check className="h-3.5 w-3.5 mr-1.5 text-emerald-400 shrink-0" /> 24/7 dedicated SaaS manager</li>
                            <li className="flex items-center"><Check className="h-3.5 w-3.5 mr-1.5 text-emerald-400 shrink-0" /> Offline local database caching</li>
                          </ul>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleUpgrade('Enterprise')}
                          disabled={upgradeLoading || currentPlan === 'Enterprise'}
                          className={`mt-6 w-full py-2 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all
                            ${upgradeLoading ? 'bg-zinc-900 cursor-default' : currentPlan === 'Enterprise' ? 'bg-zinc-900 text-zinc-500 border border-zinc-850 cursor-default' : 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-lg shadow-orange-500/10'}`}
                        >
                          {upgradeLoading ? 'Processing Checkout...' : currentPlan === 'Enterprise' ? 'Current Tier' : 'Upgrade to Enterprise'}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Column: Receipt Live Preview (Highly Synergized & interactive) */}
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase text-zinc-500 tracking-widest flex items-center gap-1.5">
            <Receipt className="h-4.5 w-4.5 text-zinc-500" />
            <span>Thermal Receipt Live Preview</span>
          </h3>

          <div className="flex justify-center bg-zinc-950 p-6 rounded-xl border border-zinc-800">
            {/* thermal invoice card */}
            <div className="w-72 bg-white dark:bg-zinc-900 border border-zinc-200 rounded-sm shadow-xl p-5 font-mono text-zinc-800 dark:text-zinc-300 text-xs select-none">
              <div className="text-center space-y-1">
                <Coffee className="h-6 w-6 text-zinc-500 mx-auto" />
                <h4 className="font-black uppercase tracking-wider text-sm text-zinc-900 dark:text-white leading-tight">
                  {settings.restaurantName || 'BISTRO'}
                </h4>
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest">{settings.receiptHeader || 'Welcome'}</p>
                
                <div className="flex justify-center items-center gap-1 text-[9px] text-zinc-400 mt-1 font-sans">
                  <MapPin className="h-3 w-3" />
                  <span>{settings.address || 'Address'}</span>
                </div>
                <div className="flex justify-center items-center gap-1 text-[9px] text-zinc-400 font-sans">
                  <Phone className="h-3 w-3" />
                  <span>{settings.phone || 'Phone'}</span>
                </div>
              </div>

              {/* invoice details line */}
              <div className="border-t border-dashed border-zinc-200 dark:border-zinc-800 my-4 pt-3 space-y-1 text-[9px] text-zinc-500">
                <div className="flex justify-between">
                  <span>DATE: 2026-05-22</span>
                  <span>TIME: 11:36 AM</span>
                </div>
                <div className="flex justify-between">
                  <span>TABLE: Table 4</span>
                  <span>CLERK: Samantha</span>
                </div>
                <div className="flex justify-between">
                  <span>TRANSACTION: #ORD-1042</span>
                  <span>MODE: CREDIT CARD</span>
                </div>
              </div>

              {/* Items */}
              <div className="border-t border-dashed border-zinc-200 dark:border-zinc-800 my-4 pt-3 space-y-1.5">
                <div className="flex justify-between font-bold text-zinc-850 dark:text-zinc-100 text-[10px]">
                  <span>ITEM</span>
                  <span>QTY</span>
                  <span>PRICE</span>
                </div>
                <div className="flex justify-between text-[9px] text-zinc-650 dark:text-zinc-400">
                  <span>Wagyu Signature Burger</span>
                  <span>2</span>
                  <span>$57.00</span>
                </div>
                <div className="flex justify-between text-[9px] text-zinc-650 dark:text-zinc-400">
                  <span>Truffle Parmesan Fries</span>
                  <span>1</span>
                  <span>$14.50</span>
                </div>
                <div className="flex justify-between text-[9px] text-zinc-650 dark:text-zinc-400">
                  <span>Smoked Bourbon Old Fashioned</span>
                  <span>2</span>
                  <span>$32.00</span>
                </div>
              </div>

              {/* Totals */}
              <div className="border-t border-dashed border-zinc-200 dark:border-zinc-800 my-4 pt-3 space-y-1.5 text-[9px] text-zinc-650 dark:text-zinc-400">
                <div className="flex justify-between">
                  <span>SUBTOTAL</span>
                  <span>$103.50</span>
                </div>
                <div className="flex justify-between">
                  <span>TAX ({settings.taxRate}%)</span>
                  <span>${(103.5 * settings.taxRate / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>SERVICE ({settings.serviceFee}%)</span>
                  <span>${(103.5 * settings.serviceFee / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-xs border-t border-zinc-150 dark:border-zinc-800 pt-2 text-zinc-900 dark:text-white">
                  <span>GRAND TOTAL</span>
                  <span>${(103.5 * (1 + settings.taxRate/100 + settings.serviceFee/100)).toFixed(2)}</span>
                </div>
              </div>

              {/* Footer barcode */}
              <div className="text-center mt-6 pt-4 border-t border-dashed border-zinc-200 dark:border-zinc-800 space-y-3">
                <p className="text-[9px] text-zinc-500 uppercase max-w-[200px] mx-auto leading-relaxed select-text font-sans">
                  {settings.receiptFooter || 'Thank you!'}
                </p>
                
                {/* Visual barcodes lines */}
                <div className="h-8 w-44 mx-auto flex items-center gap-0.5 justify-center bg-zinc-50 dark:bg-zinc-800 p-1 opacity-70">
                  {[3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5, 8, 9, 7, 9, 3, 2, 3, 8, 4, 6, 2, 6].map((w, idx) => (
                    <div key={idx} className="h-full bg-black dark:bg-zinc-400" style={{ width: `${w * 0.4 + 1}px` }} />
                  ))}
                </div>
                <p className="text-[8px] text-zinc-400 font-sans tracking-widest mt-1">MAX-1042-2026-RESTRO</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
