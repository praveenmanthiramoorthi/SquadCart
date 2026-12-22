import React from 'react';
import {
  Plus,
  Users,
  Wallet,
  Clock,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import type { AppPage, Squad } from '../types/squad';
import { calculateSquadBill } from '../utils/calculations';

interface DashboardPageProps {
  activeSquad: Squad;
  pastSquads: Squad[];
  onNavigate: (page: AppPage) => void;
  onJoinCode: (code: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  activeSquad,
  pastSquads,
  onNavigate,
  onJoinCode,
}) => {
  const [joinCode, setJoinCode] = React.useState('');
  const bill = calculateSquadBill(
    activeSquad.members,
    activeSquad.cart,
    activeSquad.splitMethod
  );

  const totalPastSavings = 342 + bill.totalSavings;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#1C1C1C]">
            Squad Dashboard
          </h1>
          <p className="text-sm text-[#535665] mt-1">
            Manage active hostel orders, track group savings, and start new squads.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center bg-white border border-[#E9E9EB] rounded-xl p-1">
            <input
              type="text"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value)}
              placeholder="Invite code..."
              className="px-3 py-1.5 text-sm focus:outline-none w-36"
            />
            <button
              onClick={() => onJoinCode(joinCode || activeSquad.inviteCode)}
              className="px-3 py-1.5 rounded-lg bg-[#FFF5EB] text-[#FC8019] font-semibold text-xs hover:bg-[#FC8019] hover:text-white transition-colors cursor-pointer"
            >
              Join Squad
            </button>
          </div>

          <button
            onClick={() => onNavigate('create')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FC8019] hover:bg-[#E56F0F] text-white font-semibold text-sm shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Create Squad</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-[#E9E9EB] p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-[#535665]">Total Group Savings</p>
            <Wallet className="w-4 h-4 text-[#1BA672]" />
          </div>
          <p className="font-display font-extrabold text-2xl text-[#1BA672] mt-2">
            ₹{totalPastSavings}
          </p>
          <p className="text-xs text-[#535665] mt-1">Across 3 campus squad orders</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E9E9EB] p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-[#535665]">Participating Friends</p>
            <Users className="w-4 h-4 text-[#FC8019]" />
          </div>
          <p className="font-display font-extrabold text-2xl text-[#1C1C1C] mt-2">
            {activeSquad.members.length}
          </p>
          <p className="text-xs text-[#535665] mt-1">In current active squad</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E9E9EB] p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-[#535665]">Current Order Value</p>
            <Sparkles className="w-4 h-4 text-[#FC8019]" />
          </div>
          <p className="font-display font-extrabold text-2xl text-[#1C1C1C] mt-2">
            ₹{bill.foodSubtotal}
          </p>
          <p className="text-xs text-[#535665] mt-1">
            {bill.discountPercent}% collective reward active
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E9E9EB] p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-[#535665]">Current Order Status</p>
            <Clock className="w-4 h-4 text-[#FC8019]" />
          </div>
          <p className="font-display font-bold text-lg text-[#FC8019] mt-2 capitalize">
            {activeSquad.orderStage.replace(/_/g, ' ')}
          </p>
          <p className="text-xs text-[#535665] mt-1">
            Closes in {activeSquad.deadlineMinutes} mins
          </p>
        </div>
      </div>

      {/* Active Squad Order */}
      <div className="bg-white rounded-2xl border border-[#E9E9EB] p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#FFF5EB] text-[#FC8019]">
              Active Squad Order
            </span>
            <h2 className="font-display font-bold text-xl text-[#1C1C1C] mt-2">
              {activeSquad.name}
            </h2>
            <p className="text-sm text-[#535665]">
              {activeSquad.college} • {activeSquad.deliveryLocation} • Code:{' '}
              <span className="font-mono font-semibold text-[#1C1C1C]">
                {activeSquad.inviteCode}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => onNavigate('room')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-black text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Open Squad Room</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('cart')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFF5EB] hover:bg-[#FC8019] text-[#FC8019] hover:text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>View Group Cart (₹{bill.finalPayable})</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E9E9EB]">
          <div className="flex -space-x-2">
            {activeSquad.members.map((m) => (
              <div
                key={m.id}
                title={m.name}
                className="w-8 h-8 rounded-full bg-[#FFF5EB] border-2 border-white flex items-center justify-center text-xs font-bold text-[#FC8019]"
              >
                {m.avatar}
              </div>
            ))}
          </div>
          <span className="text-xs text-[#535665]">
            {activeSquad.members.map((m) => m.name.split(' ')[0]).join(', ')} are ordering together
          </span>
        </div>
      </div>

      {/* Previous Squad Orders */}
      <div className="space-y-4">
        <h3 className="font-display font-bold text-lg text-[#1C1C1C]">Previous Squad Orders</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {pastSquads.map((sq) => (
            <div
              key={sq.id}
              className="bg-white rounded-2xl border border-[#E9E9EB] p-5 flex items-center justify-between"
            >
              <div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1BA672]" />
                  <span className="text-xs font-semibold text-[#1BA672]">Delivered</span>
                  <span className="text-xs text-[#535665]">• {sq.createdAt}</span>
                </div>
                <h4 className="font-display font-bold text-base text-[#1C1C1C] mt-1">
                  {sq.name}
                </h4>
                <p className="text-xs text-[#535665] mt-0.5">
                  {sq.members.length} friends • {sq.deliveryLocation}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-[#535665]">Saved</p>
                <p className="font-display font-bold text-base text-[#1BA672]">₹171</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
