'use client';

import React, { useState } from 'react';
import { 
  DollarSign, 
  Search, 
  CreditCard, 
  Check, 
  ArrowRight,
  TrendingUp,
  Percent,
  Sparkles,
  Calculator,
  ShieldAlert,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SalaryRecord } from '@/data/mockData';

interface SalaryTabProps {
  salary: SalaryRecord[];
  setSalary: React.Dispatch<React.SetStateAction<SalaryRecord[]>>;
}

export default function SalaryTab({ salary, setSalary }: SalaryTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [processingId, setProcessingId] = useState<string | null>(null);

  const filteredSalary = salary.filter(record => 
    record.staffName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    record.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    record.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePaySalary = (id: string) => {
    setProcessingId(id);

    // Simulate payout processing
    setTimeout(() => {
      setSalary(prev => prev.map(rec => 
        rec.id === id ? { ...rec, status: 'Paid' } : rec
      ));
      setProcessingId(null);
    }, 1500);
  };

  const totalPayrollValue = salary.reduce((sum, r) => sum + r.netPay, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Payroll Manager</h1>
        <p className="text-sm text-zinc-500">Review employee basic pay, calculate overtime bonuses, and distribute salaries</p>
      </div>

      {/* Stats Summary Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 flex justify-between items-center">
          <div>
            <span className="text-xs font-semibold text-zinc-400 uppercase">Monthly Payroll Value</span>
            <h3 className="text-xl font-bold mt-1">${totalPayrollValue.toLocaleString()}</h3>
          </div>
          <Calculator className="h-5 w-5 text-orange-500" />
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 flex justify-between items-center">
          <div>
            <span className="text-xs font-semibold text-zinc-400 uppercase">Pending Salaries</span>
            <h3 className="text-xl font-bold text-amber-500 mt-1">
              {salary.filter(s => s.status === 'Pending').length} employees
            </h3>
          </div>
          <ShieldAlert className="h-5 w-5 text-amber-500" />
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900 flex justify-between items-center">
          <div>
            <span className="text-xs font-semibold text-zinc-400 uppercase">Paid this month</span>
            <h3 className="text-xl font-bold text-emerald-500 mt-1">
              {salary.filter(s => s.status === 'Paid').length} employees
            </h3>
          </div>
          <Check className="h-5 w-5 text-emerald-500" />
        </div>
      </div>

      {/* Search Input */}
      <div className="relative max-w-sm">
        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <input 
          type="text"
          placeholder="Search staff, role..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="w-full rounded-lg border border-zinc-200 bg-white py-1.5 pl-9 pr-4 text-sm outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 dark:border-zinc-800 dark:bg-zinc-900"
        />
      </div>

      {/* Salary Table */}
      <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden shadow-2xs dark:border-zinc-800 dark:bg-zinc-900">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-zinc-100 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-900/50 text-xs font-bold uppercase tracking-wider text-zinc-400">
                <th className="py-3 px-5">Staff Member</th>
                <th className="py-3 px-5">Base Salary</th>
                <th className="py-3 px-5">Overtime Hours</th>
                <th className="py-3 px-5">Bonus / Incentives</th>
                <th className="py-3 px-5">Net Payable</th>
                <th className="py-3 px-5">Status</th>
                <th className="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {filteredSalary.map(record => (
                <tr key={record.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30 transition-colors">
                  {/* Staff Name */}
                  <td className="py-4 px-5">
                    <span className="font-semibold text-zinc-850 dark:text-zinc-100 block">{record.staffName}</span>
                    <span className="text-[10px] text-zinc-400 font-semibold uppercase">{record.role}</span>
                  </td>
                  {/* Base Pay */}
                  <td className="py-4 px-5 font-mono text-zinc-650 dark:text-zinc-400">
                    ${record.baseSalary.toFixed(2)}
                  </td>
                  {/* Overtime */}
                  <td className="py-4 px-5 font-mono text-zinc-500">
                    {record.overtimeHours} hrs
                  </td>
                  {/* Bonus */}
                  <td className="py-4 px-5 font-mono text-emerald-600 dark:text-emerald-400">
                    +${record.bonus.toFixed(2)}
                  </td>
                  {/* Net Pay */}
                  <td className="py-4 px-5 font-bold font-mono">
                    ${record.netPay.toFixed(2)}
                  </td>
                  {/* Status Badge */}
                  <td className="py-4 px-5">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold border
                      ${record.status === 'Paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400' : ''}
                      ${record.status === 'Processing' ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/20 dark:text-blue-400' : ''}
                      ${record.status === 'Pending' ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400' : ''}
                    `}>
                      {record.status}
                    </span>
                  </td>
                  {/* Action trigger */}
                  <td className="py-4 px-5 text-right">
                    {record.status !== 'Paid' ? (
                      <button 
                        disabled={processingId === record.id}
                        onClick={() => handlePaySalary(record.id)}
                        className="inline-flex items-center space-x-1 rounded-lg bg-orange-500 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-orange-600 disabled:bg-zinc-100 disabled:text-zinc-400 dark:disabled:bg-zinc-800 transition-all shadow-xs"
                      >
                        {processingId === record.id ? (
                          <>
                            <Loader2 className="h-3 w-3 animate-spin mr-1" />
                            <span>Wiring funds...</span>
                          </>
                        ) : (
                          <>
                            <CreditCard className="h-3 w-3 mr-1" />
                            <span>Process Payout</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <span className="text-xs text-zinc-400 font-semibold flex items-center justify-end">
                        <Sparkles className="mr-1 h-3.5 w-3.5 text-amber-500" /> Paid
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
