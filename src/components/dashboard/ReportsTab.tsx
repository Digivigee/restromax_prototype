'use client';

import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  FileText, 
  Printer, 
  Download, 
  ChevronRight, 
  Clock, 
  Calendar,
  Sparkles,
  Search,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ReportsTabProps {
  settings: any;
}

export default function ReportsTab({ settings }: ReportsTabProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [exportComplete, setExportComplete] = useState(false);
  const [selectedReportType, setSelectedReportType] = useState('Daily Sales Summary');

  const handleExport = () => {
    setIsExporting(true);
    setExportComplete(false);

    // Simulate PDF generation
    setTimeout(() => {
      setIsExporting(false);
      setExportComplete(true);
      setTimeout(() => setExportComplete(false), 2500);
    }, 2000);
  };

  const reportTypes = [
    { name: 'Daily Sales Summary', desc: 'Breakdown of transactions, cash flow, and categories.', date: 'Today' },
    { name: 'Menu Item Performance', desc: 'Ranking of best sellers, quantities sold, margins.', date: 'This Week' },
    { name: 'Kitchen Performance Log', desc: 'Average preparation time, delay logs, order speed.', date: 'This Month' },
    { name: 'Customer Sentiment Analytics', desc: 'Loyalty ratings, review summaries, VIP signups.', date: 'Quarterly' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Business Reports & Insights</h1>
        <p className="text-sm text-zinc-500">Analyze restaurant metrics, Peak sales trends, and download operational reports</p>
      </div>

      {/* Grid: Graphic Reports and Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Interactive peak performance charts and schedules */}
        <div className="lg:col-span-2 space-y-6">
          {/* Main Chart Graphic */}
          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-2xs">
            <div className="flex justify-between items-start border-b border-zinc-100 pb-4 dark:border-zinc-800">
              <div>
                <h3 className="font-bold text-base">Peak Dining Hours</h3>
                <p className="text-xs text-zinc-400">Average table occupancy percentage throughout the day</p>
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded flex items-center">
                <TrendingUp className="mr-1 h-3.5 w-3.5" /> High volume: 7 PM - 9 PM
              </span>
            </div>

            {/* Styled peak hour custom SVG chart grid */}
            <div className="mt-6">
              <div className="flex justify-between h-48 items-end gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2">
                {[
                  { hour: '11 AM', occupancy: 35, color: 'bg-zinc-300 dark:bg-zinc-700' },
                  { hour: '12 PM', occupancy: 70, color: 'bg-zinc-300 dark:bg-zinc-700' },
                  { hour: '1 PM', occupancy: 85, color: 'bg-orange-500' },
                  { hour: '2 PM', occupancy: 40, color: 'bg-zinc-300 dark:bg-zinc-700' },
                  { hour: '3 PM', occupancy: 20, color: 'bg-zinc-300 dark:bg-zinc-700' },
                  { hour: '4 PM', occupancy: 25, color: 'bg-zinc-300 dark:bg-zinc-700' },
                  { hour: '5 PM', occupancy: 50, color: 'bg-zinc-300 dark:bg-zinc-700' },
                  { hour: '6 PM', occupancy: 75, color: 'bg-zinc-300 dark:bg-zinc-700' },
                  { hour: '7 PM', occupancy: 95, color: 'bg-orange-500' },
                  { hour: '8 PM', occupancy: 98, color: 'bg-orange-500' },
                  { hour: '9 PM', occupancy: 80, color: 'bg-orange-500' },
                  { hour: '10 PM', occupancy: 45, color: 'bg-zinc-300 dark:bg-zinc-700' }
                ].map((bar, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                    <div className="w-full relative h-40 flex items-end">
                      <div 
                        className={`w-full rounded-t-xs hover:opacity-85 transition-all ${bar.color}`} 
                        style={{ height: `${bar.occupancy}%` }} 
                      />
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 bg-black text-white text-[10px] rounded px-1 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity font-bold mb-1">
                        {bar.occupancy}%
                      </span>
                    </div>
                    <span className="text-[10px] text-zinc-400 font-bold whitespace-nowrap">{bar.hour}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* List of available downloads */}
          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-2xs">
            <h3 className="font-bold text-base border-b border-zinc-100 pb-3 dark:border-zinc-800">Operational Invoices & Summary Sheets</h3>
            <div className="mt-4 divide-y divide-zinc-100 dark:divide-zinc-800">
              {reportTypes.map((rep, idx) => (
                <div key={idx} className="flex items-center justify-between py-3.5">
                  <div className="flex items-start space-x-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-100 text-orange-600 dark:bg-orange-950/20 dark:text-orange-400 mt-0.5">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-zinc-850 dark:text-zinc-100">{rep.name}</h4>
                      <p className="text-xs text-zinc-450 mt-0.5">{rep.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 pl-4">
                    <span className="text-[11px] font-bold text-zinc-400 bg-zinc-50 border px-2 py-0.5 rounded-full dark:bg-zinc-950 dark:border-zinc-900">
                      {rep.date}
                    </span>
                    <button 
                      onClick={() => {
                        setSelectedReportType(rep.name);
                        handleExport();
                      }}
                      className="p-2 rounded-lg border border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900 hover:border-orange-500 hover:text-orange-500 transition-all"
                      title="Download Sheet"
                    >
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Instant PDF Print Preview builder */}
        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-2xs h-fit space-y-6">
          <div className="border-b border-zinc-100 pb-3 dark:border-zinc-800">
            <h3 className="font-bold text-base">Instant PDF Generator</h3>
            <p className="text-xs text-zinc-400">Simulate compiling a printable report sheet</p>
          </div>

          <div className="rounded-lg border border-dashed border-zinc-200 bg-zinc-50/50 p-5 dark:border-zinc-850 dark:bg-zinc-950/20 text-center space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-600 dark:bg-orange-950/20 dark:text-orange-400 mx-auto">
              <Printer className="h-6 w-6" />
            </div>
            
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-zinc-850 dark:text-zinc-100">Ready to Compile</h4>
              <p className="text-xs text-zinc-400">Compiled PDF will contain current inventory counts, staff checklists, and today's billing sales.</p>
            </div>

            <button 
              onClick={() => {
                setSelectedReportType('Comprehensive General Ledger');
                handleExport();
              }}
              className="w-full py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-xs transition-colors"
            >
              Compile & Export Document
            </button>
          </div>
        </div>
      </div>

      {/* PDF Generation Loader Animation */}
      <AnimatePresence>
        {isExporting && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-zinc-950 rounded-xl p-6 max-w-sm w-full text-center space-y-4 shadow-2xl border dark:border-zinc-850"
            >
              <Loader2 className="h-10 w-10 text-orange-500 animate-spin mx-auto" />
              <div>
                <h3 className="font-bold text-base">Compiling Audit Logs</h3>
                <p className="text-xs text-zinc-450 mt-1">Generating report dataset for: <b>{selectedReportType}</b></p>
              </div>
              <div className="h-1 w-full bg-zinc-100 rounded-full dark:bg-zinc-900 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.8, ease: 'easeInOut' }}
                  className="h-full bg-orange-500"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Export Success Message */}
      <AnimatePresence>
        {exportComplete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-zinc-950 rounded-xl p-6 max-w-sm w-full text-center space-y-4 shadow-2xl border border-emerald-100 dark:border-emerald-950"
            >
              <div className="h-12 w-12 rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-450 flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <div>
                <h3 className="font-bold text-base">Document Exported!</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  <b>{selectedReportType}.pdf</b> was successfully created and downloaded.
                </p>
              </div>
              <div className="text-[10px] font-semibold text-zinc-400 bg-zinc-50 border dark:bg-zinc-900 dark:border-zinc-800 rounded py-1 px-3 flex items-center justify-center space-x-1 max-w-fit mx-auto">
                <Sparkles className="h-3 w-3 text-amber-500" />
                <span>Includes {settings?.restaurantName || 'Downtown Bistro'} details</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
