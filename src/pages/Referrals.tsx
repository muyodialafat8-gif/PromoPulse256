import React, { useState, useEffect } from 'react';
import { Users, Copy, Check, Gift, Landmark, Send, Info } from 'lucide-react';
import { Referral } from '../types';
import { dbService } from '../services/db';

export default function Referrals() {
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [inviteEmail, setInviteEmail] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [invited, setInvited] = useState(false);

  useEffect(() => {
    dbService.getReferrals().then(loaded => setReferrals(loaded));
  }, []);

  const uniqueReferralLink = `https://promopulse.pro/register?ref=muyodial998`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(uniqueReferralLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) return;

    const newRef: Referral = {
      id: "ref-" + Date.now(),
      referrerId: "admin-user",
      referrerEmail: "muyodialafat8@gmail.com",
      invitedEmail: inviteEmail,
      status: 'pending',
      bonusEarnedUgx: 500,
      createdAt: new Date().toISOString()
    };

    dbService.saveReferral(newRef).then(() => {
      setReferrals(prev => [newRef, ...prev]);
      setInviteEmail('');
      setInvited(true);
      setTimeout(() => setInvited(false), 3000);
    });
  };

  const totalBonus = referrals
    .filter(r => r.status === 'rewarded')
    .reduce((sum, r) => sum + r.bonusEarnedUgx, 0);

  return (
    <div className="space-y-8">
      
      {/* Page Header */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 border border-slate-800 flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-cyan-400">AMPLIFY SOCIAL COMMISSIONS</span>
          <h3 className="text-2xl font-sans font-extrabold text-slate-100 tracking-tight leading-none">The Referral Network</h3>
          <p className="text-xs text-slate-400">Invite new advertisers, channels or creators and earn 500 UGX flat on each active verification!</p>
        </div>
        <div className="w-10 h-10 bg-indigo-500/10 text-indigo-400 border border-indigo-500/15 rounded-xl flex items-center justify-center shadow animate-pulse">
          <Gift size={18} />
        </div>
      </div>

      {/* Referrals overall stats */}
      <div className="grid sm:grid-cols-3 gap-4.5">
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl">
          <span className="text-[9.5px] uppercase font-mono text-slate-500 block leading-none">Total Referred</span>
          <span className="text-2xl font-black font-mono text-white mt-1 block">{referrals.length}</span>
          <p className="text-[10px] text-slate-400 font-sans mt-1">Acquired network members</p>
        </div>
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl">
          <span className="text-[9.5px] uppercase font-mono text-slate-500 block leading-none">Bonus Cash Credited</span>
          <span className="text-2xl font-black font-mono text-emerald-400 mt-1 block">{totalBonus.toLocaleString()} UGX</span>
          <p className="text-[10px] text-slate-400 font-sans mt-1">Available for ad discounts</p>
        </div>
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl">
          <span className="text-[9.5px] uppercase font-mono text-slate-500 block leading-none">Pending Commissions</span>
          <span className="text-2xl font-black font-mono text-amber-500 mt-1 block">
            {(referrals.filter(r => r.status === 'pending').length * 500).toLocaleString()} UGX
          </span>
          <p className="text-[10px] text-slate-400 font-sans mt-1">Waiting checkout verification</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        
        {/* Referral configuration cards - Left */}
        <div className="space-y-6">
          {/* Copy link card */}
          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
            <h4 className="text-sm font-sans font-bold text-slate-200">Your Unique Referral Invite Link</h4>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              Share this link across Telegram pools, WhatsApp groups or forums. Anyone who files and pays a promotion adds automatically to your earnings portfolio!
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                value={uniqueReferralLink}
                className="flex-1 text-xs font-mono font-bold text-slate-300 bg-slate-950 border border-slate-850 p-3 rounded-xl focus:outline-none"
              />
              <button
                onClick={handleCopyLink}
                className={`px-4 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
                  copiedLink
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : 'bg-cyan-500 text-slate-950 border-transparent hover:scale-101 font-sans font-bold text-xs'
                }`}
              >
                {copiedLink ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>
          </div>

          {/* Direct Email inviter list */}
          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
            <h4 className="text-sm font-sans font-bold text-slate-200">Direct Email Invitation</h4>
            <form onSubmit={handleSendInvite} className="space-y-3">
              <div className="space-y-1">
                <label className="text-[10.5px] font-semibold text-slate-400">Recipient Advertiser Email Address</label>
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="E.g. brand.manager@gmail.com"
                    className="flex-1 text-xs font-semibold text-slate-300 bg-slate-950 border border-slate-800 rounded-xl p-3 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-5 bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-xl font-sans font-bold text-xs text-white hover:opacity-95 shadow flex items-center gap-1 cursor-pointer"
                  >
                    Invite <Send size={12} />
                  </button>
                </div>
              </div>
              {invited && (
                <p className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                  <Check size={12} /> Invitation sent and stored under your account records!
                </p>
              )}
            </form>
          </div>
        </div>

        {/* History records - Right */}
        <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-850 pb-3">
            <Users size={16} className="text-cyan-400" />
            <h4 className="text-sm font-sans font-bold text-slate-200">Referred Members Portfolio</h4>
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto">
            {referrals.map((r) => (
              <div 
                key={r.id}
                className="p-3.5 bg-slate-950/40 border border-slate-850/40 rounded-xl flex items-center justify-between gap-3 text-xs"
              >
                <div>
                  <span className="font-bold text-slate-200 block">{r.invitedEmail}</span>
                  <span className="text-[10px] font-mono text-slate-500 tracking-wider uppercase mt-1 block">
                    REGISTERED: {new Date(r.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="text-right">
                  <span className={`px-2 py-0.5 rounded text-[9.5px] font-bold tracking-wider font-mono uppercase ${
                    r.status === 'rewarded'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/15'
                      : r.status === 'joined'
                      ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/15'
                      : 'bg-slate-800 text-slate-500'
                  }`}>
                    {r.status}
                  </span>
                  <span className="block text-[10.5px] font-mono font-bold text-emerald-400 mt-1 font-semibold leading-none">
                    +500 UGX
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
