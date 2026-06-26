import React, { useState, useEffect } from 'react';
import { ShoppingCart, CheckCircle, Clock, AlertTriangle, RefreshCw, Eye } from 'lucide-react';
import { Order } from '../types';
import { dbService } from '../services/db';

interface OrdersProps {
  onNavigate: (route: string) => void;
}

export default function Orders({ onNavigate }: OrdersProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');

  useEffect(() => {
    dbService.getOrders().then(loaded => setOrders(loaded));
  }, []);

  const filteredOrders = orders.filter((o) => {
    if (activeTab === 'all') return true;
    return o.status === activeTab;
  });

  return (
    <div className="space-y-8">
      
      {/* Header element */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 border border-slate-800 flex items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-cyan-400">STATUS MONITORING ENGINE</span>
          <h3 className="text-2xl font-extrabold font-sans text-slate-100 tracking-tight leading-none">Your Ad Campaign Orders</h3>
          <p className="text-xs text-slate-400">Track current review reviews, manual transaction statuses, and expiration timelines.</p>
        </div>
        <button
          onClick={() => onNavigate('advertise')}
          className="px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 font-sans font-bold text-xs text-slate-950 flex items-center gap-1.5 cursor-pointer shadow hover:scale-101 transition-all"
        >
          New Ad Campaign <ShoppingCart size={14} />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-900/50 p-1 rounded-xl border border-slate-800/80 max-w-md">
        {(['all', 'pending', 'approved', 'rejected'] as const).map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-[11px] font-sans font-bold uppercase rounded-lg transition-all cursor-pointer ${
                active 
                  ? 'bg-slate-950 text-cyan-400 shadow-sm border border-slate-800/80' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Items List */}
      {filteredOrders.length > 0 ? (
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const isApproved = order.status === 'approved' || order.status === 'completed';
            const isPending = order.status === 'pending';
            const isRejected = order.status === 'rejected';

            let statusColor = 'bg-slate-800 text-slate-400 border border-slate-700/60';
            let StatusIcon = Clock;

            if (isApproved) {
              statusColor = 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/15';
              StatusIcon = CheckCircle;
            } else if (isPending) {
              statusColor = 'bg-amber-500/10 text-amber-400 border border-amber-500/15';
              StatusIcon = Clock;
            } else if (isRejected) {
              statusColor = 'bg-red-500/10 text-red-500 border border-red-500/15';
              StatusIcon = AlertTriangle;
            }

            return (
              <div 
                key={order.id}
                className="p-5 bg-slate-900 border border-slate-800/80 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-5 shadow hover:border-slate-700 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-black text-slate-300">{order.id}</span>
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold font-mono tracking-wider uppercase flex items-center gap-1 ${statusColor}`}>
                      <StatusIcon size={11} /> {order.status}
                    </span>
                  </div>

                  <h4 className="text-sm font-sans font-extrabold text-slate-200 uppercase tracking-tight">{order.adTitle}</h4>
                  
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-mono text-slate-500">
                    <span>Level: <strong className="text-slate-400 uppercase">{order.plan}</strong></span>
                    <span>Format: <strong className="text-slate-400 uppercase">{order.adType}</strong></span>
                    <span>Duration: <strong className="text-slate-400">{order.duration}</strong></span>
                    <span>Placement: <strong className="text-slate-400">{order.placement}</strong></span>
                  </div>
                </div>

                <div className="flex md:flex-col items-end justify-between md:justify-center gap-3 border-t md:border-t-0 border-slate-800/40 pt-3.5 md:pt-0">
                  <div className="text-left md:text-right">
                    <span className="text-xs text-slate-500 font-mono block">Order value</span>
                    <span className="text-base font-black font-mono text-cyan-400 leading-none block mt-0.5">{order.priceUgx.toLocaleString()} UGX</span>
                  </div>

                  {isPending ? (
                    <button
                      onClick={() => onNavigate('payments')}
                      className="px-4 py-2 font-semibold text-xs font-sans text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg shadow-sm cursor-pointer whitespace-nowrap"
                    >
                      Process Payment (Verify)
                    </button>
                  ) : isApproved ? (
                    <span className="text-[10.5px] font-mono text-emerald-400 font-bold flex items-center gap-1">
                      Rotation Campaign Live
                    </span>
                  ) : (
                    <span className="text-[10.5px] font-mono text-slate-500">Rejected / Expired</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-slate-900/50 border border-slate-800 p-12 rounded-2xl text-center text-slate-500 font-sans text-sm max-w-md mx-auto space-y-2">
          <span>🧾</span>
          <p className="font-semibold text-slate-400">No matching orders found.</p>
          <span className="text-xs text-slate-500 max-w-xs block leading-snug mx-auto">
            You currently do not have any campaigns listing in this selection. Assemble a new ad campaign to start receiving client viewers.
          </span>
        </div>
      )}

    </div>
  );
}
