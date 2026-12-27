'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Lock,
  Database,
  ShieldAlert,
  ShieldCheck,
  RefreshCw,
  Terminal,
  ExternalLink,
  AlertTriangle,
  Server,
  Layers,
} from 'lucide-react';
import { MAINTENANCE_CONFIG } from '@/lib/maintenance-config';

export default function AdminMaintenance() {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      window.location.reload();
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 flex flex-col justify-between selection:bg-amber-500 selection:text-black font-sans">
      {/* Top Bar */}
      <header className="border-b border-slate-800 bg-[#0B1120] py-3.5 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center font-bold text-white text-sm">
              NM
            </div>
            <div>
              <div className="font-semibold text-sm tracking-tight text-white">
                Nature&apos;s Mud · Admin Console
              </div>
              <div className="text-[11px] text-slate-400">Database Safeguard System</div>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3 py-1 rounded-full text-xs font-mono font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span>ADMIN LOCKED · DB MAINTENANCE</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="max-w-3xl w-full mx-auto">
          {/* Card */}
          <div className="bg-[#1E293B] border border-slate-700/80 rounded-2xl p-6 sm:p-8 shadow-2xl">
            {/* Header Icon + Titles */}
            <div className="flex items-start gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                <Lock className="w-7 h-7" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Administrative Access Suspended</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Admin Panel Under Database Maintenance
                </h1>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  The admin portal and all database mutation APIs are temporarily locked in Safe Mode while database
                  implementations, schema changes, or data migrations are taking place. This guarantees zero data loss and avoids
                  race conditions.
                </p>
              </div>
            </div>

            {/* System Status Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              <div className="bg-[#0F172A] border border-slate-800 rounded-xl p-3.5">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 text-amber-400" />
                    Database State
                  </span>
                  <span className="text-amber-400 font-semibold font-mono">IMPLEMENTATION</span>
                </div>
                <div className="text-xs text-slate-300">
                  Active database modifications or migrations in progress.
                </div>
              </div>

              <div className="bg-[#0F172A] border border-slate-800 rounded-xl p-3.5">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Server className="w-3.5 h-3.5 text-emerald-400" />
                    Customer Storefront
                  </span>
                  <span className="text-emerald-400 font-semibold font-mono">UNDER CONSTRUCTION</span>
                </div>
                <div className="text-xs text-slate-300">
                  Customers see the branded maintenance notice; orders safely routed to WhatsApp.
                </div>
              </div>

              <div className="bg-[#0F172A] border border-slate-800 rounded-xl p-3.5">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-sky-400" />
                    Admin Write Operations
                  </span>
                  <span className="text-rose-400 font-semibold font-mono">MUTATIONS PAUSED</span>
                </div>
                <div className="text-xs text-slate-300">
                  Admin product updates, order changes, and user edits are blocked for safety.
                </div>
              </div>

              <div className="bg-[#0F172A] border border-slate-800 rounded-xl p-3.5">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    Data Protection
                  </span>
                  <span className="text-emerald-400 font-semibold font-mono">ACTIVE (SAFE)</span>
                </div>
                <div className="text-xs text-slate-300">
                  Zero chance of partial writes or orphan foreign key records.
                </div>
              </div>
            </div>

            {/* Developer / Admin Guide Box */}
            <div className="bg-[#0B1120] border border-slate-800 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 mb-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span>How to Re-Enable the Admin Panel &amp; Storefront Once Database Work is Complete:</span>
              </div>
              <ol className="text-xs text-slate-400 space-y-1.5 list-decimal list-inside leading-relaxed font-mono">
                <li>Complete your database modifications / migrations in your database tool.</li>
                <li>
                  Open <span className="text-emerald-400">lib/maintenance-config.ts</span> and set{' '}
                  <span className="text-amber-300">enabled: false</span> (or set{' '}
                  <span className="text-amber-300">NEXT_PUBLIC_MAINTENANCE_MODE=false</span> in <span className="text-slate-300">.env</span>).
                </li>
                <li>Save and refresh this page — full admin access and the public storefront will instantly resume!</li>
              </ol>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-lg text-xs font-semibold transition-all shadow-md"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
                  <span>{isRefreshing ? 'Checking Status...' : 'Check Status / Refresh'}</span>
                </button>

                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white px-3 py-2 transition-colors"
                >
                  <span>Preview Storefront Notice</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="text-[11px] text-slate-500">
                Nature&apos;s Mud System Protection v2.0
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-[#0B1120] py-3 px-6 text-center text-xs text-slate-500">
        Nature&apos;s Mud Nepal · Database Implementation Lock · Contact: {MAINTENANCE_CONFIG.contact.email}
      </footer>
    </div>
  );
}

