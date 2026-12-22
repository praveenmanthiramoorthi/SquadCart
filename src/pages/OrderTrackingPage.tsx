import React, { useState } from 'react';
import { CheckCircle2, Clock, Bike, ChefHat, MapPin, PartyPopper } from 'lucide-react';
import type { Restaurant, Squad } from '../types/squad';
import { calculateSquadBill } from '../utils/calculations';

interface OrderTrackingPageProps {
  squad: Squad;
  restaurant?: Restaurant;
}

const STAGES = [
  { key: 'confirmed', label: 'Order Confirmed', desc: 'Restaurant accepted your squad order', icon: CheckCircle2 },
  { key: 'preparing', label: 'Preparing Feast', desc: 'Chef is packing 4 individual boxes', icon: ChefHat },
  { key: 'out_for_delivery', label: 'Out for Delivery', desc: 'Rider is 1.2 km from hostel gate', icon: Bike },
  { key: 'delivered', label: 'Delivered to Hostel', desc: 'Collected at Security Desk', icon: PartyPopper },
];

export const OrderTrackingPage: React.FC<OrderTrackingPageProps> = ({
  squad,
  restaurant,
}) => {
  const [stageIndex, setStageIndex] = useState(1);
  const bill = calculateSquadBill(squad.members, squad.cart, squad.splitMethod);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Success Banner */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#1BA672] text-white flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-bold text-[#1BA672] uppercase tracking-wider">
              Squad Order Confirmed (Simulated)
            </span>
            <h1 className="font-display font-bold text-2xl text-[#1C1C1C]">
              {squad.name} is on the way!
            </h1>
            <p className="text-sm text-[#535665]">
              {restaurant?.name ?? 'Biryani Blues & Bowls'} • Estimated arrival in{' '}
              {restaurant?.deliveryTimeMins ?? 26} mins
            </p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-xs text-[#535665]">Total Squad Savings</p>
          <p className="font-display font-extrabold text-2xl text-[#1BA672]">
            ₹{bill.totalSavings}
          </p>
        </div>
      </div>

      {/* Live Tracking Timeline */}
      <div className="bg-white rounded-2xl border border-[#E9E9EB] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display font-bold text-lg text-[#1C1C1C]">
            Simulated Order Tracking
          </h2>
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#535665]">Demo Stage:</span>
            <button
              onClick={() => setStageIndex((prev) => (prev + 1) % STAGES.length)}
              className="px-3 py-1.5 rounded-lg bg-[#FFF5EB] text-[#FC8019] text-xs font-semibold hover:bg-[#FC8019] hover:text-white transition-colors cursor-pointer"
            >
              Advance Status
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-4 gap-4">
          {STAGES.map((st, idx) => {
            const Icon = st.icon;
            const active = idx <= stageIndex;
            return (
              <div
                key={st.key}
                className={`p-4 rounded-xl border transition-all ${
                  active
                    ? 'border-[#1BA672]/40 bg-emerald-50/40'
                    : 'border-[#E9E9EB] bg-gray-50/50 opacity-60'
                }`}
              >
                <Icon
                  className={`w-5 h-5 mb-2 ${active ? 'text-[#1BA672]' : 'text-gray-400'}`}
                />
                <p className="font-display font-bold text-sm text-[#1C1C1C]">{st.label}</p>
                <p className="text-xs text-[#535665] mt-1">{st.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="pt-3 border-t border-[#E9E9EB] flex items-center gap-2 text-xs text-[#535665]">
          <MapPin className="w-4 h-4 text-[#FC8019]" />
          <span>Delivering to: {squad.deliveryLocation}</span>
          <span className="ml-auto flex items-center gap-1 font-semibold text-[#1C1C1C]">
            <Clock className="w-3.5 h-3.5 text-[#FC8019]" />
            ETA: {restaurant?.deliveryTimeMins ?? 26} mins
          </span>
        </div>
      </div>

      {/* Individual Order & Payment Summary */}
      <div className="bg-white rounded-2xl border border-[#E9E9EB] p-6 space-y-4">
        <h2 className="font-display font-bold text-lg text-[#1C1C1C]">
          Individual Order & Payment Status
        </h2>
        <div className="divide-y divide-[#E9E9EB]">
          {bill.memberBreakdowns.map((m) => (
            <div key={m.memberId} className="py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#FFF5EB] text-[#FC8019] font-bold text-xs flex items-center justify-center">
                  {m.avatar}
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#1C1C1C]">{m.memberName}</p>
                  <p className="text-xs text-[#535665]">Share: ₹{m.finalPayable}</p>
                </div>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                  m.paymentStatus === 'paid'
                    ? 'bg-emerald-50 text-[#1BA672]'
                    : 'bg-amber-50 text-amber-700'
                }`}
              >
                {m.paymentStatus === 'paid' ? 'Paid' : 'Pending'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
