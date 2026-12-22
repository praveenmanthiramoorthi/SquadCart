import React, { useState } from 'react';
import { Copy, Check, ArrowRight, Sparkles } from 'lucide-react';
import { COLLEGES_AND_HOSTELS } from '../data/mockData';
import type { Squad } from '../types/squad';

interface CreateSquadPageProps {
  onCreateSquad: (newSquad: Partial<Squad> & { creatorBudget: number }) => void;
}

export const CreateSquadPage: React.FC<CreateSquadPageProps> = ({ onCreateSquad }) => {
  const [name, setName] = useState('Hostel 4 Late Night Feast');
  const [college, setCollege] = useState(COLLEGES_AND_HOSTELS[0].college);
  const [hostel, setHostel] = useState(COLLEGES_AND_HOSTELS[0].hostels[0]);
  const [category, setCategory] = useState('Biryani & North Indian');
  const [deadlineMinutes, setDeadlineMinutes] = useState(20);
  const [deliveryLocation, setDeliveryLocation] = useState('Hostel 4 Main Gate, Security Desk');
  const [minOrderTarget, setMinOrderTarget] = useState(1000);
  const [creatorBudget, setCreatorBudget] = useState(250);
  const [inviteCode] = useState(() => `SQD-${Math.random().toString(36).substring(2, 6).toUpperCase()}`);
  const [copied, setCopied] = useState(false);

  const selectedCollegeObj =
    COLLEGES_AND_HOSTELS.find((c) => c.college === college) ?? COLLEGES_AND_HOSTELS[0];

  const shareUrl = `https://squadcart.swiggy.demo/join/${inviteCode}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onCreateSquad({
      name,
      college,
      hostel,
      category,
      deadlineMinutes,
      deliveryLocation,
      minOrderTarget,
      inviteCode,
      creatorBudget,
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF5EB] text-[#FC8019] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          New Group Order
        </span>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#1C1C1C] mt-2">
          Create a Squad Order
        </h1>
        <p className="text-sm text-[#535665] mt-1">
          Set your hostel delivery point, deadline, and share the invite link with your friends.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-[#E9E9EB] p-6 sm:p-8 shadow-xs space-y-5"
      >
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#1C1C1C] mb-1.5">
              Squad Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E9EB] text-sm focus:outline-none focus:border-[#FC8019]"
              placeholder="e.g. Hostel 4 Midnight Cravings"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1C1C1C] mb-1.5">
              College / University
            </label>
            <select
              value={college}
              onChange={(e) => {
                const next = e.target.value;
                setCollege(next);
                const found = COLLEGES_AND_HOSTELS.find((c) => c.college === next);
                if (found) setHostel(found.hostels[0]);
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E9EB] text-sm bg-white focus:outline-none focus:border-[#FC8019]"
            >
              {COLLEGES_AND_HOSTELS.map((c) => (
                <option key={c.college} value={c.college}>
                  {c.college}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1C1C1C] mb-1.5">
              Hostel / PG
            </label>
            <select
              value={hostel}
              onChange={(e) => setHostel(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E9EB] text-sm bg-white focus:outline-none focus:border-[#FC8019]"
            >
              {selectedCollegeObj.hostels.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1C1C1C] mb-1.5">
              Preferred Restaurant Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E9EB] text-sm bg-white focus:outline-none focus:border-[#FC8019]"
            >
              <option>Biryani & North Indian</option>
              <option>Pizza & Fast Food</option>
              <option>Chinese & Momos</option>
              <option>South Indian & Pure Veg</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1C1C1C] mb-1.5">
              Order Deadline (Minutes)
            </label>
            <input
              type="number"
              min={5}
              max={120}
              value={deadlineMinutes}
              onChange={(e) => setDeadlineMinutes(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E9EB] text-sm focus:outline-none focus:border-[#FC8019]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#1C1C1C] mb-1.5">
              Delivery / Pickup Location
            </label>
            <input
              type="text"
              required
              value={deliveryLocation}
              onChange={(e) => setDeliveryLocation(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E9EB] text-sm focus:outline-none focus:border-[#FC8019]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1C1C1C] mb-1.5">
              Minimum Order Target (₹)
            </label>
            <input
              type="number"
              min={300}
              step={100}
              value={minOrderTarget}
              onChange={(e) => setMinOrderTarget(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E9EB] text-sm focus:outline-none focus:border-[#FC8019]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1C1C1C] mb-1.5">
              Your Individual Budget (₹)
            </label>
            <input
              type="number"
              min={100}
              step={50}
              value={creatorBudget}
              onChange={(e) => setCreatorBudget(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9E9EB] text-sm focus:outline-none focus:border-[#FC8019]"
            />
          </div>
        </div>

        {/* Shareable Invite Link */}
        <div className="p-4 rounded-xl bg-[#FFF5EB] border border-[#FC8019]/25 space-y-2">
          <p className="text-xs font-semibold text-[#1C1C1C]">
            Shareable Squad Invite Link (Code: {inviteCode})
          </p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="flex-1 px-3 py-2 rounded-lg bg-white border border-[#E9E9EB] text-xs font-mono text-[#535665]"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1C1C1C] text-white text-xs font-semibold hover:bg-black transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#1BA672]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Invite'}</span>
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FC8019] hover:bg-[#E56F0F] text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
        >
          <span>Launch Squad Room</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
