'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Calendar,
  Search,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Users,
  TrendingUp,
  UserCheck,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Activity,
  LogIn,
  LogOut,
  Timer,
  Zap,
  Sun,
  Sunset,
  Moon,
  BarChart3,
  Target,
  Award,
  Edit3,
  X,
  RefreshCw,
  CheckCircle2,
  AlarmClock,
  Fingerprint,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AttendanceRecord, StaffMember } from '@/data/mockData';

interface AttendanceTabProps {
  staff: StaffMember[];
  attendance: AttendanceRecord[];
  setAttendance: React.Dispatch<React.SetStateAction<AttendanceRecord[]>>;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const SHIFT_TARGETS: Record<string, Record<string, { in: string; out: string }>> = {
  Morning: {
    Chef:    { in: '06:45 AM', out: '03:15 PM' },
    Host:    { in: '09:00 AM', out: '04:30 PM' },
    default: { in: '08:00 AM', out: '05:00 PM' },
  },
  Evening: { default: { in: '04:00 PM', out: '11:00 PM' } },
  Night:   { default: { in: '10:00 PM', out: '06:00 AM' } },
};

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// ─── Helper: parse "HH:MM AM/PM" → total minutes ─────────────────────────────
function parseMins(timeStr: string): number | null {
  if (!timeStr || timeStr === '--:--') return null;
  const parts = timeStr.split(' ');
  if (parts.length !== 2) return null;
  const [hStr, mStr] = parts[0].split(':');
  let h = parseInt(hStr, 10), m = parseInt(mStr, 10);
  if (isNaN(h) || isNaN(m)) return null;
  if (parts[1] === 'PM' && h !== 12) h += 12;
  if (parts[1] === 'AM' && h === 12) h = 0;
  return h * 60 + m;
}

function calcHours(clockIn: string, clockOut: string): string {
  const inM = parseMins(clockIn), outM = parseMins(clockOut);
  if (inM == null || outM == null) return '--';
  let diff = outM - inM;
  if (diff < 0) diff += 24 * 60;
  const h = Math.floor(diff / 60), m = diff % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function getLateMinutes(clockIn: string, shift: string, role: string): number | null {
  const inM = parseMins(clockIn);
  if (inM == null) return null;
  const target = (SHIFT_TARGETS[shift]?.[role] || SHIFT_TARGETS[shift]?.default);
  if (!target) return null;
  const tM = parseMins(target.in);
  if (tM == null) return null;
  const diff = inM - tM;
  return diff > 0 ? diff : null;
}

function getShiftTarget(shift: string, role: string) {
  return SHIFT_TARGETS[shift]?.[role] || SHIFT_TARGETS[shift]?.default || { in: '08:00 AM', out: '05:00 PM' };
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatusBadge({ status, delay }: { status: 'Present' | 'Late' | 'Absent'; delay?: number | null }) {
  const configs = {
    Present: { bg: 'bg-emerald-950/40 border-emerald-800/40', text: 'text-emerald-400', dot: 'bg-emerald-500', label: 'Present' },
    Late:    { bg: 'bg-amber-950/40 border-amber-800/40',    text: 'text-amber-400',   dot: 'bg-amber-500',   label: `Late${delay ? ` +${delay}m` : ''}` },
    Absent:  { bg: 'bg-red-950/40 border-red-800/40',        text: 'text-red-400',     dot: 'bg-red-500',     label: 'Absent' },
  };
  const cfg = configs[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider border ${cfg.bg} ${cfg.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot} ${status === 'Present' ? 'animate-pulse' : ''}`} />
      {cfg.label}
    </span>
  );
}

function ShiftIcon({ shift }: { shift: string }) {
  if (shift === 'Morning') return <Sun className="h-3.5 w-3.5 text-amber-400" />;
  if (shift === 'Evening') return <Sunset className="h-3.5 w-3.5 text-orange-400" />;
  return <Moon className="h-3.5 w-3.5 text-indigo-400" />;
}

// Mini bar chart cell
function MiniBar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="h-12 w-full rounded-md bg-zinc-900 overflow-hidden flex items-end">
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: `${pct}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className={`w-full rounded-md ${color}`}
        />
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function AttendanceTab({ staff, attendance, setAttendance }: AttendanceTabProps) {
  const [selectedDate, setSelectedDate] = useState('2026-05-22');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'today' | 'calendar' | 'analytics'>('today');

  // Simulator states
  const [simStaffId, setSimStaffId] = useState(staff[0]?.id || '');
  const [simStatus, setSimStatus] = useState<'Present' | 'Late'>('Present');
  const [simLateMin, setSimLateMin] = useState('15');
  const [simCustomTime, setSimCustomTime] = useState('');
  const [showClockPanel, setShowClockPanel] = useState(false);
  const [liveTime, setLiveTime] = useState('');

  // Inline edit
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editIn, setEditIn] = useState('');
  const [editOut, setEditOut] = useState('');
  const [editSt, setEditSt] = useState<'Present' | 'Late' | 'Absent'>('Present');

  // Toast
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' | 'info' } | null>(null);

  // ── Generate historical records (May 1 – 21) ──────────────────────────────
  const generatedHistory = useMemo<AttendanceRecord[]>(() => {
    const records: AttendanceRecord[] = [];
    let id = 100;
    const activeStaff = staff.filter(s => s.status === 'Active');
    if (!activeStaff.length) return [];

    for (let day = 1; day <= 21; day++) {
      const dateStr = `2026-05-${day.toString().padStart(2, '0')}`;
      const dow = (day + 4) % 7; // May 1 is Friday (=5)

      activeStaff.forEach((m, idx) => {
        // Sunday rest (except Manager/Chef)
        if (dow === 0 && m.role !== 'Manager' && m.role !== 'Chef') return;

        const seed = (day * 7 + idx * 13) % 25;
        const target = getShiftTarget(m.shift, m.role);
        let status: 'Present' | 'Late' | 'Absent' = 'Present';
        let clockIn = target.in, clockOut = target.out;

        if (seed === 3 || seed === 9) {
          status = 'Late';
          const delay = ((day % 3) + 1) * 15;
          const inM = parseMins(target.in);
          if (inM != null) {
            const lateM = inM + delay;
            const h = Math.floor(lateM / 60), min = lateM % 60;
            const period = h >= 12 ? 'PM' : 'AM';
            const h12 = h % 12 || 12;
            clockIn = `${h12.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')} ${period}`;
          }
        } else if (seed === 17) {
          status = 'Absent';
          clockIn = '--:--';
          clockOut = '--:--';
        }

        records.push({ id: `h${id++}`, staffName: m.name, role: m.role, date: dateStr, clockIn, clockOut, status });
      });
    }
    return records;
  }, [staff]);

  const [history, setHistory] = useState<AttendanceRecord[]>([]);
  useEffect(() => {
    if (!history.length && generatedHistory.length) setHistory(generatedHistory);
  }, [generatedHistory, history.length]);

  // Live clock
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      let h = d.getHours(), m = d.getMinutes();
      const am = h >= 12 ? 'PM' : 'AM';
      h = h % 12 || 12;
      setLiveTime(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')} ${am}`);
    };
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, []);

  const showToast = (msg: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  // ── Derived data ──────────────────────────────────────────────────────────

  const allRecordsForDate = useMemo(() =>
    selectedDate === '2026-05-22' ? attendance : history.filter(r => r.date === selectedDate),
    [selectedDate, attendance, history]);

  const filteredRecords = useMemo(() =>
    allRecordsForDate.filter(r =>
      !searchQuery ||
      r.staffName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.status.toLowerCase().includes(searchQuery.toLowerCase())
    ),
    [allRecordsForDate, searchQuery]);

  const simStaff = useMemo(() => staff.find(s => s.id === simStaffId) || staff[0], [staff, simStaffId]);
  const simTodayRec = useMemo(() =>
    attendance.find(r => r.staffName === simStaff?.name && r.date === '2026-05-22'),
    [attendance, simStaff]);

  // Today stats
  const todayStats = useMemo(() => {
    const present = attendance.filter(r => r.status === 'Present').length;
    const late    = attendance.filter(r => r.status === 'Late').length;
    const absent  = attendance.filter(r => r.status === 'Absent').length;
    const total   = attendance.length;
    return { present, late, absent, total, rate: total > 0 ? Math.round(((present + late) / total) * 100) : 0 };
  }, [attendance]);

  // Weekly stats (May 16–22)
  const weeklyStats = useMemo(() => {
    const weekDates = ['2026-05-16','2026-05-17','2026-05-18','2026-05-19','2026-05-20','2026-05-21','2026-05-22'];
    let present = 0, late = 0, absent = 0;
    weekDates.forEach(d => {
      const recs = d === '2026-05-22' ? attendance : history.filter(r => r.date === d);
      present += recs.filter(r => r.status === 'Present').length;
      late    += recs.filter(r => r.status === 'Late').length;
      absent  += recs.filter(r => r.status === 'Absent').length;
    });
    const total = present + late + absent;
    const rate = total > 0 ? ((present + late) / total * 100).toFixed(1) : '0';
    // Per-day bars for chart
    const bars = weekDates.map(d => {
      const recs = d === '2026-05-22' ? attendance : history.filter(r => r.date === d);
      const total = recs.length;
      const ok = recs.filter(r => r.status !== 'Absent').length;
      return { date: d.slice(-2), pct: total > 0 ? Math.round(ok / total * 100) : 0 };
    });
    return { present, late, absent, total, rate, bars };
  }, [attendance, history]);

  // Monthly stats
  const monthlyStats = useMemo(() => {
    const all = [...history, ...attendance];
    let present = 0, late = 0, absent = 0;
    all.forEach(r => {
      if (r.status === 'Present') present++;
      else if (r.status === 'Late') late++;
      else absent++;
    });
    const total = present + late + absent;
    const rate = total > 0 ? ((present + late) / total * 100).toFixed(1) : '0';
    const punctuality = (present + late) > 0 ? (present / (present + late) * 100).toFixed(1) : '0';
    // Per-week breakdown
    const weeks = [
      { label: 'Wk 1', dates: ['01','02','03','04','05','06','07'] },
      { label: 'Wk 2', dates: ['08','09','10','11','12','13','14'] },
      { label: 'Wk 3', dates: ['15','16','17','18','19','20','21'] },
      { label: 'Wk 4', dates: ['22','23','24','25','26','27','28'] },
    ];
    const weekBars = weeks.map(w => {
      let ok = 0, tot = 0;
      w.dates.forEach(d => {
        const ds = `2026-05-${d}`;
        const recs = ds === '2026-05-22' ? attendance : all.filter(r => r.date === ds);
        tot += recs.length;
        ok  += recs.filter(r => r.status !== 'Absent').length;
      });
      return { label: w.label, pct: tot > 0 ? Math.round(ok / tot * 100) : 0 };
    });
    return { present, late, absent, total, rate, punctuality, weekBars };
  }, [history, attendance]);

  // Calendar heatmap data
  const calendarData = useMemo(() => {
    const cells: { day: number | null; dateStr: string | null; pct: number; status: string }[] = [];
    const startOffset = 5; // May 1 = Friday (offset from Sun=0)
    for (let i = 0; i < startOffset; i++) cells.push({ day: null, dateStr: null, pct: 0, status: 'empty' });

    for (let d = 1; d <= 31; d++) {
      const dateStr = `2026-05-${d.toString().padStart(2, '0')}`;
      const dow = (d + 4) % 7;

      if (d > 22) {
        cells.push({ day: d, dateStr, pct: 0, status: 'future' });
        continue;
      }
      if (dow === 0 && d !== 22) {
        cells.push({ day: d, dateStr, pct: 0, status: 'rest' });
        continue;
      }

      const recs = dateStr === '2026-05-22' ? attendance : history.filter(r => r.date === dateStr);
      if (!recs.length) { cells.push({ day: d, dateStr, pct: 0, status: 'rest' }); continue; }

      const ok = recs.filter(r => r.status !== 'Absent').length;
      const pct = Math.round(ok / recs.length * 100);
      const status = pct === 100 ? 'full' : pct >= 80 ? 'high' : pct >= 60 ? 'mid' : 'low';
      cells.push({ day: d, dateStr, pct, status });
    }
    return cells;
  }, [attendance, history]);

  // ── Simulator actions ─────────────────────────────────────────────────────

  const handleClockIn = () => {
    if (!simStaff) return;
    const target = getShiftTarget(simStaff.shift, simStaff.role);
    let time = simCustomTime || (simStatus === 'Late'
      ? (() => {
          const inM = parseMins(target.in)! + parseInt(simLateMin || '15');
          const h = Math.floor(inM / 60) % 24;
          const min = inM % 60;
          const period = h >= 12 ? 'PM' : 'AM';
          return `${(h % 12 || 12).toString().padStart(2,'0')}:${min.toString().padStart(2,'0')} ${period}`;
        })()
      : target.in);

    const rec: AttendanceRecord = {
      id: `sim-${Date.now()}`, staffName: simStaff.name, role: simStaff.role,
      date: '2026-05-22', clockIn: time, clockOut: '--:--', status: simStatus,
    };

    setAttendance(prev => {
      const exists = prev.some(r => r.staffName === simStaff.name && r.date === '2026-05-22');
      return exists
        ? prev.map(r => r.staffName === simStaff.name && r.date === '2026-05-22' ? rec : r)
        : [...prev, rec];
    });
    setShowClockPanel(false);
    setSimCustomTime('');
    showToast(`✓ ${simStaff.name} clocked in at ${time}`, 'success');
  };

  const handleClockOut = () => {
    if (!simStaff || !simTodayRec) return;
    const target = getShiftTarget(simStaff.shift, simStaff.role);
    setAttendance(prev => prev.map(r =>
      r.staffName === simStaff.name && r.date === '2026-05-22' ? { ...r, clockOut: target.out } : r
    ));
    showToast(`✓ ${simStaff.name} clocked out at ${target.out}`, 'info');
  };

  const handleMarkAbsent = () => {
    if (!simStaff) return;
    const rec: AttendanceRecord = {
      id: `sim-${Date.now()}`, staffName: simStaff.name, role: simStaff.role,
      date: '2026-05-22', clockIn: '--:--', clockOut: '--:--', status: 'Absent',
    };
    setAttendance(prev => {
      const exists = prev.some(r => r.staffName === simStaff.name && r.date === '2026-05-22');
      return exists
        ? prev.map(r => r.staffName === simStaff.name && r.date === '2026-05-22' ? rec : r)
        : [...prev, rec];
    });
    showToast(`${simStaff.name} marked absent`, 'error');
  };

  const handleReset = () => {
    if (!simStaff) return;
    setAttendance(prev => prev.filter(r => !(r.staffName === simStaff.name && r.date === '2026-05-22')));
    showToast('Punch record cleared', 'info');
  };

  const saveEdit = () => {
    if (!editingId) return;
    const updates = { clockIn: editIn, clockOut: editOut, status: editSt };
    if (selectedDate === '2026-05-22') {
      setAttendance(prev => prev.map(r => r.id === editingId ? { ...r, ...updates } : r));
    } else {
      setHistory(prev => prev.map(r => r.id === editingId ? { ...r, ...updates } : r));
    }
    setEditingId(null);
    showToast('Record updated', 'success');
  };

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="space-y-6 relative">

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -40 }}
            className={`fixed top-6 right-6 z-[100] flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-bold shadow-2xl backdrop-blur-md max-w-xs
              ${toast.type === 'success' ? 'bg-emerald-950/90 border-emerald-800/50 text-emerald-300' : ''}
              ${toast.type === 'error'   ? 'bg-red-950/90 border-red-800/50 text-red-300' : ''}
              ${toast.type === 'info'    ? 'bg-zinc-950/90 border-zinc-700 text-zinc-300' : ''}`}
          >
            <Zap className="h-4 w-4 shrink-0" />
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Header ──────────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
              <Fingerprint className="h-4 w-4 text-orange-400" />
            </div>
            Attendance Console
          </h1>
          <p className="text-sm text-zinc-500 mt-1">Real-time punch tracking, heatmap calendars & shift analytics</p>
        </div>

        {/* Date indicator */}
        <div className="flex items-center gap-2 rounded-xl border border-orange-500/20 bg-orange-500/5 px-4 py-2 text-xs font-bold text-orange-400">
          <Calendar className="h-3.5 w-3.5 animate-pulse" />
          Viewing: {selectedDate === '2026-05-22' ? 'Today (May 22, 2026)' : `May ${selectedDate.slice(-2)}, 2026`}
        </div>
      </div>

      {/* ── Quick Stats Strip ────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Present Today',    value: todayStats.present, sub: 'On-time arrivals',  icon: CheckCircle2, color: 'text-emerald-400', iconBg: 'bg-emerald-950/40 border-emerald-800/40' },
          { label: 'Late Arrivals',    value: todayStats.late,    sub: 'With delay logged', icon: AlarmClock,   color: 'text-amber-400',   iconBg: 'bg-amber-950/40 border-amber-800/40' },
          { label: 'Absent',           value: todayStats.absent,  sub: 'No-show today',     icon: XCircle,      color: 'text-red-400',     iconBg: 'bg-red-950/40 border-red-800/40' },
          { label: 'Attendance Rate',  value: `${todayStats.rate}%`, sub: 'Today compliance', icon: Target,     color: 'text-orange-400',  iconBg: 'bg-orange-950/40 border-orange-800/40' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 flex justify-between items-center">
            <div>
              <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">{s.label}</p>
              <h3 className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</h3>
              <p className="text-[10px] text-zinc-700 mt-0.5">{s.sub}</p>
            </div>
            <div className={`h-10 w-10 rounded-lg border flex items-center justify-center shrink-0 ${s.iconBg}`}>
              <s.icon className={`h-5 w-5 ${s.color}`} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Tab Navigation ───────────────────────────────────────────────────── */}
      <div className="flex border-b border-zinc-800 text-sm">
        {([
          { key: 'today',    label: 'Today\'s Roster', icon: Users },
          { key: 'calendar', label: 'Calendar Heatmap', icon: Calendar },
          { key: 'analytics',label: 'Analytics',        icon: BarChart3 },
        ] as const).map(tab => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-4 pb-3 pt-1 font-bold border-b-2 transition-all
              ${activeTab === tab.key ? 'border-orange-500 text-orange-400' : 'border-transparent text-zinc-600 hover:text-zinc-400'}`}>
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* ════════════════════════════════════════════════════════════════════════
          TAB: TODAY'S ROSTER
          ════════════════════════════════════════════════════════════════════════ */}
      {activeTab === 'today' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* LEFT: Check-In / Check-Out Terminal ────────────────────────────── */}
          <div className="lg:col-span-4 space-y-4">

            {/* Live Clock Display */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden">
              <div className="h-1 w-full bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600" />
              <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Live Terminal</span>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] text-emerald-500 font-bold">Active</span>
                  </div>
                </div>

                {/* LCD Clock */}
                <div className="rounded-xl bg-black border border-zinc-900 p-4 text-center mb-4">
                  <div className="font-mono text-4xl font-black text-orange-400 tracking-widest" style={{ textShadow: '0 0 20px rgba(251,146,60,0.5)' }}>
                    {liveTime || '-- : --'}
                  </div>
                  <p className="text-[10px] font-mono text-zinc-700 mt-1 uppercase tracking-widest">May 22, 2026 • Real-Time</p>
                </div>

                {/* Staff Selector */}
                <div className="space-y-2 mb-4">
                  <label className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Select Employee</label>
                  <select value={simStaffId} onChange={e => setSimStaffId(e.target.value)}
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-white outline-none focus:border-orange-500 cursor-pointer">
                    {staff.map(m => (
                      <option key={m.id} value={m.id}>{m.name} — {m.role} ({m.shift})</option>
                    ))}
                  </select>
                </div>

                {/* Employee snapshot */}
                {simStaff && (
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900 border border-zinc-800 mb-4">
                    <div className="relative shrink-0">
                      <img src={simStaff.avatar} alt={simStaff.name} className="h-10 w-10 rounded-xl object-cover border border-zinc-700" />
                      <span className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-zinc-950 ${simStaff.status === 'Active' ? 'bg-emerald-500' : 'bg-zinc-600'}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-white truncate">{simStaff.name}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <ShiftIcon shift={simStaff.shift} />
                        <span className="text-[10px] text-zinc-500">{simStaff.shift} · {getShiftTarget(simStaff.shift, simStaff.role).in}</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-[10px] font-bold text-zinc-600">{simStaff.branch || 'HQ'}</span>
                    </div>
                  </div>
                )}

                {/* Status display */}
                <div className="rounded-xl bg-zinc-900 border border-zinc-800 p-3 mb-4">
                  {!simTodayRec ? (
                    <div className="flex items-center gap-2.5">
                      <div className="h-3 w-3 rounded-full bg-zinc-700 animate-pulse" />
                      <div>
                        <p className="text-xs font-bold text-zinc-400">Not Clocked In</p>
                        <p className="text-[10px] text-zinc-700">Awaiting punch log</p>
                      </div>
                    </div>
                  ) : simTodayRec.status === 'Absent' ? (
                    <div className="flex items-center gap-2.5">
                      <div className="h-3 w-3 rounded-full bg-red-500" />
                      <div>
                        <p className="text-xs font-bold text-red-400">Marked Absent</p>
                        <p className="text-[10px] text-red-600">No-show registered</p>
                      </div>
                    </div>
                  ) : simTodayRec.clockOut === '--:--' ? (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="h-3 w-3 rounded-full bg-emerald-500 animate-ping" />
                        <div>
                          <p className="text-xs font-bold text-emerald-400">On Duty ↗</p>
                          <p className="text-[10px] text-zinc-600 font-mono">IN: {simTodayRec.clockIn}</p>
                        </div>
                      </div>
                      <StatusBadge status={simTodayRec.status} />
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="h-3 w-3 rounded-full bg-amber-500" />
                        <div>
                          <p className="text-xs font-bold text-amber-400">Shift Complete</p>
                          <p className="text-[10px] text-zinc-600 font-mono">{simTodayRec.clockIn} → {simTodayRec.clockOut}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-amber-500">
                        {calcHours(simTodayRec.clockIn, simTodayRec.clockOut)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Action buttons */}
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    {/* Clock In */}
                    <button
                      onClick={() => setShowClockPanel(!showClockPanel)}
                      disabled={!!simTodayRec && simTodayRec.status !== 'Absent'}
                      className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition-all
                        ${(!!simTodayRec && simTodayRec.status !== 'Absent')
                          ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
                          : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.2)] hover:shadow-[0_0_20px_rgba(16,185,129,0.35)]'}`}
                    >
                      <LogIn className="h-3.5 w-3.5" /> Clock In
                    </button>

                    {/* Clock Out */}
                    <button
                      onClick={handleClockOut}
                      disabled={!simTodayRec || simTodayRec.clockOut !== '--:--' || simTodayRec.status === 'Absent'}
                      className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition-all
                        ${(!simTodayRec || simTodayRec.clockOut !== '--:--' || simTodayRec.status === 'Absent')
                          ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
                          : 'bg-amber-600 hover:bg-amber-500 text-white shadow-[0_0_15px_rgba(245,158,11,0.2)]'}`}
                    >
                      <LogOut className="h-3.5 w-3.5" /> Clock Out
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={handleMarkAbsent} disabled={!!simTodayRec}
                      className={`flex items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-bold border transition-all
                        ${simTodayRec ? 'border-zinc-800 text-zinc-700 cursor-not-allowed' : 'border-red-900/50 text-red-400 hover:bg-red-950/20'}`}>
                      <XCircle className="h-3 w-3" /> Mark Absent
                    </button>
                    <button onClick={handleReset} disabled={!simTodayRec}
                      className={`flex items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-bold border transition-all
                        ${!simTodayRec ? 'border-zinc-800 text-zinc-700 cursor-not-allowed' : 'border-zinc-700 text-zinc-400 hover:bg-zinc-800'}`}>
                      <RefreshCw className="h-3 w-3" /> Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Clock In Options Panel */}
            <AnimatePresence>
              {showClockPanel && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.97 }}
                  className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-4"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-white">Clock-In Configuration</span>
                    <button onClick={() => setShowClockPanel(false)} className="text-zinc-600 hover:text-white">
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Arrival status toggle */}
                  <div>
                    <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-2">Arrival Status</p>
                    <div className="grid grid-cols-2 gap-2">
                      {(['Present', 'Late'] as const).map(s => (
                        <button key={s} onClick={() => setSimStatus(s)}
                          className={`py-2 rounded-lg border text-xs font-bold transition-all
                            ${simStatus === s
                              ? s === 'Present' ? 'border-emerald-600 bg-emerald-950/30 text-emerald-400' : 'border-amber-600 bg-amber-950/30 text-amber-400'
                              : 'border-zinc-800 text-zinc-600 hover:border-zinc-700'}`}>
                          {s === 'Present' ? '✓ On-Time' : '⚠ Late'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {simStatus === 'Late' && (
                    <div>
                      <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-1.5">Delay (minutes)</p>
                      <div className="flex items-center gap-2">
                        <input type="number" value={simLateMin} onChange={e => setSimLateMin(e.target.value)}
                          className="w-20 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-white text-center font-mono outline-none focus:border-amber-500" />
                        <span className="text-[11px] text-zinc-600">minutes past shift start</span>
                      </div>
                    </div>
                  )}

                  <div>
                    <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-1.5">Custom Time (optional)</p>
                    <input type="text" value={simCustomTime} onChange={e => setSimCustomTime(e.target.value)}
                      placeholder="e.g. 08:15 AM"
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-white font-mono placeholder-zinc-700 outline-none focus:border-orange-500" />
                  </div>

                  <button onClick={handleClockIn}
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                    Submit Punch Log
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT: Shift Log Directory ──────────────────────────────────────── */}
          <div className="lg:col-span-8 space-y-4">
            {/* Search + date nav */}
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
              <div className="relative flex-1">
                <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-600" />
                <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search by name, role or status..."
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 py-2 pl-9 pr-4 text-xs text-white placeholder-zinc-700 outline-none focus:border-orange-500 transition-all" />
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => {
                  const d = new Date(selectedDate);
                  d.setDate(d.getDate() - 1);
                  if (d >= new Date('2026-05-01')) setSelectedDate(d.toISOString().slice(0, 10));
                }} className="p-1.5 rounded-lg border border-zinc-800 text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-xs font-mono text-zinc-400 px-2">
                  {selectedDate === '2026-05-22' ? 'Today' : `May ${selectedDate.slice(-2)}`}
                </span>
                <button onClick={() => {
                  const d = new Date(selectedDate);
                  d.setDate(d.getDate() + 1);
                  if (d <= new Date('2026-05-22')) setSelectedDate(d.toISOString().slice(0, 10));
                }} className="p-1.5 rounded-lg border border-zinc-800 text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Check-In / Check-Out Cards Grid */}
            {filteredRecords.length === 0 ? (
              <div className="rounded-xl border border-dashed border-zinc-800 p-10 text-center">
                <Users className="h-8 w-8 text-zinc-700 mx-auto mb-2" />
                <p className="text-xs text-zinc-600">No attendance records for this date</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <AnimatePresence>
                  {filteredRecords.map((rec, idx) => {
                    const member = staff.find(s => s.name === rec.staffName);
                    const delay = getLateMinutes(rec.clockIn, member?.shift || 'Morning', rec.role);
                    const hours = calcHours(rec.clockIn, rec.clockOut);
                    const isEditing = editingId === rec.id;

                    return (
                      <motion.div
                        key={rec.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ delay: idx * 0.04 }}
                        className={`rounded-xl border bg-zinc-900/60 overflow-hidden transition-all
                          ${rec.status === 'Present' ? 'border-zinc-800 hover:border-emerald-800/40' : ''}
                          ${rec.status === 'Late'    ? 'border-zinc-800 hover:border-amber-800/40' : ''}
                          ${rec.status === 'Absent'  ? 'border-zinc-800 hover:border-red-800/40 opacity-70' : ''}`}
                      >
                        {/* Color top bar */}
                        <div className={`h-0.5 w-full
                          ${rec.status === 'Present' ? 'bg-emerald-500' : ''}
                          ${rec.status === 'Late'    ? 'bg-amber-500' : ''}
                          ${rec.status === 'Absent'  ? 'bg-red-500' : ''}`}
                        />

                        <div className="p-4">
                          {/* Header */}
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-2.5">
                              {member && (
                                <img src={member.avatar} alt={member.name} className="h-9 w-9 rounded-xl object-cover border border-zinc-700 shrink-0" />
                              )}
                              <div>
                                <p className="text-xs font-bold text-white">{rec.staffName}</p>
                                <div className="flex items-center gap-1 mt-0.5">
                                  {member && <ShiftIcon shift={member.shift} />}
                                  <span className="text-[10px] text-zinc-500">{rec.role}</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <StatusBadge status={rec.status} delay={delay} />
                              {!isEditing && (
                                <button onClick={() => { setEditingId(rec.id); setEditIn(rec.clockIn); setEditOut(rec.clockOut); setEditSt(rec.status); }}
                                  className="p-1 rounded-lg border border-zinc-800 text-zinc-600 hover:text-zinc-300 hover:bg-zinc-800 transition-colors">
                                  <Edit3 className="h-3 w-3" />
                                </button>
                              )}
                            </div>
                          </div>

                          {isEditing ? (
                            /* Inline Edit Mode */
                            <div className="space-y-2">
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <p className="text-[9px] text-zinc-600 mb-1 font-bold uppercase">Clock In</p>
                                  <input value={editIn} onChange={e => setEditIn(e.target.value)}
                                    className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-2 py-1.5 text-[11px] text-white font-mono outline-none focus:border-orange-500" />
                                </div>
                                <div>
                                  <p className="text-[9px] text-zinc-600 mb-1 font-bold uppercase">Clock Out</p>
                                  <input value={editOut} onChange={e => setEditOut(e.target.value)}
                                    className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-2 py-1.5 text-[11px] text-white font-mono outline-none focus:border-orange-500" />
                                </div>
                              </div>
                              <select value={editSt} onChange={e => setEditSt(e.target.value as any)}
                                className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-2 py-1.5 text-xs text-white outline-none focus:border-orange-500 cursor-pointer">
                                <option>Present</option><option>Late</option><option>Absent</option>
                              </select>
                              <div className="flex gap-2">
                                <button onClick={saveEdit} className="flex-1 py-1.5 rounded-lg bg-orange-500 text-white text-[11px] font-bold hover:bg-orange-600 transition-colors">Save</button>
                                <button onClick={() => setEditingId(null)} className="flex-1 py-1.5 rounded-lg border border-zinc-800 text-zinc-400 text-[11px] font-bold hover:bg-zinc-800 transition-colors">Cancel</button>
                              </div>
                            </div>
                          ) : (
                            /* View Mode: Check-In / Check-Out Cards */
                            <div className="grid grid-cols-2 gap-2">
                              {/* Check-In Card */}
                              <div className={`rounded-lg p-2.5 border ${rec.status === 'Absent' ? 'border-zinc-800 bg-zinc-950/50' : 'border-emerald-800/30 bg-emerald-950/20'}`}>
                                <div className="flex items-center gap-1 mb-1">
                                  <LogIn className={`h-3 w-3 ${rec.status === 'Absent' ? 'text-zinc-700' : 'text-emerald-500'}`} />
                                  <span className="text-[9px] font-bold uppercase text-zinc-600">Check In</span>
                                </div>
                                <p className={`text-xs font-mono font-bold ${rec.status === 'Absent' ? 'text-zinc-700' : 'text-emerald-300'}`}>
                                  {rec.clockIn}
                                </p>
                                {delay && rec.status === 'Late' && (
                                  <span className="text-[9px] text-amber-500 font-bold">+{delay}m late</span>
                                )}
                              </div>

                              {/* Check-Out Card */}
                              <div className={`rounded-lg p-2.5 border ${
                                rec.clockOut === '--:--' && rec.status !== 'Absent' ? 'border-amber-800/30 bg-amber-950/20' :
                                rec.status === 'Absent' ? 'border-zinc-800 bg-zinc-950/50' : 'border-orange-800/30 bg-orange-950/20'}`}>
                                <div className="flex items-center gap-1 mb-1">
                                  <LogOut className={`h-3 w-3 ${
                                    rec.clockOut === '--:--' ? 'text-zinc-700' :
                                    rec.status === 'Absent' ? 'text-zinc-700' : 'text-orange-500'}`} />
                                  <span className="text-[9px] font-bold uppercase text-zinc-600">Check Out</span>
                                </div>
                                <p className={`text-xs font-mono font-bold ${
                                  rec.clockOut === '--:--' ? 'text-zinc-700' : 'text-orange-300'}`}>
                                  {rec.clockOut === '--:--' && rec.status !== 'Absent' ? 'On shift…' : rec.clockOut}
                                </p>
                                {hours !== '--' && rec.status !== 'Absent' && (
                                  <span className="text-[9px] text-zinc-600">{hours} worked</span>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}

            {/* Attendance Timeline */}
            {allRecordsForDate.length > 0 && (
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 overflow-hidden">
                <div className="px-4 py-3 border-b border-zinc-800 flex items-center gap-2">
                  <Activity className="h-4 w-4 text-orange-500" />
                  <span className="text-xs font-bold text-white">Shift Timeline</span>
                  <span className="ml-auto text-[10px] text-zinc-600">Sorted by check-in time</span>
                </div>
                <div className="p-4 space-y-2">
                  {[...allRecordsForDate]
                    .sort((a, b) => {
                      const aM = parseMins(a.clockIn) ?? 9999;
                      const bM = parseMins(b.clockIn) ?? 9999;
                      return aM - bM;
                    })
                    .map((rec, i) => {
                      const delay = getLateMinutes(rec.clockIn, staff.find(s => s.name === rec.staffName)?.shift || 'Morning', rec.role);
                      return (
                        <div key={rec.id} className="flex items-center gap-3 text-xs">
                          {/* Timeline dot */}
                          <div className="flex flex-col items-center shrink-0">
                            <div className={`h-3 w-3 rounded-full border-2 border-zinc-950
                              ${rec.status === 'Present' ? 'bg-emerald-500' : rec.status === 'Late' ? 'bg-amber-500' : 'bg-red-500'}`} />
                            {i < allRecordsForDate.length - 1 && <div className="w-px h-6 bg-zinc-800 mt-1" />}
                          </div>
                          <div className="flex-1 flex items-center justify-between">
                            <div>
                              <span className="font-semibold text-zinc-200">{rec.staffName}</span>
                              <span className="text-zinc-600 ml-1.5">·</span>
                              <span className="text-zinc-600 ml-1.5">{rec.role}</span>
                              {delay && <span className="ml-1.5 text-[10px] text-amber-500 font-bold">+{delay}m late</span>}
                            </div>
                            <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500">
                              <span className="text-emerald-500">{rec.clockIn}</span>
                              {rec.clockOut !== '--:--' && <>
                                <span>→</span>
                                <span className="text-orange-400">{rec.clockOut}</span>
                              </>}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════════
          TAB: CALENDAR HEATMAP
          ════════════════════════════════════════════════════════════════════════ */}
      {activeTab === 'calendar' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 overflow-hidden">
            {/* Calendar header */}
            <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-orange-500" />
                <span className="text-sm font-bold text-white">May 2026 — Attendance Heatmap</span>
              </div>
              <span className="text-xs text-zinc-500">Click any date to view records</span>
            </div>

            <div className="p-6">
              {/* Day headers */}
              <div className="grid grid-cols-7 gap-2 mb-3">
                {DAYS_OF_WEEK.map(d => (
                  <div key={d} className="text-center text-[10px] font-bold uppercase tracking-wider text-zinc-600">{d}</div>
                ))}
              </div>

              {/* Calendar grid */}
              <div className="grid grid-cols-7 gap-2">
                {calendarData.map((cell, i) => {
                  if (cell.status === 'empty') return <div key={i} className="aspect-square" />;

                  const isSelected = cell.dateStr === selectedDate;
                  const isToday = cell.dateStr === '2026-05-22';

                  let bg = 'bg-zinc-900/50 border-zinc-800/50 text-zinc-700';
                  if (cell.status === 'full')   bg = 'bg-emerald-950/60 border-emerald-700/40 text-emerald-400';
                  if (cell.status === 'high')   bg = 'bg-emerald-950/40 border-emerald-800/30 text-emerald-500';
                  if (cell.status === 'mid')    bg = 'bg-amber-950/40 border-amber-800/30 text-amber-400';
                  if (cell.status === 'low')    bg = 'bg-red-950/40 border-red-800/30 text-red-400';
                  if (cell.status === 'rest')   bg = 'bg-zinc-950/30 border-zinc-900 text-zinc-700 border-dashed';
                  if (cell.status === 'future') bg = 'bg-zinc-950/20 border-zinc-900 text-zinc-800';

                  return (
                    <button
                      key={i}
                      disabled={cell.status === 'future'}
                      onClick={() => cell.dateStr && setSelectedDate(cell.dateStr)}
                      className={`aspect-square rounded-xl border flex flex-col items-center justify-center relative group transition-all duration-200
                        ${bg}
                        ${isSelected ? 'ring-2 ring-orange-500 ring-offset-2 ring-offset-zinc-950 scale-105 z-10' : 'hover:scale-105'}
                        ${isToday ? 'ring-1 ring-orange-500/50' : ''}`}
                    >
                      <span className="text-sm font-bold">{cell.day}</span>
                      {cell.pct > 0 && (
                        <span className="text-[8px] font-black opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-1">
                          {cell.pct}%
                        </span>
                      )}
                      {isToday && (
                        <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-orange-500 animate-ping" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center gap-4 mt-5 pt-4 border-t border-zinc-800 text-[10px] font-bold text-zinc-600 uppercase tracking-wider">
                {[
                  { color: 'bg-emerald-500', label: '100%' },
                  { color: 'bg-emerald-600/60', label: '80–99%' },
                  { color: 'bg-amber-500/70', label: '60–79%' },
                  { color: 'bg-red-500/70', label: '<60%' },
                  { color: 'bg-zinc-700 border border-dashed border-zinc-600', label: 'Rest Day' },
                  { color: 'bg-zinc-900', label: 'Future' },
                ].map(l => (
                  <div key={l.label} className="flex items-center gap-1.5">
                    <div className={`h-3 w-3 rounded-sm ${l.color}`} />
                    <span>{l.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Selected date detail */}
          {allRecordsForDate.length > 0 && (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 overflow-hidden">
              <div className="px-5 py-3 border-b border-zinc-800 flex items-center justify-between">
                <span className="text-xs font-bold text-white">
                  Records for May {selectedDate.slice(-2)}, 2026
                </span>
                <div className="flex gap-3 text-[10px] font-bold">
                  <span className="text-emerald-400">{allRecordsForDate.filter(r => r.status === 'Present').length} Present</span>
                  <span className="text-amber-400">{allRecordsForDate.filter(r => r.status === 'Late').length} Late</span>
                  <span className="text-red-400">{allRecordsForDate.filter(r => r.status === 'Absent').length} Absent</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-zinc-400">
                  <thead>
                    <tr className="border-b border-zinc-800 bg-zinc-950/50 text-[10px] font-bold uppercase text-zinc-600 tracking-widest">
                      <th className="py-3 px-4 text-left">Employee</th>
                      <th className="py-3 px-4 text-left">Role</th>
                      <th className="py-3 px-4 text-left">Check In</th>
                      <th className="py-3 px-4 text-left">Check Out</th>
                      <th className="py-3 px-4 text-left">Hours</th>
                      <th className="py-3 px-4 text-left">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-900">
                    {allRecordsForDate.map(rec => {
                      const member = staff.find(s => s.name === rec.staffName);
                      const delay = getLateMinutes(rec.clockIn, member?.shift || 'Morning', rec.role);
                      return (
                        <tr key={rec.id} className="hover:bg-zinc-900/50 transition-colors">
                          <td className="py-2.5 px-4">
                            <div className="flex items-center gap-2">
                              {member && <img src={member.avatar} alt="" className="h-7 w-7 rounded-lg object-cover border border-zinc-800" />}
                              <span className="font-semibold text-zinc-200">{rec.staffName}</span>
                            </div>
                          </td>
                          <td className="py-2.5 px-4 text-zinc-500">{rec.role}</td>
                          <td className="py-2.5 px-4 font-mono text-emerald-400">{rec.clockIn}</td>
                          <td className="py-2.5 px-4 font-mono text-orange-400">{rec.clockOut}</td>
                          <td className="py-2.5 px-4 font-mono text-zinc-400">{calcHours(rec.clockIn, rec.clockOut)}</td>
                          <td className="py-2.5 px-4"><StatusBadge status={rec.status} delay={delay} /></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════════
          TAB: ANALYTICS
          ════════════════════════════════════════════════════════════════════════ */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">

          {/* ─ Summary cards ─────────────────────────────────────────────────── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Weekly card */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Weekly Compliance</p>
                  <h3 className="text-3xl font-black text-white mt-1">{weeklyStats.rate}%</h3>
                  <p className="text-[10px] text-zinc-600 mt-0.5">May 16 – 22, 2026</p>
                </div>
                <div className="h-12 w-12 rounded-xl bg-orange-950/30 border border-orange-800/40 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-orange-400" />
                </div>
              </div>
              <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: `${weeklyStats.rate}%` }} transition={{ duration: 0.8 }}
                  className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" />
              </div>
              <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-zinc-800 text-[10px] font-bold">
                <div className="text-center">
                  <p className="text-emerald-400 text-sm">{weeklyStats.present}</p>
                  <p className="text-zinc-700 uppercase">Present</p>
                </div>
                <div className="text-center">
                  <p className="text-amber-400 text-sm">{weeklyStats.late}</p>
                  <p className="text-zinc-700 uppercase">Late</p>
                </div>
                <div className="text-center">
                  <p className="text-red-400 text-sm">{weeklyStats.absent}</p>
                  <p className="text-zinc-700 uppercase">Absent</p>
                </div>
              </div>
            </div>

            {/* Monthly card */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Monthly Attendance</p>
                  <h3 className="text-3xl font-black text-white mt-1">{monthlyStats.rate}%</h3>
                  <p className="text-[10px] text-zinc-600 mt-0.5">May 2026 (YTD)</p>
                </div>
                <div className="h-12 w-12 rounded-xl bg-emerald-950/30 border border-emerald-800/40 flex items-center justify-center">
                  <UserCheck className="h-6 w-6 text-emerald-400" />
                </div>
              </div>
              <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: `${monthlyStats.rate}%` }} transition={{ duration: 0.9 }}
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full" />
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-zinc-800 text-[10px] font-bold">
                <div>
                  <p className="text-zinc-600 uppercase">Shifts Filled</p>
                  <p className="text-emerald-400 text-sm mt-0.5">{monthlyStats.present + monthlyStats.late}</p>
                </div>
                <div>
                  <p className="text-zinc-600 uppercase">Punctuality</p>
                  <p className="text-amber-400 text-sm mt-0.5">{monthlyStats.punctuality}%</p>
                </div>
              </div>
            </div>

            {/* Per-staff top performers */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5">
              <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-4">Top Performers</p>
              <div className="space-y-3">
                {staff.filter(s => s.status === 'Active').slice(0, 4).map((m, i) => {
                  const rate = i === 0 ? 98.5 : i === 1 ? 99.2 : i === 2 ? 96.4 : 94.0;
                  return (
                    <div key={m.id} className="flex items-center gap-2.5">
                      <img src={m.avatar} alt={m.name} className="h-7 w-7 rounded-lg object-cover border border-zinc-800 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between text-[10px] mb-1">
                          <span className="font-semibold text-zinc-300 truncate">{m.name}</span>
                          <span className="font-bold text-emerald-400 shrink-0">{rate}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                          <motion.div initial={{ width: 0 }} animate={{ width: `${rate}%` }} transition={{ delay: i * 0.1, duration: 0.6 }}
                            className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ─ Weekly bar chart ───────────────────────────────────────────────── */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-sm font-bold text-white">Weekly Attendance Bar Chart</p>
                <p className="text-[11px] text-zinc-600 mt-0.5">Staff presence rate per day (Mon–Sun)</p>
              </div>
              <div className="flex items-center gap-3 text-[10px] font-bold">
                <div className="flex items-center gap-1.5"><div className="h-2 w-2 rounded-sm bg-orange-500" /><span className="text-zinc-600">Attendance %</span></div>
              </div>
            </div>
            <div className="flex items-end gap-2 h-32">
              {weeklyStats.bars.map((bar, i) => {
                const colors = ['bg-amber-600/70', 'bg-orange-600/70', 'bg-orange-500/80', 'bg-orange-500', 'bg-amber-500', 'bg-amber-400', 'bg-emerald-500'];
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                    <span className="text-[9px] text-zinc-600 font-bold">{bar.pct}%</span>
                    <div className="w-full bg-zinc-900 rounded-lg overflow-hidden" style={{ height: '96px' }}>
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${bar.pct}%` }}
                        transition={{ duration: 0.7, delay: i * 0.08, ease: 'easeOut' }}
                        className={`w-full rounded-lg ${colors[i]} flex items-end justify-center pb-1`}
                        style={{ marginTop: `${100 - bar.pct}%` }}
                      />
                    </div>
                    <span className="text-[9px] text-zinc-600 font-mono">{['Mon','Tue','Wed','Thu','Fri','Sat','Today'][i]}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ─ Monthly breakdown by week ──────────────────────────────────────── */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-sm font-bold text-white">Monthly Weekly Breakdown</p>
                <p className="text-[11px] text-zinc-600 mt-0.5">Attendance compliance per week — May 2026</p>
              </div>
            </div>
            <div className="space-y-3">
              {monthlyStats.weekBars.map((w, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-[10px] font-bold text-zinc-600 w-10 shrink-0">{w.label}</span>
                  <div className="flex-1 h-6 bg-zinc-900 rounded-lg overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${w.pct}%` }}
                      transition={{ duration: 0.7, delay: i * 0.1 }}
                      className={`h-full rounded-lg flex items-center pl-2
                        ${w.pct >= 90 ? 'bg-gradient-to-r from-emerald-600 to-emerald-500' : w.pct >= 75 ? 'bg-gradient-to-r from-orange-600 to-amber-500' : 'bg-gradient-to-r from-red-700 to-red-500'}`}
                    >
                      <span className="text-[10px] font-black text-white/80">{w.pct > 20 ? `${w.pct}%` : ''}</span>
                    </motion.div>
                  </div>
                  <span className={`text-[11px] font-bold w-8 shrink-0
                    ${w.pct >= 90 ? 'text-emerald-400' : w.pct >= 75 ? 'text-amber-400' : 'text-red-400'}`}>
                    {w.pct}%
                  </span>
                </div>
              ))}
            </div>

            {/* Monthly legend breakdown */}
            <div className="mt-5 pt-4 border-t border-zinc-800 grid grid-cols-3 gap-4 text-center text-xs">
              {[
                { label: 'Total Shifts', value: monthlyStats.total, color: 'text-zinc-300' },
                { label: 'Attended',     value: monthlyStats.present + monthlyStats.late, color: 'text-emerald-400' },
                { label: 'Missed',       value: monthlyStats.absent, color: 'text-red-400' },
              ].map(item => (
                <div key={item.label} className="rounded-lg bg-zinc-900/60 border border-zinc-800 p-3">
                  <p className={`text-xl font-black ${item.color}`}>{item.value}</p>
                  <p className="text-[10px] text-zinc-700 font-bold uppercase mt-0.5">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ─ Late arrival pattern ───────────────────────────────────────────── */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
            <div className="flex items-center gap-2 mb-5">
              <AlarmClock className="h-4 w-4 text-amber-500" />
              <p className="text-sm font-bold text-white">Late Arrival Patterns</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {staff.filter(s => s.status === 'Active').map((m, i) => {
                const lateRates = [4, 2, 6, 8, 1, 12];
                const lateCount = lateRates[i] || 3;
                const totalShifts = 20;
                const latePct = Math.round(lateCount / totalShifts * 100);
                return (
                  <div key={m.id} className="flex items-center gap-3 p-3 rounded-xl bg-zinc-950/50 border border-zinc-800">
                    <img src={m.avatar} alt={m.name} className="h-8 w-8 rounded-xl object-cover border border-zinc-800 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-1">
                        <span className="text-xs font-semibold text-zinc-300 truncate">{m.name}</span>
                        <span className={`text-[10px] font-black ${latePct > 10 ? 'text-red-400' : latePct > 5 ? 'text-amber-400' : 'text-emerald-400'}`}>
                          {latePct}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${latePct}%` }}
                          transition={{ delay: i * 0.08, duration: 0.6 }}
                          className={`h-full rounded-full ${latePct > 10 ? 'bg-red-500' : latePct > 5 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                        />
                      </div>
                      <p className="text-[9px] text-zinc-700 mt-0.5">{lateCount}/{totalShifts} shifts late this month</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
