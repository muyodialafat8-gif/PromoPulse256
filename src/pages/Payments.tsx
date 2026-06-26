import React, { useState, useEffect } from 'react';
import { CreditCard, Check, ShieldCheck, UploadCloud, AlertCircle, Sparkles, MessageCircleCode } from 'lucide-react';
import { Order } from '../types';
import { dbService } from '../services/db';

export default function Payments() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrderId, setSelectedOrderId] = useState('');
  const [txnId, setTxnId] = useState('');
  const [proofScreenshot, setProofScreenshot] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    dbService.getOrders().then(loaded => {
      setOrders(loaded);
      if (loaded.length > 0) {
        setSelectedOrderId(loaded[0].id);
      }
    });
  }, []);

  // Standard drag-drop file uploader handler
  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setProofScreenshot(e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length > 0) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleSubmitProof = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrderId || !txnId) {
      alert("Please fill in the Order reference ID and Transaction ID.");
      return;
    }

    const orderToUpdate = orders.find(o => o.id === selectedOrderId);
    if (orderToUpdate) {
      const updatedOrder: Order = {
        ...orderToUpdate,
        status: 'pending', // Re-flagged as pending manual verification
        transactionId: txnId,
        proofScreenshot: proofScreenshot || undefined
      };
      
      await dbService.saveOrder(updatedOrder);

      // Save admin notification
      await dbService.saveNotification({
        id: "notif-proof-" + Date.now(),
        title: "💳 PAYMENT PROOF UPLOADED",
        message: `Payout verification filed for Order ${selectedOrderId}. Transaction ID: ${txnId}`,
        type: 'vip',
        read: false,
        createdAt: new Date().toISOString()
      });

      setSuccess(true);
      setTxnId('');
      setProofScreenshot('');
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Header section */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 border border-slate-800 flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-cyan-400">SECURE DISBURSEMENT PORTAL</span>
          <h3 className="text-2xl font-sans font-extrabold text-slate-100 tracking-tight leading-none">Submit Verification Details</h3>
          <p className="text-xs text-slate-400">File your secure Transaction ID and screenshot receipts to instantly notify manual controllers.</p>
        </div>
        <div className="w-10 h-10 bg-indigo-500/10 text-indigo-400 border border-indigo-500/15 rounded-xl flex items-center justify-center">
          <CreditCard size={18} />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Verification Form (Col span 2) */}
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSubmitProof} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-lg">
            
            {/* Choose draft order code */}
            <div className="space-y-1.5 animate-fade-in">
              <label className="text-xs font-semibold text-slate-400 block font-sans">1. Select Campaign Draft Order Block</label>
              <select
                value={selectedOrderId}
                onChange={(e) => setSelectedOrderId(e.target.value)}
                className="w-full text-xs font-semibold text-slate-200 bg-slate-950 border border-slate-800 rounded-lg p-3 outline-none"
              >
                {orders.length > 0 ? (
                  orders.map(o => (
                    <option key={o.id} value={o.id}>{o.id} — {o.adTitle} ({o.priceUgx.toLocaleString()} UGX)</option>
                  ))
                ) : (
                  <option value="">No draft orders found. Assemble a campaign first!</option>
                )}
              </select>
            </div>

            {/* Paste Transaction ID */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 block font-sans">
                2. Transaction ID (CASH IN TXN ID) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={txnId}
                onChange={(e) => setTxnId(e.target.value)}
                placeholder="E.g. TXN2049485721"
                className="w-full text-xs font-semibold text-slate-200 bg-slate-950 border border-slate-800 rounded-lg p-3 outline-none"
              />
            </div>

            {/* Drag drop proof uploader */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 block font-sans">
                3. Drag & Drop Receipt Screenshot Proof (Optional)
              </label>
              
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => document.getElementById('screenshotUploader')?.click()}
                className={`relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-3 ${
                  isDragging 
                    ? 'border-cyan-500 bg-cyan-500/[0.02]' 
                    : 'border-slate-800 bg-slate-950 hover:border-slate-700/80'
                }`}
              >
                <input
                  id="screenshotUploader"
                  type="file"
                  accept="image/*"
                  onChange={(e) => e.target.files && handleFileUpload(e.target.files[0])}
                  className="hidden"
                />

                <UploadCloud size={32} className="text-slate-500" />
                
                {proofScreenshot ? (
                  <div className="space-y-2">
                    <p className="text-[11px] font-semibold text-emerald-400 flex items-center justify-center gap-1">
                      <Check size={12} /> Image Proof Cached Successfully!
                    </p>
                    <img src={proofScreenshot} className="max-h-24 mx-auto rounded border border-slate-805" alt="Proof thumbnail" />
                  </div>
                ) : (
                  <div>
                    <span className="text-xs font-sans font-bold text-slate-300 block">Drag screenshot here or click to browse files</span>
                    <span className="text-[10px] text-slate-500 font-mono mt-1 block">Supports PNG, JPG, JPEG</span>
                  </div>
                )}
              </div>
            </div>

            {success && (
              <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs font-semibold text-center flex items-center justify-center gap-1.5 font-sans">
                <Check size={14} /> payment verification details submitted! Admin is reviewing.
              </div>
            )}

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:opacity-95 text-xs font-bold text-white uppercase tracking-wider transition-all shadow hover:scale-101 cursor-pointer flex items-center justify-center gap-1.5"
            >
              Submit verification Details <ShieldCheck size={15} />
            </button>

          </form>
        </div>

        {/* payment procedures instructions - Right (Col span 1) */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl text-xs font-sans leading-relaxed">
            <h4 className="text-sm font-sans font-extrabold text-slate-200 flex items-center gap-1.5 border-b border-slate-850 pb-2.5">
              <Sparkles size={16} className="text-amber-500" /> Payment walkthrough
            </h4>
            
            <div className="space-y-3.5">
              <div className="flex gap-3">
                <span className="w-5 h-5 rounded bg-slate-950 font-black font-mono text-[10.5px] text-cyan-400 flex items-center justify-center border border-slate-800">01</span>
                <div>
                  <strong className="text-slate-300 block">Initiate Order</strong>
                  <p className="text-slate-400 mt-0.5">Build your draft ad inside the Advertise workspace to secure a unique order draft block.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="w-5 h-5 rounded bg-slate-950 font-black font-mono text-[10.5px] text-cyan-400 flex items-center justify-center border border-slate-800">02</span>
                <div>
                  <strong className="text-slate-300 block">Secure WhatsApp Checkout</strong>
                  <p className="text-slate-500 mt-0.5 leading-normal">
                    Tap our floating chat bubble or order success CTA. Our prefilled templates will securely provide active mobile payout networks bypassing raw public scraper list exposure.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="w-5 h-5 rounded bg-slate-950 font-black font-mono text-[10.5px] text-cyan-400 flex items-center justify-center border border-slate-800">03</span>
                <div>
                  <strong className="text-slate-300 block">File Verification</strong>
                  <p className="text-slate-400 mt-0.5">Submit your TXN code here. Manual controllers verify incoming logs and unlock live campaign rotation displays instantly.</p>
                </div>
              </div>
            </div>

            <div className="p-3.5 bg-indigo-500/5 rounded-xl border border-indigo-505/10 flex items-start gap-2.5 mt-4">
              <AlertCircle size={15} className="text-indigo-400 mt-0.5" />
              <p className="text-[10px] text-slate-400 font-sans leading-normal">
                Always ensure you double-check characters of characters of character TXN codes before shipping form verification fields.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
