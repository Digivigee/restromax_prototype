'use client';

import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Users, 
  TrendingUp, 
  Activity, 
  ShieldAlert, 
  Layers, 
  CheckCircle, 
  Plus, 
  Phone, 
  DollarSign, 
  Check, 
  Server,
  Network
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  manager: string;
  activeOrders: number;
  occupancyRate: number;
  monthlyRevenue: number;
  status: 'active' | 'maintenance' | 'closed';
  ping: number;
}

export default function BranchesTab() {
  const [branches, setBranches] = useState<Branch[]>([
    {
      id: 'br-1',
      name: 'Downtown Bistro (HQ)',
      address: '104 Pine Avenue, Downtown Cluster 1',
      phone: '+1 (555) 890-4822',
      manager: 'Samantha Collins',
      activeOrders: 12,
      occupancyRate: 72,
      monthlyRevenue: 148650,
      status: 'active',
      ping: 12
    },
    {
      id: 'br-2',
      name: 'Uptown Lounge & Cocktail Bar',
      address: '509 Broadway St, North District',
      phone: '+1 (555) 302-9901',
      manager: 'Chef Jean-Luc',
      activeOrders: 5,
      occupancyRate: 48,
      monthlyRevenue: 68200,
      status: 'active',
      ping: 16
    },
    {
      id: 'br-3',
      name: 'Westside Cafe & Artisan Bakery',
      address: '88 Lakeview Dr, Waterfront Block',
      phone: '+1 (555) 412-8877',
      manager: 'Sarah Jenkins',
      activeOrders: 2,
      occupancyRate: 25,
      monthlyRevenue: 31800,
      status: 'active',
      ping: 19
    }
  ]);

  const [isPatching, setIsPatching] = useState(false);
  const [patchLog, setPatchLog] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states
  const [newBranchName, setNewBranchName] = useState('');
  const [newBranchAddress, setNewBranchAddress] = useState('');
  const [newBranchPhone, setNewBranchPhone] = useState('');
  const [newBranchManager, setNewBranchManager] = useState('');

  const triggerBranchPatch = () => {
    setIsPatching(true);
    setPatchLog([]);
    const logs = [
      "Establishing secure SSL handshake with remote nodes...",
      "Downtown HQ handshake: OK (200)",
      "Uptown Lounge handshake: OK (200)",
      "Westside Cafe handshake: OK (200)",
      "Syncing schemas and relational tables...",
      "Injecting database migration file `v2.4.1_optimize_indexes.sql`...",
      "Compacting B-tree database tables on all branch servers...",
      "Invalidating central memory cache nodes...",
      "Hot-patch deployment successful! All 3 branch servers are synchronized."
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setPatchLog(prev => [...prev, log]);
        if (index === logs.length - 1) {
          setIsPatching(false);
        }
      }, (index + 1) * 600);
    });
  };

  const handleAddBranch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBranchName || !newBranchAddress) return;

    const newBranch: Branch = {
      id: `br-${Date.now()}`,
      name: newBranchName,
      address: newBranchAddress,
      phone: newBranchPhone || '+1 (555) 000-0000',
      manager: newBranchManager || 'Unassigned',
      activeOrders: 0,
      occupancyRate: 0,
      monthlyRevenue: 0,
      status: 'active',
      ping: Math.floor(Math.random() * 15) + 10
    };

    setBranches(prev => [...prev, newBranch]);
    setIsModalOpen(false);

    // Reset Form
    setNewBranchName('');
    setNewBranchAddress('');
    setNewBranchPhone('');
    setNewBranchManager('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header telemetry blocks */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-100 dark:border-zinc-900 pb-5">
        <div>
          <h2 className="text-xl font-bold tracking-tight bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">Branches & Outlet Clusters</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Monitor multi-tenant regional outlets, cluster database connections, and sync schema updates.</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button 
            onClick={triggerBranchPatch}
            disabled={isPatching}
            className="px-4 py-2 text-xs font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-700 active:scale-95 disabled:opacity-50 transition-all flex items-center gap-2 shadow-lg shadow-purple-600/10"
          >
            <Network className="h-4 w-4" />
            <span>Deploy Schema Hot-Patch</span>
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 text-xs font-bold text-white bg-orange-500 rounded-lg hover:bg-orange-600 active:scale-95 transition-all flex items-center gap-2 shadow-lg shadow-orange-500/10"
          >
            <Plus className="h-4 w-4" />
            <span>Register Branch</span>
          </button>
        </div>
      </div>

      {/* KPI counters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-zinc-400 font-mono tracking-wider">Total Clusters</div>
            <div className="text-xl font-black mt-0.5">{branches.length} Outlets</div>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
            <Activity className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-zinc-400 font-mono tracking-wider">Server Connections</div>
            <div className="text-xl font-black mt-0.5 text-emerald-500">100% Online</div>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center shrink-0">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-zinc-400 font-mono tracking-wider">Collective ARR</div>
            <div className="text-xl font-black mt-0.5 text-indigo-500">
              ${branches.reduce((acc, curr) => acc + curr.monthlyRevenue, 0).toLocaleString()}
            </div>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center shrink-0">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-zinc-400 font-mono tracking-wider">Relational Syncs</div>
            <div className="text-xl font-black mt-0.5">15 Schemas</div>
          </div>
        </div>

      </div>

      {/* Main layout: Branches List & deployment logs side-by-side */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Branch Cards */}
        <div className="lg:col-span-2 space-y-4">
          <div className="text-xs uppercase font-extrabold tracking-wider text-zinc-400 font-mono mb-2">Regional Cluster Nodes</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {branches.map(branch => (
              <motion.div
                key={branch.id}
                whileHover={{ scale: 1.02, y: -2 }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="p-5 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl flex flex-col justify-between h-56 relative overflow-hidden shadow-xs"
              >
                {/* Visual Status glow backdrop */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

                <div className="space-y-2.5">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-extrabold text-sm text-zinc-900 dark:text-white leading-tight">{branch.name}</h4>
                      <p className="text-[10px] text-zinc-400 flex items-center gap-1 mt-1">
                        <MapPin className="h-3 w-3 shrink-0" />
                        {branch.address}
                      </p>
                    </div>
                    <span className="flex h-5 items-center gap-1.5 px-2 rounded-full text-[9px] font-bold bg-emerald-500/10 text-emerald-500 font-mono">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                      Live ({branch.ping}ms)
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2 text-[10px]">
                    <div className="p-2 bg-zinc-50 dark:bg-zinc-900/50 rounded-xl border border-zinc-100 dark:border-zinc-850">
                      <span className="text-zinc-400 block font-bold">Occupancy Rate</span>
                      <span className="font-extrabold text-xs text-zinc-900 dark:text-white mt-0.5 block">{branch.occupancyRate}% Seated</span>
                    </div>
                    <div className="p-2 bg-zinc-50 dark:bg-zinc-900/50 rounded-xl border border-zinc-100 dark:border-zinc-850">
                      <span className="text-zinc-400 block font-bold">Active Orders</span>
                      <span className="font-extrabold text-xs text-orange-500 mt-0.5 block">{branch.activeOrders} Kitchen tickets</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-zinc-100 dark:border-zinc-900 pt-3 flex justify-between items-center text-[10px] font-bold text-zinc-500 dark:text-zinc-400 mt-2 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-zinc-450 shrink-0" />
                    <span>Mgr: <strong className="text-zinc-800 dark:text-zinc-200">{branch.manager}</strong></span>
                  </div>
                  <div className="text-right">
                    <span className="text-zinc-400">Revenue Contribution</span>
                    <strong className="block text-indigo-500 font-black text-xs mt-0.5">${branch.monthlyRevenue.toLocaleString()}</strong>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        </div>

        {/* Sync panel logs container */}
        <div className="space-y-4">
          <div className="text-xs uppercase font-extrabold tracking-wider text-zinc-400 font-mono">Cluster Sync Control Panel</div>
          <div className="p-5 bg-zinc-950 text-zinc-300 border border-zinc-900 rounded-2xl font-mono text-[10px] leading-relaxed shadow-lg relative min-h-[300px] flex flex-col justify-between">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-purple-500 to-indigo-600" />
            
            <div className="space-y-2.5 overflow-y-auto max-h-[360px] pb-4">
              <div className="flex items-center gap-2 text-zinc-500 border-b border-zinc-900 pb-2">
                <Server className="h-4.5 w-4.5 text-purple-400" />
                <span className="font-bold text-[9px] uppercase tracking-wider text-purple-400">Hot-Patch Terminal v2.4</span>
              </div>

              {isPatching && (
                <div className="flex items-center gap-2 py-1.5 px-2 bg-purple-500/10 border border-purple-500/20 rounded-lg text-purple-300 animate-pulse">
                  <div className="h-3.5 w-3.5 rounded-full border-2 border-purple-400 border-t-transparent animate-spin" />
                  <span>Pushing deployment binary bundle...</span>
                </div>
              )}

              {patchLog.length === 0 && !isPatching && (
                <div className="py-8 text-center text-zinc-500 italic">
                  No active cluster deployments. Click "Deploy Schema Hot-Patch" to test synchronized remote nodes.
                </div>
              )}

              {patchLog.map((log, index) => (
                <div key={index} className="flex gap-2 text-[10px] leading-tight">
                  <span className="text-purple-500 shrink-0">❯</span>
                  <span className={log.includes("successful") ? "text-emerald-400 font-extrabold" : "text-zinc-350"}>
                    {log}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-zinc-900 pt-3 flex justify-between items-center text-[8px] text-zinc-550 shrink-0 font-bold uppercase tracking-wider">
              <span>Nodes: 3 Connected</span>
              <span>Uptime: 99.98%</span>
            </div>
          </div>
        </div>

      </div>

      {/* Register Branch Modal Overlay */}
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
              className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-2xl p-6 shadow-2xl w-full max-w-md relative z-10 font-semibold text-xs"
            >
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white border-b border-zinc-100 dark:border-zinc-900 pb-3">Register New Branch Node</h3>
              
              <form onSubmit={handleAddBranch} className="space-y-4 mt-4">
                
                <div className="space-y-1">
                  <label className="block text-zinc-400 font-bold">Branch Name</label>
                  <input 
                    type="text"
                    required
                    value={newBranchName}
                    onChange={(e) => setNewBranchName(e.target.value)}
                    placeholder="e.g. MaxRestro - Eastside Lounge"
                    className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-250 dark:border-zinc-800 rounded-lg px-3 py-2 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-zinc-900 dark:text-white font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-zinc-400 font-bold">Physical Address Location</label>
                  <input 
                    type="text"
                    required
                    value={newBranchAddress}
                    onChange={(e) => setNewBranchAddress(e.target.value)}
                    placeholder="e.g. 19 Maple Blvd, Eastside District"
                    className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-250 dark:border-zinc-800 rounded-lg px-3 py-2 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-zinc-900 dark:text-white font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-zinc-400 font-bold">Branch Phone</label>
                    <input 
                      type="text"
                      value={newBranchPhone}
                      onChange={(e) => setNewBranchPhone(e.target.value)}
                      placeholder="+1 (555) 700-1122"
                      className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-250 dark:border-zinc-800 rounded-lg px-3 py-2 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-zinc-900 dark:text-white font-medium"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-zinc-400 font-bold">Assigned Manager</label>
                    <input 
                      type="text"
                      value={newBranchManager}
                      onChange={(e) => setNewBranchManager(e.target.value)}
                      placeholder="e.g. Chef Paul"
                      className="w-full bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-250 dark:border-zinc-800 rounded-lg px-3 py-2 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-zinc-900 dark:text-white font-medium"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 font-bold text-white rounded-lg transition-colors flex items-center justify-center gap-1.5 text-xs shadow-lg shadow-orange-500/10"
                >
                  <Building2 className="h-4 w-4" />
                  <span>Register & Connect Server</span>
                </button>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
