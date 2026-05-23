'use client';

import React, { useState, useMemo } from 'react';
import {
  Plus,
  Search,
  Mail,
  Phone,
  Clock,
  Trash2,
  X,
  UserCheck,
  UserX,
  LayoutGrid,
  List,
  Calendar,
  Shield,
  Star,
  Check,
  DollarSign,
  TrendingUp,
  Copy,
  Send,
  Upload,
  User,
  Sparkles,
  ChevronRight,
  Info,
  Users,
  AlertCircle,
  Building2,
  MapPin,
  Briefcase,
  Edit3,
  Eye,
  MoreVertical,
  Activity,
  Award,
  ChevronDown,
  GitBranch,
  Sun,
  Sunset,
  Moon,
  Zap,
  MessageSquare,
  BarChart3,
  Target,
  CheckCircle2,
  XCircle,
  RefreshCw,
  ArrowUpRight,
  Hash,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { StaffMember } from '@/data/mockData';

interface StaffTabProps {
  staff: StaffMember[];
  setStaff: React.Dispatch<React.SetStateAction<StaffMember[]>>;
}

// ─── Constants ──────────────────────────────────────────────────────────────────

const BRANCHES = ['Downtown HQ', 'Uptown Branch', 'Airport Lounge', 'Mall Outlet', 'Harbor View'];
const DEPARTMENTS = ['Kitchen', 'Front of House', 'Operations', 'Bar & Beverages', 'Management'];

const PRESET_AVATARS = [
  { id: 'pa1', name: 'Chef Jacques', url: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=150&auto=format&fit=crop&q=80' },
  { id: 'pa2', name: 'Manager Sarah', url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80' },
  { id: 'pa3', name: 'Host Emily', url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80' },
  { id: 'pa4', name: 'Waiter David', url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80' },
  { id: 'pa5', name: 'Chef Elena', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
  { id: 'pa6', name: 'Waiter Jack', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
  { id: 'pa7', name: 'Admin Lucas', url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80' },
  { id: 'pa8', name: 'Host Mia', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80' },
  { id: 'pa9', name: 'Manager Alex', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' },
  { id: 'pa10', name: 'Chef Priya', url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&auto=format&fit=crop&q=80' },
];

const SHIFT_CONFIG = {
  Morning: {
    label: 'Morning',
    time: '06:00 AM – 02:00 PM',
    hours: '8 hrs',
    color: 'text-amber-400',
    bg: 'bg-amber-950/30',
    border: 'border-amber-800/40',
    icon: Sun,
    gradient: 'from-amber-500/20 to-orange-500/10',
  },
  Evening: {
    label: 'Evening',
    time: '02:00 PM – 10:00 PM',
    hours: '8 hrs',
    color: 'text-orange-400',
    bg: 'bg-orange-950/30',
    border: 'border-orange-800/40',
    icon: Sunset,
    gradient: 'from-orange-500/20 to-rose-500/10',
  },
  Night: {
    label: 'Night',
    time: '10:00 PM – 06:00 AM',
    hours: '8 hrs',
    color: 'text-indigo-400',
    bg: 'bg-indigo-950/30',
    border: 'border-indigo-800/40',
    icon: Moon,
    gradient: 'from-indigo-500/20 to-purple-500/10',
  },
};

const ROLE_CONFIG: Record<string, { color: string; bg: string; border: string; glow: string; icon: string }> = {
  Admin:   { color: 'text-purple-400', bg: 'bg-purple-950/40', border: 'border-purple-800/50', glow: 'shadow-[0_0_10px_rgba(168,85,247,0.2)]',   icon: '🛡️' },
  Manager: { color: 'text-blue-400',   bg: 'bg-blue-950/40',   border: 'border-blue-800/50',   glow: 'shadow-[0_0_10px_rgba(59,130,246,0.2)]',   icon: '👑' },
  Chef:    { color: 'text-rose-400',   bg: 'bg-rose-950/40',   border: 'border-rose-800/50',   glow: 'shadow-[0_0_10px_rgba(244,63,94,0.2)]',    icon: '👨‍🍳' },
  Waiter:  { color: 'text-amber-400',  bg: 'bg-amber-950/40',  border: 'border-amber-800/50',  glow: 'shadow-[0_0_10px_rgba(245,158,11,0.2)]',   icon: '🍽️' },
  Host:    { color: 'text-emerald-400',bg: 'bg-emerald-950/40',border: 'border-emerald-800/50',glow: 'shadow-[0_0_10px_rgba(16,185,129,0.2)]',   icon: '🤝' },
};

const BRANCH_COLORS: Record<string, string> = {
  'Downtown HQ':    'text-cyan-400 bg-cyan-950/30 border-cyan-800/40',
  'Uptown Branch':  'text-violet-400 bg-violet-950/30 border-violet-800/40',
  'Airport Lounge': 'text-sky-400 bg-sky-950/30 border-sky-800/40',
  'Mall Outlet':    'text-pink-400 bg-pink-950/30 border-pink-800/40',
  'Harbor View':    'text-teal-400 bg-teal-950/30 border-teal-800/40',
};

// ─── Helper Functions ────────────────────────────────────────────────────────────

const getPerformanceRating = (id: string) => {
  const ratings: Record<string, number> = { s1: 4.9, s2: 4.8, s3: 4.7, s4: 4.5, s5: 4.6, s6: 4.2 };
  return ratings[id] || 4.5;
};

const getAttendanceRate = (id: string) => {
  const rates: Record<string, string> = { s1: '98.5%', s2: '99.2%', s3: '96.4%', s4: '94.0%', s5: '97.8%', s6: '88.5%' };
  return rates[id] || '95.0%';
};

const getShiftsLogged = (id: string) => {
  const shifts: Record<string, number> = { s1: 24, s2: 22, s3: 20, s4: 18, s5: 21, s6: 12 };
  return shifts[id] || 20;
};

const getBaseSalary = (role: string) => {
  const salaries: Record<string, number> = { Admin: 5500, Manager: 4800, Chef: 4000, Waiter: 2200, Host: 2400 };
  return salaries[role] || 2500;
};

const getYearsOfService = (joiningDate: string) => {
  const joined = new Date(joiningDate);
  const now = new Date();
  const diff = (now.getTime() - joined.getTime()) / (1000 * 60 * 60 * 24 * 365);
  if (diff < 1) return `${Math.floor(diff * 12)} mo`;
  return `${diff.toFixed(1)} yrs`;
};

// ─── Sub-components ──────────────────────────────────────────────────────────────

function RoleBadge({ role, size = 'sm' }: { role: string; size?: 'xs' | 'sm' | 'md' }) {
  const config = ROLE_CONFIG[role] || { color: 'text-zinc-400', bg: 'bg-zinc-900', border: 'border-zinc-700', glow: '', icon: '👤' };
  const sizeClasses = { xs: 'px-1.5 py-0.5 text-[9px]', sm: 'px-2 py-0.5 text-[10px]', md: 'px-2.5 py-1 text-xs' };
  return (
    <span className={`inline-flex items-center gap-1 rounded-md font-bold border transition-all ${config.bg} ${config.color} ${config.border} ${config.glow} ${sizeClasses[size]}`}>
      <span className="text-[10px]">{config.icon}</span>
      {role}
    </span>
  );
}

function BranchBadge({ branch }: { branch?: string }) {
  if (!branch) return null;
  const colorClass = BRANCH_COLORS[branch] || 'text-zinc-400 bg-zinc-900 border-zinc-700';
  return (
    <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[9px] font-bold border ${colorClass}`}>
      <Building2 className="h-2.5 w-2.5" />
      {branch}
    </span>
  );
}

function StatusDot({ status }: { status: string }) {
  return (
    <span className={`flex h-2 w-2 rounded-full ${status === 'Active' ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-600'}`} />
  );
}

function ShiftTimingCard({ shift, compact = false }: { shift: 'Morning' | 'Evening' | 'Night'; compact?: boolean }) {
  const config = SHIFT_CONFIG[shift];
  const ShiftIcon = config.icon;
  if (compact) {
    return (
      <div className={`flex items-center gap-1.5 rounded-md px-2 py-1 border ${config.bg} ${config.border}`}>
        <ShiftIcon className={`h-3 w-3 ${config.color}`} />
        <span className={`text-[10px] font-bold ${config.color}`}>{shift}</span>
        <span className="text-[9px] text-zinc-500 font-mono">{config.time}</span>
      </div>
    );
  }
  return (
    <div className={`rounded-xl border p-4 bg-gradient-to-br ${config.gradient} ${config.border} relative overflow-hidden`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`h-8 w-8 rounded-lg ${config.bg} ${config.border} border flex items-center justify-center`}>
            <ShiftIcon className={`h-4 w-4 ${config.color}`} />
          </div>
          <div>
            <p className={`text-sm font-bold ${config.color}`}>{config.label} Shift</p>
            <p className="text-[10px] text-zinc-500">Active rotation</p>
          </div>
        </div>
        <div className="text-right">
          <p className={`text-xs font-mono font-bold ${config.color}`}>{config.time}</p>
          <p className="text-[10px] text-zinc-500">{config.hours} / day</p>
        </div>
      </div>
      {/* Timeline bar */}
      <div className="mt-3 relative">
        <div className="flex items-center justify-between text-[9px] text-zinc-600 mb-1">
          <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span>
        </div>
        <div className="h-2 rounded-full bg-zinc-900 border border-zinc-800 overflow-hidden relative">
          {shift === 'Morning' && <div className="absolute left-[25%] w-[33%] h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-400 opacity-80" />}
          {shift === 'Evening' && <div className="absolute left-[58%] w-[33%] h-full rounded-full bg-gradient-to-r from-orange-500 to-rose-400 opacity-80" />}
          {shift === 'Night' && <>
            <div className="absolute left-[91%] w-[9%] h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-400 opacity-80" />
            <div className="absolute left-0 w-[25%] h-full rounded-full bg-gradient-to-r from-purple-400 to-indigo-500 opacity-80" />
          </>}
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────────

export default function StaffTab({ staff, setStaff }: StaffTabProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('All');
  const [branchFilter, setBranchFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [shiftFilter, setShiftFilter] = useState<string>('All');

  // Modals & Drawers
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<StaffMember | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<'overview' | 'payroll' | 'attendance' | 'schedule'>('overview');

  // Quick action states
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [pagerToast, setPagerToast] = useState<string | null>(null);
  const [bonusBonus, setBonusBonus] = useState<Record<string, number>>({});
  const [openActionMenu, setOpenActionMenu] = useState<string | null>(null);

  // Form states
  const [formName, setFormName] = useState('');
  const [formRole, setFormRole] = useState<'Admin' | 'Manager' | 'Chef' | 'Waiter' | 'Host'>('Waiter');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formShift, setFormShift] = useState<'Morning' | 'Evening' | 'Night'>('Morning');
  const [formJoiningDate, setFormJoiningDate] = useState('');
  const [formSalary, setFormSalary] = useState<number>(2500);
  const [formAvatar, setFormAvatar] = useState(PRESET_AVATARS[0].url);
  const [formBranch, setFormBranch] = useState<string>('Downtown HQ');
  const [formDepartment, setFormDepartment] = useState<string>('Front of House');

  // Upload simulation
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [uploadStatus, setUploadStatus] = useState<string>('');
  const [isUploading, setIsUploading] = useState(false);

  // ── Computed stats ──────────────────────────────────────────────────────────
  const stats = useMemo(() => {
    const total = staff.length;
    const active = staff.filter(m => m.status === 'Active').length;
    const byBranch: Record<string, number> = {};
    staff.forEach(m => { if (m.branch) byBranch[m.branch] = (byBranch[m.branch] || 0) + 1; });
    const topBranch = Object.entries(byBranch).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';
    const morningCount = staff.filter(m => m.shift === 'Morning' && m.status === 'Active').length;
    const eveningCount = staff.filter(m => m.shift === 'Evening' && m.status === 'Active').length;
    const nightCount   = staff.filter(m => m.shift === 'Night'   && m.status === 'Active').length;
    return { total, active, inactive: total - active, topBranch, byBranch, morningCount, eveningCount, nightCount };
  }, [staff]);

  // ── Filtered roster ─────────────────────────────────────────────────────────
  const filteredStaff = useMemo(() => staff.filter(m => {
    const q = searchQuery.toLowerCase();
    const matchSearch = !searchQuery ||
      m.name.toLowerCase().includes(q) ||
      m.role.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q) ||
      m.phone.includes(q) ||
      (m.branch || '').toLowerCase().includes(q) ||
      (m.employeeCode || '').toLowerCase().includes(q);
    return matchSearch &&
      (roleFilter   === 'All' || m.role   === roleFilter) &&
      (branchFilter === 'All' || m.branch === branchFilter) &&
      (statusFilter === 'All' || m.status === statusFilter) &&
      (shiftFilter  === 'All' || m.shift  === shiftFilter);
  }), [staff, searchQuery, roleFilter, branchFilter, statusFilter, shiftFilter]);

  // ── Actions ─────────────────────────────────────────────────────────────────
  const toggleStatus = (id: string) => {
    setStaff(prev => prev.map(m => {
      if (m.id !== id) return m;
      const next = m.status === 'Active' ? 'Inactive' : 'Active';
      if (selectedStaff?.id === id) setSelectedStaff({ ...selectedStaff, status: next });
      return { ...m, status: next };
    }));
  };

  const handleDeleteStaff = (id: string) => {
    if (confirm('Remove this employee from the roster?')) {
      setStaff(prev => prev.filter(m => m.id !== id));
      if (selectedStaff?.id === id) setIsDrawerOpen(false);
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const triggerPagerAlert = (name: string) => {
    setPagerToast(`📟 Alert dispatched to ${name}. Notification logged in audit trail.`);
    setTimeout(() => setPagerToast(null), 3500);
  };

  const openAddModal = () => {
    setEditingMember(null);
    setFormName(''); setFormRole('Waiter'); setFormEmail(''); setFormPhone('');
    setFormShift('Morning'); setFormJoiningDate(new Date().toISOString().split('T')[0]);
    setFormSalary(2200); setFormAvatar(PRESET_AVATARS[3].url);
    setFormBranch('Downtown HQ'); setFormDepartment('Front of House');
    setUploadProgress(0); setUploadStatus('');
    setIsAddModalOpen(true);
  };

  const openEditModal = (member: StaffMember) => {
    setEditingMember(member);
    setFormName(member.name); setFormRole(member.role); setFormEmail(member.email);
    setFormPhone(member.phone); setFormShift(member.shift);
    setFormJoiningDate(member.joiningDate || new Date().toISOString().split('T')[0]);
    setFormSalary(getBaseSalary(member.role)); setFormAvatar(member.avatar);
    setFormBranch(member.branch || 'Downtown HQ');
    setFormDepartment(member.department || 'Front of House');
    setUploadProgress(0); setUploadStatus('');
    setIsAddModalOpen(true);
  };

  const openDossier = (member: StaffMember) => {
    setSelectedStaff(member);
    setDrawerTab('overview');
    setIsDrawerOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;
    if (editingMember) {
      setStaff(prev => prev.map(m => m.id !== editingMember.id ? m : {
        ...m, name: formName, role: formRole, email: formEmail, phone: formPhone,
        shift: formShift, joiningDate: formJoiningDate, avatar: formAvatar,
        branch: formBranch, department: formDepartment
      }));
      if (selectedStaff?.id === editingMember.id) {
        setSelectedStaff({ ...selectedStaff, name: formName, role: formRole,
          email: formEmail, phone: formPhone, shift: formShift,
          joiningDate: formJoiningDate, avatar: formAvatar,
          branch: formBranch, department: formDepartment });
      }
    } else {
      const emp: StaffMember = {
        id: `s-${Math.floor(100 + Math.random() * 900)}`,
        name: formName, role: formRole, email: formEmail, phone: formPhone,
        shift: formShift, status: 'Active', avatar: formAvatar,
        joiningDate: formJoiningDate, branch: formBranch, department: formDepartment,
        employeeCode: `MR-${formRole.slice(0,3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`
      };
      setStaff(prev => [...prev, emp]);
    }
    setIsAddModalOpen(false);
    setEditingMember(null);
  };

  const handleSimulatedUpload = () => {
    setIsUploading(true); setUploadProgress(0);
    const stages = [
      { p: 20, s: 'Reading portrait asset...' },
      { p: 55, s: 'Transferring to secured CDN bucket...' },
      { p: 85, s: 'Running AI face verification...' },
      { p: 100, s: '✓ Portrait uploaded successfully!' }
    ];
    stages.forEach((stage, idx) => {
      setTimeout(() => {
        setUploadProgress(stage.p); setUploadStatus(stage.s);
        if (stage.p === 100) {
          setIsUploading(false);
          setFormAvatar(PRESET_AVATARS[Math.floor(Math.random() * PRESET_AVATARS.length)].url);
        }
      }, (idx + 1) * 800);
    });
  };

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-6 relative" onClick={() => openActionMenu && setOpenActionMenu(null)}>

      {/* ── Toast Notification ──────────────────────────────────────────────── */}
      <AnimatePresence>
        {pagerToast && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-6 right-6 z-[100] flex items-center gap-3 rounded-xl border border-orange-500/30 bg-zinc-950/95 px-4 py-3 text-sm font-semibold text-orange-300 shadow-2xl backdrop-blur-md max-w-sm"
          >
            <Zap className="h-4 w-4 text-orange-400 shrink-0" />
            {pagerToast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Page Header ─────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
              <Users className="h-4 w-4 text-orange-400" />
            </div>
            Staff Management
          </h1>
          <p className="text-sm text-zinc-500 mt-1">Manage roles, branches, shifts &amp; employee profiles across all locations</p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-orange-600 shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_25px_rgba(249,115,22,0.5)] transition-all shrink-0"
        >
          <Plus className="h-4 w-4" />
          Onboard Employee
        </button>
      </div>

      {/* ── KPI Stats Strip ──────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Total Workforce',
            value: stats.total,
            sub: `${stats.active} active · ${stats.inactive} inactive`,
            icon: Users,
            color: 'text-orange-400',
            iconBg: 'bg-orange-950/40 border-orange-800/40',
          },
          {
            label: 'On Duty Today',
            value: stats.active,
            sub: `${Math.round((stats.active / stats.total) * 100)}% attendance rate`,
            icon: UserCheck,
            color: 'text-emerald-400',
            iconBg: 'bg-emerald-950/40 border-emerald-800/40',
          },
          {
            label: 'Active Branches',
            value: Object.keys(stats.byBranch).length,
            sub: `Top: ${stats.topBranch}`,
            icon: Building2,
            color: 'text-cyan-400',
            iconBg: 'bg-cyan-950/40 border-cyan-800/40',
          },
          {
            label: 'Shift Rotations',
            value: `${stats.morningCount}·${stats.eveningCount}·${stats.nightCount}`,
            sub: 'Morning · Evening · Night',
            icon: Clock,
            color: 'text-violet-400',
            iconBg: 'bg-violet-950/40 border-violet-800/40',
          },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 flex justify-between items-center relative overflow-hidden group hover:border-zinc-700 transition-colors"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent" />
            <div>
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{stat.label}</p>
              <h3 className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</h3>
              <p className="text-[10px] text-zinc-600 mt-0.5">{stat.sub}</p>
            </div>
            <div className={`h-10 w-10 rounded-lg border flex items-center justify-center shrink-0 ${stat.iconBg}`}>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Toolbar ──────────────────────────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row gap-3 p-4 rounded-xl border border-zinc-800 bg-zinc-900/40">
        {/* Search */}
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Search name, role, branch, code..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-950 py-2 pl-9 pr-9 text-xs text-white placeholder-zinc-600 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 transition-all"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-500 hover:text-white">
              <X className="h-3 w-3" />
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 flex-1">
          {[
            { label: 'Role', value: roleFilter, setter: setRoleFilter, options: ['All', 'Admin', 'Manager', 'Chef', 'Waiter', 'Host'] },
            { label: 'Branch', value: branchFilter, setter: setBranchFilter, options: ['All', ...BRANCHES] },
            { label: 'Shift', value: shiftFilter, setter: setShiftFilter, options: ['All', 'Morning', 'Evening', 'Night'] },
            { label: 'Status', value: statusFilter, setter: setStatusFilter, options: ['All', 'Active', 'Inactive'] },
          ].map(f => (
            <div key={f.label} className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold text-zinc-600 uppercase hidden sm:inline">{f.label}</span>
              <select
                value={f.value}
                onChange={e => f.setter(e.target.value)}
                className="rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-300 outline-none focus:border-orange-500 cursor-pointer"
              >
                {f.options.map(o => <option key={o} value={o}>{o === 'All' ? `All ${f.label}s` : o}</option>)}
              </select>
            </div>
          ))}
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-1 border border-zinc-800 p-1 bg-zinc-950 rounded-lg self-start">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-2.5 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition-all
              ${viewMode === 'grid' ? 'bg-orange-500 text-white shadow' : 'text-zinc-500 hover:text-white'}`}
          >
            <LayoutGrid className="h-3.5 w-3.5" /><span className="hidden sm:inline">Grid</span>
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`px-2.5 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition-all
              ${viewMode === 'table' ? 'bg-orange-500 text-white shadow' : 'text-zinc-500 hover:text-white'}`}
          >
            <List className="h-3.5 w-3.5" /><span className="hidden sm:inline">Table</span>
          </button>
        </div>
      </div>

      {/* ── Result count ─────────────────────────────────────────────────────── */}
      {searchQuery || roleFilter !== 'All' || branchFilter !== 'All' || statusFilter !== 'All' || shiftFilter !== 'All' ? (
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <AlertCircle className="h-3.5 w-3.5 text-orange-500" />
          Showing <span className="font-bold text-orange-400">{filteredStaff.length}</span> of {staff.length} employees
          <button onClick={() => { setSearchQuery(''); setRoleFilter('All'); setBranchFilter('All'); setStatusFilter('All'); setShiftFilter('All'); }}
            className="text-orange-500 hover:text-orange-400 font-bold ml-1">Clear filters</button>
        </div>
      ) : null}

      {/* ── Empty State ──────────────────────────────────────────────────────── */}
      {filteredStaff.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-900/10 p-16 text-center">
          <Users className="mx-auto h-10 w-10 text-zinc-700 mb-3" />
          <h3 className="text-sm font-bold text-zinc-500">No employees found</h3>
          <p className="text-xs text-zinc-600 mt-1 max-w-xs mx-auto">Try adjusting your filters or search query</p>
        </div>

      ) : viewMode === 'grid' ? (
        // ════════════════════════════════════════════════════════════════════
        // GRID VIEW
        // ════════════════════════════════════════════════════════════════════
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          <AnimatePresence>
            {filteredStaff.map((member, idx) => {
              const shiftCfg = SHIFT_CONFIG[member.shift];
              const ShiftIcon = shiftCfg.icon;
              return (
                <motion.div
                  key={member.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2, delay: idx * 0.03 }}
                  className={`group relative rounded-2xl border bg-zinc-900/60 hover:bg-zinc-900 border-zinc-800 hover:border-zinc-700 shadow-lg hover:shadow-xl flex flex-col transition-all duration-300 overflow-hidden ${member.status === 'Inactive' ? 'opacity-60' : ''}`}
                >
                  {/* Card top accent */}
                  <div className={`h-1 w-full bg-gradient-to-r ${shiftCfg.gradient} opacity-60`} />

                  {/* Card body */}
                  <div className="p-5 flex flex-col flex-1 gap-4">

                    {/* ─ Profile header ────────────────────────────────────── */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        {/* Avatar */}
                        <div className="relative shrink-0">
                          <div className="h-14 w-14 rounded-2xl overflow-hidden border-2 border-zinc-700 group-hover:border-zinc-600 transition-colors shadow-md">
                            <img src={member.avatar} alt={member.name} className="h-full w-full object-cover" />
                          </div>
                          <span className={`absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full border-2 border-zinc-900 ${member.status === 'Active' ? 'bg-emerald-500' : 'bg-zinc-600'}`} />
                        </div>
                        <div>
                          <h3
                            onClick={() => openDossier(member)}
                            className="font-bold text-sm text-white cursor-pointer hover:text-orange-400 transition-colors leading-tight"
                          >
                            {member.name}
                          </h3>
                          <p className="text-[10px] text-zinc-500 font-mono mt-0.5">{member.employeeCode || `#${member.id}`}</p>
                          <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                            <RoleBadge role={member.role} size="xs" />
                          </div>
                        </div>
                      </div>

                      {/* Action menu */}
                      <div className="relative" onClick={e => e.stopPropagation()}>
                        <button
                          onClick={() => setOpenActionMenu(openActionMenu === member.id ? null : member.id)}
                          className="p-1.5 rounded-lg text-zinc-600 hover:text-zinc-300 hover:bg-zinc-800 transition-colors"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>
                        <AnimatePresence>
                          {openActionMenu === member.id && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.92, y: -4 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.92 }}
                              className="absolute right-0 top-full mt-1 z-20 w-44 rounded-xl border border-zinc-800 bg-zinc-950 shadow-2xl overflow-hidden"
                            >
                              {[
                                { label: 'View Profile', icon: Eye, action: () => openDossier(member) },
                                { label: 'Edit Details', icon: Edit3, action: () => openEditModal(member) },
                                { label: member.status === 'Active' ? 'Deactivate' : 'Activate', icon: member.status === 'Active' ? UserX : UserCheck, action: () => toggleStatus(member.id) },
                                { label: 'Send Alert', icon: Send, action: () => triggerPagerAlert(member.name) },
                                { label: 'Copy Email', icon: Copy, action: () => copyToClipboard(member.email, member.id) },
                                { label: 'Remove', icon: Trash2, action: () => handleDeleteStaff(member.id), danger: true },
                              ].map((item, i) => (
                                <button
                                  key={i}
                                  onClick={() => { item.action(); setOpenActionMenu(null); }}
                                  className={`flex items-center gap-2.5 w-full px-3 py-2.5 text-xs font-semibold transition-colors text-left
                                    ${item.danger ? 'text-red-400 hover:bg-red-950/30' : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'}`}
                                >
                                  <item.icon className="h-3.5 w-3.5 shrink-0" />
                                  {item.label}
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* ─ Branch + Department ───────────────────────────────── */}
                    <div className="flex flex-wrap gap-1.5">
                      <BranchBadge branch={member.branch} />
                      {member.department && (
                        <span className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[9px] font-bold border text-zinc-400 bg-zinc-900 border-zinc-700">
                          <Briefcase className="h-2.5 w-2.5" />{member.department}
                        </span>
                      )}
                    </div>

                    {/* ─ Shift timing block ────────────────────────────────── */}
                    <div className={`rounded-xl border p-3 bg-gradient-to-r ${shiftCfg.gradient} ${shiftCfg.border} flex items-center justify-between`}>
                      <div className="flex items-center gap-2">
                        <ShiftIcon className={`h-4 w-4 ${shiftCfg.color}`} />
                        <div>
                          <p className={`text-xs font-bold ${shiftCfg.color}`}>{member.shift} Shift</p>
                          <p className="text-[10px] text-zinc-500 font-mono">{shiftCfg.time}</p>
                        </div>
                      </div>
                      <span className={`text-[10px] font-bold ${shiftCfg.color} font-mono`}>{shiftCfg.hours}</span>
                    </div>

                    {/* ─ Contact info ──────────────────────────────────────── */}
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-zinc-500">
                        <Mail className="h-3 w-3 shrink-0 text-zinc-600" />
                        <span className="truncate">{member.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-zinc-500">
                        <Phone className="h-3 w-3 shrink-0 text-zinc-600" />
                        <span className="font-mono">{member.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-zinc-500">
                        <Calendar className="h-3 w-3 shrink-0 text-zinc-600" />
                        <span>Since {member.joiningDate ? new Date(member.joiningDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' }) : '—'}</span>
                        <span className="ml-auto text-[10px] text-zinc-600 font-mono">{member.joiningDate ? getYearsOfService(member.joiningDate) : '—'}</span>
                      </div>
                    </div>

                    {/* ─ Footer ────────────────────────────────────────────── */}
                    <div className="pt-3 border-t border-zinc-800 flex items-center justify-between">
                      <span className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider
                        ${member.status === 'Active' ? 'text-emerald-400' : 'text-zinc-600'}`}>
                        <StatusDot status={member.status} />
                        {member.status}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => openDossier(member)}
                          className="px-2.5 py-1 rounded-lg border border-zinc-800 text-[11px] font-bold text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors flex items-center gap-1"
                        >
                          <Eye className="h-3 w-3" /> Profile
                        </button>
                        <button
                          onClick={() => openEditModal(member)}
                          className="px-2.5 py-1 rounded-lg border border-zinc-800 text-[11px] font-bold text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                        >
                          Edit
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      ) : (
        // ════════════════════════════════════════════════════════════════════
        // TABLE VIEW
        // ════════════════════════════════════════════════════════════════════
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-300">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-950/80 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                  <th className="py-3.5 px-5">Employee</th>
                  <th className="py-3.5 px-5">Role</th>
                  <th className="py-3.5 px-5">Branch / Dept</th>
                  <th className="py-3.5 px-5">Shift</th>
                  <th className="py-3.5 px-5">Joined</th>
                  <th className="py-3.5 px-5">Contact</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900">
                {filteredStaff.map((member, idx) => {
                  const shiftCfg = SHIFT_CONFIG[member.shift];
                  const ShiftIcon = shiftCfg.icon;
                  return (
                    <motion.tr
                      key={member.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: idx * 0.02 }}
                      className={`hover:bg-zinc-900/50 transition-colors group cursor-pointer ${member.status === 'Inactive' ? 'opacity-60' : ''}`}
                    >
                      {/* Employee */}
                      <td className="py-3 px-5" onClick={() => openDossier(member)}>
                        <div className="flex items-center gap-3">
                          <div className="relative shrink-0">
                            <img src={member.avatar} alt={member.name} className="h-9 w-9 rounded-xl object-cover border border-zinc-800" />
                            <span className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-zinc-950 ${member.status === 'Active' ? 'bg-emerald-500' : 'bg-zinc-600'}`} />
                          </div>
                          <div>
                            <span className="block text-xs font-semibold text-zinc-200 group-hover:text-white group-hover:underline transition-colors">{member.name}</span>
                            <span className="block text-[10px] font-mono text-zinc-600">{member.employeeCode || `#${member.id}`}</span>
                          </div>
                        </div>
                      </td>

                      {/* Role */}
                      <td className="py-3 px-5">
                        <RoleBadge role={member.role} size="xs" />
                      </td>

                      {/* Branch */}
                      <td className="py-3 px-5">
                        <div className="space-y-1">
                          <BranchBadge branch={member.branch} />
                          {member.department && (
                            <span className="block text-[10px] text-zinc-600">{member.department}</span>
                          )}
                        </div>
                      </td>

                      {/* Shift */}
                      <td className="py-3 px-5">
                        <div className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 border ${shiftCfg.bg} ${shiftCfg.border}`}>
                          <ShiftIcon className={`h-3 w-3 ${shiftCfg.color}`} />
                          <span className={`text-[10px] font-bold ${shiftCfg.color}`}>{member.shift}</span>
                          <span className="text-[9px] text-zinc-600 font-mono hidden xl:inline">{shiftCfg.time}</span>
                        </div>
                      </td>

                      {/* Joined */}
                      <td className="py-3 px-5">
                        <span className="text-[11px] text-zinc-400 font-mono block">
                          {member.joiningDate ? new Date(member.joiningDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '—'}
                        </span>
                        <span className="text-[10px] text-zinc-600 block mt-0.5">{member.joiningDate ? getYearsOfService(member.joiningDate) : ''}</span>
                      </td>

                      {/* Contact */}
                      <td className="py-3 px-5">
                        <span className="block text-[11px] text-zinc-400 truncate max-w-[140px]">{member.email}</span>
                        <span className="block text-[10px] font-mono text-zinc-600 mt-0.5">{member.phone}</span>
                      </td>

                      {/* Status */}
                      <td className="py-3 px-5">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-extrabold uppercase border tracking-wider
                          ${member.status === 'Active'
                            ? 'bg-emerald-950/30 text-emerald-400 border-emerald-800/40'
                            : 'bg-zinc-950 text-zinc-600 border-zinc-800'}`}>
                          <StatusDot status={member.status} />
                          {member.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-5 text-right" onClick={e => e.stopPropagation()}>
                        <div className="flex items-center gap-1.5 justify-end">
                          <button onClick={() => openDossier(member)} className="p-1.5 rounded-lg border border-zinc-800 text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors" title="View Profile">
                            <Eye className="h-3.5 w-3.5" />
                          </button>
                          <button onClick={() => openEditModal(member)} className="p-1.5 rounded-lg border border-zinc-800 text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors" title="Edit">
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button onClick={() => toggleStatus(member.id)}
                            className={`p-1.5 rounded-lg border transition-colors
                              ${member.status === 'Active'
                                ? 'border-zinc-800 text-zinc-500 hover:border-red-800/50 hover:bg-red-950/20 hover:text-red-400'
                                : 'border-emerald-800/50 bg-emerald-950/20 text-emerald-500 hover:bg-emerald-950/40'}`}
                            title={member.status === 'Active' ? 'Deactivate' : 'Activate'}>
                            {member.status === 'Active' ? <UserX className="h-3.5 w-3.5" /> : <UserCheck className="h-3.5 w-3.5" />}
                          </button>
                          <button onClick={() => handleDeleteStaff(member.id)} className="p-1.5 rounded-lg border border-zinc-800 text-zinc-600 hover:text-red-400 hover:border-red-900/50 hover:bg-red-950/10 transition-colors" title="Delete">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="bg-zinc-950/60 px-5 py-3 border-t border-zinc-800 flex justify-between items-center text-xs text-zinc-500">
            <span>Showing <b className="text-zinc-300">{filteredStaff.length}</b> of <b className="text-zinc-300">{staff.length}</b> employees</span>
            <span className="font-mono text-zinc-700">Staff Directory v2</span>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════
          STAFF PROFILE DRAWER
          ══════════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {isDrawerOpen && selectedStaff && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="fixed top-0 right-0 h-full w-full max-w-md z-50 bg-zinc-950 border-l border-zinc-800/60 shadow-2xl flex flex-col"
            >
              {/* ─ Drawer Header ─────────────────────────────────────────────── */}
              <div className="relative">
                {/* Gradient banner */}
                <div className={`h-24 w-full bg-gradient-to-br ${SHIFT_CONFIG[selectedStaff.shift].gradient} opacity-80`} />

                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="absolute top-4 right-4 h-8 w-8 rounded-lg bg-black/30 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="px-6 pb-6 -mt-10">
                  <div className="flex items-end gap-4">
                    <div className="relative shrink-0">
                      <div className="h-20 w-20 rounded-2xl overflow-hidden border-4 border-zinc-950 shadow-xl">
                        <img src={selectedStaff.avatar} alt={selectedStaff.name} className="h-full w-full object-cover" />
                      </div>
                      <span className={`absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-zinc-950 ${selectedStaff.status === 'Active' ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-600'}`} />
                    </div>
                    <div className="pb-1">
                      <h2 className="text-lg font-bold text-white leading-tight">{selectedStaff.name}</h2>
                      <p className="text-xs text-zinc-500 font-mono">{selectedStaff.employeeCode || `#${selectedStaff.id}`}</p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        <RoleBadge role={selectedStaff.role} size="sm" />
                        <BranchBadge branch={selectedStaff.branch} />
                        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold border uppercase tracking-wider
                          ${selectedStaff.status === 'Active' ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800/40' : 'bg-zinc-900 text-zinc-600 border-zinc-800'}`}>
                          <StatusDot status={selectedStaff.status} />
                          {selectedStaff.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ─ Drawer Tabs ───────────────────────────────────────────────── */}
              <div className="flex border-b border-zinc-800/60 px-6 text-xs">
                {(['overview', 'schedule', 'payroll', 'attendance'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setDrawerTab(tab)}
                    className={`pb-3 pt-1 px-1 mr-5 font-bold capitalize border-b-2 transition-all
                      ${drawerTab === tab ? 'border-orange-500 text-orange-400' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* ─ Drawer Body ───────────────────────────────────────────────── */}
              <div className="flex-1 overflow-y-auto p-6 space-y-5 text-sm">

                {/* OVERVIEW TAB */}
                {drawerTab === 'overview' && (
                  <>
                    {/* Performance */}
                    <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Performance Score</span>
                        <div className="flex items-center gap-1 text-amber-400">
                          <Star className="h-3.5 w-3.5 fill-current" />
                          <span className="text-sm font-bold">{getPerformanceRating(selectedStaff.id)}</span>
                          <span className="text-zinc-600 text-xs">/ 5.0</span>
                        </div>
                      </div>
                      <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                          style={{ width: `${(getPerformanceRating(selectedStaff.id) / 5) * 100}%` }}
                        />
                      </div>
                      <p className="text-xs text-zinc-500 mt-2">Consistently high ratings across customer satisfaction &amp; punctuality metrics.</p>
                    </div>

                    {/* Employment details grid */}
                    <div>
                      <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3">Employment Details</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { label: 'Department', value: selectedStaff.department || '—', icon: Briefcase },
                          { label: 'Branch', value: selectedStaff.branch || '—', icon: Building2 },
                          { label: 'Joining Date', value: selectedStaff.joiningDate ? new Date(selectedStaff.joiningDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '—', icon: Calendar },
                          { label: 'Tenure', value: selectedStaff.joiningDate ? getYearsOfService(selectedStaff.joiningDate) : '—', icon: Award },
                        ].map((item, i) => (
                          <div key={i} className="rounded-lg border border-zinc-800 bg-zinc-950/50 p-3">
                            <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest flex items-center gap-1">
                              <item.icon className="h-2.5 w-2.5" />{item.label}
                            </span>
                            <span className="text-xs font-semibold text-zinc-200 block mt-1">{item.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Quick contact */}
                    <div>
                      <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3">Contact</h4>
                      <div className="space-y-2">
                        {[
                          { label: 'Email', value: selectedStaff.email, key: 'email', icon: Mail },
                          { label: 'Phone', value: selectedStaff.phone, key: 'phone', icon: Phone },
                        ].map(item => (
                          <div
                            key={item.key}
                            onClick={() => copyToClipboard(item.value, item.key)}
                            className="flex justify-between items-center p-2.5 rounded-lg border border-zinc-800 bg-zinc-900/20 hover:bg-zinc-900 cursor-pointer transition-colors"
                          >
                            <div className="flex items-center gap-2.5">
                              <item.icon className="h-4 w-4 text-zinc-500" />
                              <div>
                                <span className="text-[9px] text-zinc-600 font-bold block">{item.label}</span>
                                <span className="text-xs text-zinc-200">{item.value}</span>
                              </div>
                            </div>
                            <span className="text-[10px] font-bold text-orange-500">
                              {copiedField === item.key ? '✓ Copied' : 'Copy'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Status toggle */}
                    <div className="rounded-xl border border-zinc-800 bg-zinc-900/20 p-4 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-zinc-300">Workforce Status</p>
                        <p className="text-[10px] text-zinc-600 mt-0.5">Allow POS access &amp; roster inclusion</p>
                      </div>
                      <button
                        onClick={() => toggleStatus(selectedStaff.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors
                          ${selectedStaff.status === 'Active'
                            ? 'border-red-900/60 bg-red-950/20 text-red-400 hover:bg-red-950/40'
                            : 'border-emerald-800/60 bg-emerald-950/20 text-emerald-400 hover:bg-emerald-950/40'}`}
                      >
                        {selectedStaff.status === 'Active' ? 'Deactivate' : 'Activate'}
                      </button>
                    </div>
                  </>
                )}

                {/* SCHEDULE TAB */}
                {drawerTab === 'schedule' && (
                  <>
                    <ShiftTimingCard shift={selectedStaff.shift} />

                    {/* Week schedule */}
                    <div>
                      <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3">This Week's Schedule</h4>
                      <div className="space-y-2">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                          const isOff = i === 5 || i === 6;
                          const shiftCfg = SHIFT_CONFIG[selectedStaff.shift];
                          return (
                            <div key={day} className={`flex items-center justify-between p-2.5 rounded-lg border text-xs ${isOff ? 'border-zinc-900 bg-zinc-950/30' : `border-zinc-800 bg-zinc-900/30`}`}>
                              <span className={`font-bold ${isOff ? 'text-zinc-700' : 'text-zinc-300'}`}>{day}</span>
                              {isOff ? (
                                <span className="text-[10px] text-zinc-700 font-mono">Day Off</span>
                              ) : (
                                <div className="flex items-center gap-2">
                                  <span className={`text-[10px] font-mono ${shiftCfg.color}`}>{shiftCfg.time}</span>
                                  <span className={`h-1.5 w-1.5 rounded-full ${shiftCfg.color.replace('text-', 'bg-')}`} />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* All shift types reference */}
                    <div>
                      <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3">Shift Reference</h4>
                      <div className="space-y-2">
                        {(['Morning', 'Evening', 'Night'] as const).map(s => {
                          const cfg = SHIFT_CONFIG[s];
                          const Ico = cfg.icon;
                          const isActive = selectedStaff.shift === s;
                          return (
                            <div key={s} className={`flex items-center justify-between rounded-xl border p-3 transition-all ${isActive ? `${cfg.border} ${cfg.bg}` : 'border-zinc-900 bg-zinc-950/20 opacity-40'}`}>
                              <div className="flex items-center gap-2.5">
                                <Ico className={`h-4 w-4 ${cfg.color}`} />
                                <div>
                                  <p className={`text-xs font-bold ${cfg.color}`}>{s}</p>
                                  <p className="text-[10px] text-zinc-600 font-mono">{cfg.time}</p>
                                </div>
                              </div>
                              {isActive && <span className={`text-[10px] font-bold ${cfg.color} bg-black/20 px-2 py-0.5 rounded-full`}>Active</span>}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {/* PAYROLL TAB */}
                {drawerTab === 'payroll' && (
                  <>
                    <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 space-y-4">
                      <div className="flex justify-between items-center pb-3 border-b border-zinc-800">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">May 2026 Payslip</span>
                        <span className="text-[9px] rounded-full bg-emerald-950/30 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 font-bold uppercase">Paid</span>
                      </div>
                      <div className="space-y-2 font-mono text-xs">
                        {[
                          { label: 'Base Salary', val: `$${getBaseSalary(selectedStaff.role).toLocaleString()}`, color: 'text-zinc-300' },
                          { label: 'Overtime (12 hrs)', val: '+$360.00', color: 'text-blue-400' },
                          { label: 'Performance Bonus', val: `+$${((bonusBonus[selectedStaff.id] || 0) + 150).toFixed(2)}`, color: 'text-emerald-400' },
                          { label: 'Tax Deduction', val: '-$425.00', color: 'text-red-400' },
                        ].map(item => (
                          <div key={item.label} className="flex justify-between">
                            <span className="text-zinc-500">{item.label}</span>
                            <span className={`font-bold ${item.color}`}>{item.val}</span>
                          </div>
                        ))}
                        <div className="border-t border-zinc-800 pt-2.5 flex justify-between text-sm font-bold">
                          <span className="text-zinc-300">Net Payable</span>
                          <span className="text-orange-400">${(getBaseSalary(selectedStaff.role) + 360 + 150 + (bonusBonus[selectedStaff.id] || 0) - 425).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3">Add Performance Bonus</h4>
                      <button
                        onClick={() => setBonusBonus(p => ({ ...p, [selectedStaff.id]: (p[selectedStaff.id] || 0) + 150 }))}
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-orange-500 font-bold text-xs text-white hover:bg-orange-600 shadow-md transition-colors"
                      >
                        <DollarSign className="h-4 w-4" />
                        Process Reward Bonus (+$150.00)
                      </button>
                    </div>
                  </>
                )}

                {/* ATTENDANCE TAB */}
                {drawerTab === 'attendance' && (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { label: 'Attendance Rate', value: getAttendanceRate(selectedStaff.id), color: 'text-emerald-400', icon: CheckCircle2 },
                        { label: 'Shifts Completed', value: `${getShiftsLogged(selectedStaff.id)}`, color: 'text-amber-400', icon: Activity },
                      ].map((item, i) => (
                        <div key={i} className="rounded-xl border border-zinc-800 bg-zinc-950/50 p-4 text-center">
                          <item.icon className={`h-5 w-5 ${item.color} mx-auto mb-2`} />
                          <span className={`text-xl font-bold block ${item.color}`}>{item.value}</span>
                          <span className="text-[10px] text-zinc-600 font-bold uppercase block mt-1">{item.label}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3">Recent Clock Records</h4>
                      <div className="space-y-2">
                        {[
                          { date: 'May 22, 2026', shift: 'Regular shift', status: 'Present', time: '08:05 AM – 05:00 PM', statusColor: 'text-emerald-400' },
                          { date: 'May 21, 2026', shift: 'Morning shift', status: 'Present', time: '07:55 AM – 05:00 PM', statusColor: 'text-emerald-400' },
                          { date: 'May 20, 2026', shift: 'Overtime', status: 'Late', time: '08:25 AM – 06:00 PM', statusColor: 'text-amber-400' },
                          { date: 'May 19, 2026', shift: 'Regular shift', status: 'Present', time: '08:02 AM – 05:00 PM', statusColor: 'text-emerald-400' },
                          { date: 'May 18, 2026', shift: 'Off day', status: 'Absent', time: '—', statusColor: 'text-red-400' },
                        ].map((record, i) => (
                          <div key={i} className="flex justify-between items-center p-2.5 rounded-lg border border-zinc-900 bg-zinc-950/30 text-xs">
                            <div>
                              <span className="text-zinc-300 font-semibold block">{record.date}</span>
                              <span className="text-[10px] text-zinc-600">{record.shift}</span>
                            </div>
                            <div className="text-right">
                              <span className={`font-bold block ${record.statusColor}`}>{record.status}</span>
                              <span className="text-[10px] text-zinc-600 font-mono">{record.time}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* ─ Drawer Footer Actions ──────────────────────────────────────── */}
              <div className="p-5 border-t border-zinc-800 bg-zinc-950/80 flex gap-3">
                <button
                  onClick={() => triggerPagerAlert(selectedStaff.name)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-zinc-800 font-bold text-xs text-orange-400 hover:bg-orange-950/20 hover:border-orange-500/30 transition-all"
                >
                  <Send className="h-3.5 w-3.5" /> Pager Alert
                </button>
                <button
                  onClick={() => openEditModal(selectedStaff)}
                  className="flex-1 py-2.5 rounded-lg bg-zinc-800 font-bold text-xs text-white hover:bg-zinc-700 transition-colors"
                >
                  Edit Profile
                </button>
                <button
                  onClick={() => handleDeleteStaff(selectedStaff.id)}
                  className="px-3 py-2.5 rounded-lg border border-zinc-800 text-zinc-600 hover:text-red-400 hover:border-red-900/50 hover:bg-red-950/10 transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ══════════════════════════════════════════════════════════════════════
          ADD / EDIT MODAL
          ══════════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
            <div className="absolute inset-0" onClick={() => setIsAddModalOpen(false)} />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-zinc-950 border border-zinc-800 rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden relative z-50 flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="p-5 border-b border-zinc-800 bg-zinc-900/30 flex justify-between items-center">
                <div>
                  <h2 className="text-sm font-bold text-white flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-orange-500 animate-pulse" />
                    {editingMember ? 'Edit Employee Profile' : 'Onboard New Employee'}
                  </h2>
                  <p className="text-[11px] text-zinc-500 mt-0.5">Fill in the details below to {editingMember ? 'update' : 'add'} this employee</p>
                </div>
                <button onClick={() => setIsAddModalOpen(false)} className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-500 hover:text-white transition-colors">
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleFormSubmit} className="p-5 overflow-y-auto space-y-5 text-zinc-300 flex-1">

                {/* Avatar picker */}
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-2">Profile Portrait</label>
                  <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
                    {PRESET_AVATARS.map(a => (
                      <div
                        key={a.id}
                        onClick={() => setFormAvatar(a.url)}
                        className={`relative cursor-pointer rounded-xl overflow-hidden border-2 transition-all hover:scale-105 ${formAvatar === a.url ? 'border-orange-500 ring-2 ring-orange-500/20' : 'border-zinc-800'}`}
                        title={a.name}
                      >
                        <img src={a.url} alt={a.name} className="h-9 w-9 object-cover" />
                        {formAvatar === a.url && (
                          <div className="absolute inset-0 bg-orange-500/30 flex items-center justify-center">
                            <Check className="h-3.5 w-3.5 text-white stroke-[3px]" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Upload simulation */}
                  <div className="mt-3 border border-dashed border-zinc-800 rounded-xl p-4 text-center">
                    <Upload className="h-5 w-5 text-zinc-600 mx-auto mb-1.5" />
                    <p className="text-[11px] font-semibold text-zinc-400">Drag & Drop portrait image</p>
                    <p className="text-[10px] text-zinc-600">PNG, JPG up to 5 MB</p>
                    {isUploading ? (
                      <div className="mt-3 space-y-1.5">
                        <div className="flex justify-between text-[9px] font-mono text-zinc-500">
                          <span>{uploadStatus}</span><span>{uploadProgress}%</span>
                        </div>
                        <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                          <motion.div className="bg-orange-500 h-full rounded-full" animate={{ width: `${uploadProgress}%` }} />
                        </div>
                      </div>
                    ) : (
                      <button type="button" onClick={handleSimulatedUpload} className="mt-2 px-3 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-[10px] font-bold text-zinc-300 transition-colors">
                        Simulate Upload
                      </button>
                    )}
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Full Name *</label>
                  <input
                    type="text" required value={formName} onChange={e => setFormName(e.target.value)}
                    placeholder="e.g. Jean-Luc Ponty"
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-900/60 px-3.5 py-2 text-xs text-white placeholder-zinc-600 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 transition-all"
                  />
                </div>

                {/* Role + Shift */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Role *</label>
                    <select value={formRole} onChange={e => setFormRole(e.target.value as any)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-white outline-none focus:border-orange-500 cursor-pointer">
                      {['Admin', 'Manager', 'Chef', 'Waiter', 'Host'].map(r => <option key={r}>{r}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Shift *</label>
                    <select value={formShift} onChange={e => setFormShift(e.target.value as any)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-white outline-none focus:border-orange-500 cursor-pointer">
                      {['Morning', 'Evening', 'Night'].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                {/* Branch + Department */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Branch *</label>
                    <select value={formBranch} onChange={e => setFormBranch(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-white outline-none focus:border-orange-500 cursor-pointer">
                      {BRANCHES.map(b => <option key={b}>{b}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Department</label>
                    <select value={formDepartment} onChange={e => setFormDepartment(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-white outline-none focus:border-orange-500 cursor-pointer">
                      {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                </div>

                {/* Email + Phone */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Email *</label>
                    <input type="email" required value={formEmail} onChange={e => setFormEmail(e.target.value)}
                      placeholder="staff@maxrestro.com"
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/60 px-3.5 py-2 text-xs text-white placeholder-zinc-600 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 transition-all" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Phone *</label>
                    <input type="text" required value={formPhone} onChange={e => setFormPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900/60 px-3.5 py-2 text-xs text-white placeholder-zinc-600 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 transition-all" />
                  </div>
                </div>

                {/* Joining Date + Salary */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Joining Date *</label>
                    <input type="date" required value={formJoiningDate} onChange={e => setFormJoiningDate(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs text-white outline-none focus:border-orange-500 cursor-pointer font-mono" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">Base Salary ($/mo)</label>
                    <div className="relative">
                      <DollarSign className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-600" />
                      <input type="number" min={1000} max={10000} value={formSalary} onChange={e => setFormSalary(Number(e.target.value))}
                        className="w-full rounded-lg border border-zinc-800 bg-zinc-900/60 pl-8 pr-3 py-2 text-xs text-white outline-none focus:border-orange-500 font-mono" />
                    </div>
                  </div>
                </div>

                {/* Shift preview */}
                <div>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-2">Shift Preview</label>
                  <ShiftTimingCard shift={formShift} />
                </div>

                {/* Buttons */}
                <div className="flex gap-3 pt-4 border-t border-zinc-800">
                  <button type="button" onClick={() => setIsAddModalOpen(false)}
                    className="flex-1 py-2.5 rounded-lg border border-zinc-800 font-bold text-xs text-zinc-500 hover:bg-zinc-900 hover:text-white transition-colors">
                    Cancel
                  </button>
                  <button type="submit"
                    className="flex-1 py-2.5 rounded-lg bg-orange-500 text-white font-bold text-xs hover:bg-orange-600 shadow-[0_0_15px_rgba(249,115,22,0.3)] hover:shadow-[0_0_20px_rgba(249,115,22,0.5)] transition-all">
                    {editingMember ? 'Save Changes' : 'Hire Employee'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
