import React, { useState, useEffect } from 'react';
import { Bell, Check, Trash2, Calendar, Sparkles } from 'lucide-react';
import { AppNotification } from '../types';
import { dbService } from '../services/db';

export default function Notifications() {
  const [notifs, setNotifs] = useState<AppNotification[]>([]);

  useEffect(() => {
    dbService.getNotifications().then(loaded => {
      setNotifs(loaded);
      // Mark all as read immediately as they land on the page
      dbService.markNotificationsAsRead();
    });
  }, []);

  const handleClearNotif = (id: string, e: React.MouseEvent) => {
    // Local Filter out for session
    e.stopPropagation();
    const updated = notifs.filter(n => n.id !== id);
    setNotifs(updated);
    localStorage.setItem("promopulse_notifications", JSON.stringify(updated));
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      
      {/* Page Header */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 border border-slate-800 flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-cyan-400">ALERT INBOX QUEUE</span>
          <h3 className="text-2xl font-sans font-extrabold text-slate-105 tracking-tight leading-none">Notifications</h3>
          <p className="text-xs text-slate-400">Manage campaign updates, flat-rate flash offers, system releases, and developer briefs.</p>
        </div>
        <div className="w-10 h-10 bg-cyan-500/10 text-cyan-400 border border-cyan-500/15 rounded-xl flex items-center justify-center">
          <Bell size={18} className="animate-swing" />
        </div>
      </div>

      {/* Notifications container listings */}
      {notifs.length > 0 ? (
        <div className="space-y-3.5">
          {notifs.map((item) => {
            let colorTheme = 'border-slate-800 bg-slate-900/60';
            if (item.type === 'offer') colorTheme = 'border-emerald-500/20 bg-emerald-950/10';
            if (item.type === 'vip') colorTheme = 'border-amber-400/20 bg-amber-950/10';
            if (item.type === 'approval') colorTheme = 'border-cyan-500/20 bg-cyan-950/10';

            return (
              <div 
                key={item.id}
                className={`p-5 rounded-2xl border flex items-start justify-between gap-5 transition-all shadow ${colorTheme}`}
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2 py-0.5 text-[8.5px] font-black font-mono tracking-widest uppercase rounded bg-slate-950 border border-slate-800 text-slate-400">
                      {item.type}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                      <Calendar size={11} /> {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <h4 className="text-xs sm:text-sm font-sans font-extrabold text-slate-200 uppercase tracking-tight">{item.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">{item.message}</p>
                </div>

                <button
                  onClick={(e) => handleClearNotif(item.id, e)}
                  className="p-1 px-2.5 bg-slate-950 text-slate-500 hover:text-red-400 border border-slate-850 hover:border-red-500/15 rounded hover:bg-slate-900 transition-colors cursor-pointer text-[10px] font-mono uppercase"
                >
                  Dismiss
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-slate-900/40 border border-slate-800/80 p-12 rounded-2xl text-center text-slate-500 font-sans text-sm max-w-sm mx-auto space-y-2">
          <span>🔔</span>
          <p className="font-semibold text-slate-400">No new notification alerts.</p>
          <span className="text-xs text-slate-650 block leading-snug">
            Your alert stream queue is fully caught up for the moment.
          </span>
        </div>
      )}

    </div>
  );
}
