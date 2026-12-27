'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Database,
  ShieldCheck,
  Phone,
  Mail,
  MessageCircle,
  RefreshCw,
  Leaf,
  Store,
  Clock,
  Sparkles,
} from 'lucide-react';
import { MAINTENANCE_CONFIG } from '@/lib/maintenance-config';

export default function StorefrontMaintenance() {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      window.location.reload();
    }, 400);
  };

  const whatsappUrl = `https://wa.me/${MAINTENANCE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(
    MAINTENANCE_CONFIG.contact.whatsappMessage
  )}`;

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#242220] flex flex-col justify-between selection:bg-[#1A3826] selection:text-white">
      {/* Top Notification Strip */}
      <div className="bg-[#1A3826] text-[#FAF7F2] py-2 px-4 text-xs sm:text-sm font-medium text-center flex items-center justify-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span>Maintenance Mode Active · Database Upgrades in Progress</span>
      </div>

      {/* Main Container */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="max-w-3xl w-full mx-auto text-center">
          {/* Logo */}
          <div className="inline-flex items-center justify-center mb-6">
            <div className="relative w-44 sm:w-56 h-16 sm:h-20">
              <Image
                src="/logo.png"
                alt="Nature's Mud Nepal"
                fill
                priority
                sizes="(max-width: 640px) 176px, 224px"
                className="object-contain"
                onError={(e) => {
                  // Fallback if logo.png has any issue
                  const target = e.target as HTMLImageElement;
                  target.src = '/icon-512x512.png';
                }}
              />
            </div>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#e2ece5] text-[#1A3826] px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide uppercase mb-6 border border-[#c6d8cd]">
            <Database className="w-4 h-4 text-[#3f7a56]" />
            <span>Scheduled Database Implementation</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1A3826] mb-4">
            We Are Upgrading Our Systems
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-[#4E4C49] max-w-2xl mx-auto mb-8 leading-relaxed">
            Nature&apos;s Mud is currently undergoing scheduled database enhancements and infrastructure updates.
            Online shopping is temporarily paused while we optimize performance.
            <strong className="block mt-1 text-[#242220] font-semibold">
              We will be back online shortly!
            </strong>
          </p>

          {/* 3 Status Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 text-left">
            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-[#EAE3D6] shadow-sm">
              <div className="w-9 h-9 rounded-xl bg-[#f2f6f3] text-[#1A3826] flex items-center justify-center mb-3">
                <Database className="w-5 h-5 text-[#3f7a56]" />
              </div>
              <h3 className="font-semibold text-sm text-[#1A3826] mb-1">Database Migration</h3>
              <p className="text-xs text-[#686663] leading-relaxed">
                Applying schema optimizations and inventory synchronizations.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-[#EAE3D6] shadow-sm">
              <div className="w-9 h-9 rounded-xl bg-[#f2f6f3] text-[#1A3826] flex items-center justify-center mb-3">
                <ShieldCheck className="w-5 h-5 text-[#3f7a56]" />
              </div>
              <h3 className="font-semibold text-sm text-[#1A3826] mb-1">Data 100% Safe</h3>
              <p className="text-xs text-[#686663] leading-relaxed">
                All existing customer accounts, orders, and addresses remain protected.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-[#EAE3D6] shadow-sm">
              <div className="w-9 h-9 rounded-xl bg-[#f2f6f3] text-[#1A3826] flex items-center justify-center mb-3">
                <Clock className="w-5 h-5 text-[#3f7a56]" />
              </div>
              <h3 className="font-semibold text-sm text-[#1A3826] mb-1">Status</h3>
              <p className="text-xs text-[#686663] leading-relaxed">
                {MAINTENANCE_CONFIG.estimatedDuration}
              </p>
            </div>
          </div>

          {/* Urgent Orders & Offline Inquiries Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EAE3D6] shadow-md mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7A5230] mb-2">
              <Sparkles className="w-4 h-4 text-[#C88A2C]" />
              <span>Need Urgent Delivery or Order Placement?</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#1A3826] mb-3">
              Our Customer Support &amp; Direct Order Desk is Open
            </h2>
            <p className="text-sm text-[#4E4C49] max-w-xl mx-auto mb-6">
              You can place an order directly with our sales team via WhatsApp or phone.
              We provide express 24h delivery within Kathmandu Valley and all 77 districts.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 py-3 rounded-full font-medium text-sm transition-all shadow-sm hover:shadow"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat &amp; Order on WhatsApp</span>
              </a>

              <a
                href={`tel:${MAINTENANCE_CONFIG.contact.phone}`}
                className="inline-flex items-center gap-2 bg-[#1A3826] hover:bg-[#132b1d] text-white px-5 py-3 rounded-full font-medium text-sm transition-all shadow-sm hover:shadow"
              >
                <Phone className="w-4 h-4" />
                <span>Call {MAINTENANCE_CONFIG.contact.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="inline-flex items-center gap-2 bg-[#FAF7F2] hover:bg-[#F5F1EA] text-[#242220] border border-[#DCD2C0] px-4 py-3 rounded-full font-medium text-sm transition-all"
              >
                <RefreshCw className={`w-4 h-4 text-[#686663] ${isRefreshing ? 'animate-spin' : ''}`} />
                <span>{isRefreshing ? 'Checking...' : 'Check If Live'}</span>
              </button>
            </div>
          </div>

          {/* Physical Outlets Notice */}
          <div className="inline-flex items-center justify-center gap-2 text-xs text-[#686663] bg-[#F5F1EA] px-4 py-2 rounded-full border border-[#EAE3D6]">
            <Store className="w-3.5 h-3.5 text-[#3f7a56]" />
            <span>
              Partner Outlets (Kids Kottage, Zero to Ten Kathmandu &amp; Pokhara) remain open for in-person shopping.
            </span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#EAE3D6] py-4 px-6 text-center text-xs text-[#8E8C88] bg-[#FAF7F2]">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Leaf className="w-3.5 h-3.5 text-[#3f7a56]" />
            <span>Nature&apos;s Mud Nepal · Pure Dry Fruits &amp; Superfoods</span>
          </div>
          <div>{MAINTENANCE_CONFIG.contact.address} · {MAINTENANCE_CONFIG.contact.email}</div>
        </div>
      </footer>
    </div>
  );
}

