import React, { useEffect, useState } from 'react';
import {
  Clock,
  MapPin,
  UserPlus,
  UserMinus,
  Sparkles,
  Copy,
  Check,
  ShoppingBag,
  ArrowRight,
} from 'lucide-react';
import type { AppPage, Restaurant, Squad, SquadMember } from '../types/squad';
import { calculateSquadBill, matchRestaurantsForSquad } from '../utils/calculations';
import { SavingsEngineCard } from '../components/SavingsEngineCard';

interface SquadRoomPageProps {
  squad: Squad;
  restaurants: Restaurant[];
  onAddMember: (member: SquadMember) => void;
  onRemoveMember: (memberId: string) => void;
  onSelectRestaurant: (restaurantId: string) => void;
  onNavigate: (page: AppPage) => void;
}

export const SquadRoomPage: React.FC<SquadRoomPageProps> = ({
  squad,
  restaurants,
  onAddMember,
  onRemoveMember,
  onSelectRestaurant,
  onNavigate,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(squad.deadlineMinutes * 60);
  const [copied, setCopied] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRoom, setNewRoom] = useState('Room 204');
  const [newDiet, setNewDiet] = useState<'veg' | 'non-veg' | 'both'>('veg');
  const [newBudget, setNewBudget] = useState(250);
  const [newCraving, setNewCraving] = useState('Paneer Roll or Biryani');

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  const bill = calculateSquadBill(squad.members, squad.cart, squad.splitMethod);
  const topMatches = matchRestaurantsForSquad(restaurants, squad.members).slice(0, 2);

  const handleCopyInvite = () => {
    navigator.clipboard?.writeText(`https://squadcart.swiggy.demo/join/${squad.inviteCode}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddFriend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const initials = newName
      .trim()
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    onAddMember({
      id: `mem-${Date.now()}`,
      name: newName.trim(),
      avatar: initials || 'FR',
      hostelRoom: newRoom,
      status: 'ready',
      paymentStatus: 'pending',
      preference: {
        dietary: newDiet,
        cuisines: ['Biryani', 'North Indian', 'Pizza'],
        maxBudget: newBudget,
        craving: newCraving,
      },
    });
    setNewName('');
    setShowAddForm(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Squad Header */}
      <div className="bg-white rounded-2xl border border-[#E9E9EB] p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-[#FFF5EB] text-[#FC8019] text-xs font-semibold">
              {squad.college} • {squad.hostel}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-50 text-red-600 text-xs font-semibold">
              <Clock className="w-3.5 h-3.5" />
              Closes in {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </span>
          </div>
          <h1 className="font-display font-bold text-2xl text-[#1C1C1C]">{squad.name}</h1>
          <p className="text-sm text-[#535665] flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#FC8019]" />
            {squad.deliveryLocation}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleCopyInvite}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E9E9EB] bg-white hover:bg-gray-50 text-sm font-semibold text-[#1C1C1C] cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-[#1BA672]" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Invite Copied!' : 'Invite Friends'}</span>
          </button>

          <button
            onClick={() => onNavigate('matching')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FC8019] hover:bg-[#E56F0F] text-white text-sm font-semibold shadow-xs cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>AI Restaurant Match</span>
          </button>

          <button
            onClick={() => onNavigate('cart')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-black text-white text-sm font-semibold cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Group Cart (₹{bill.finalPayable})</span>
          </button>
        </div>
      </div>

      {/* Collective Savings Engine */}
      <SavingsEngineCard
        memberCount={squad.members.length}
        foodSubtotal={bill.foodSubtotal}
        totalSavings={bill.totalSavings}
      />

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Members List */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E9E9EB] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display font-bold text-lg text-[#1C1C1C]">
                Squad Members ({squad.members.length})
              </h2>
              <p className="text-xs text-[#535665]">
                Add or remove friends to see collective savings update live.
              </p>
            </div>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FFF5EB] text-[#FC8019] text-xs font-semibold hover:bg-[#FC8019] hover:text-white transition-colors cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Add Friend</span>
            </button>
          </div>

          {showAddForm && (
            <form
              onSubmit={handleAddFriend}
              className="p-4 rounded-xl bg-[#FFFDFB] border border-[#FC8019]/30 grid sm:grid-cols-2 gap-3"
            >
              <input
                type="text"
                required
                placeholder="Friend's Name (e.g. Kabir)"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="px-3 py-2 rounded-lg border border-[#E9E9EB] text-sm bg-white"
              />
              <input
                type="text"
                placeholder="Room (e.g. Room 204)"
                value={newRoom}
                onChange={(e) => setNewRoom(e.target.value)}
                className="px-3 py-2 rounded-lg border border-[#E9E9EB] text-sm bg-white"
              />
              <select
                value={newDiet}
                onChange={(e) => setNewDiet(e.target.value as 'veg' | 'non-veg' | 'both')}
                className="px-3 py-2 rounded-lg border border-[#E9E9EB] text-sm bg-white"
              >
                <option value="veg">Veg Only</option>
                <option value="non-veg">Non-Veg</option>
                <option value="both">Both Veg & Non-Veg</option>
              </select>
              <input
                type="number"
                min={100}
                step={50}
                value={newBudget}
                onChange={(e) => setNewBudget(Number(e.target.value))}
                placeholder="Max Budget ₹"
                className="px-3 py-2 rounded-lg border border-[#E9E9EB] text-sm bg-white"
              />
              <input
                type="text"
                placeholder="Craving (e.g. Biryani)"
                value={newCraving}
                onChange={(e) => setNewCraving(e.target.value)}
                className="sm:col-span-2 px-3 py-2 rounded-lg border border-[#E9E9EB] text-sm bg-white"
              />
              <div className="sm:col-span-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#535665]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-[#FC8019] text-white text-xs font-semibold cursor-pointer"
                >
                  Join Squad
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {squad.members.map((member) => (
              <div
                key={member.id}
                className="p-3.5 rounded-xl border border-[#E9E9EB] flex items-center justify-between gap-3 hover:border-[#FC8019]/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#FFF5EB] text-[#FC8019] font-bold text-sm flex items-center justify-center shrink-0">
                    {member.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-sm text-[#1C1C1C]">{member.name}</p>
                      {member.isCreator && (
                        <span className="px-1.5 py-0.5 rounded bg-gray-100 text-[10px] font-semibold text-[#535665]">
                          Host
                        </span>
                      )}
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          member.preference.dietary === 'veg'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {member.preference.dietary.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-[#535665] mt-0.5">
                      {member.hostelRoom} • Craving: {member.preference.craving} • Max ₹
                      {member.preference.maxBudget}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold capitalize ${
                      member.status === 'ready'
                        ? 'bg-emerald-50 text-[#1BA672]'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {member.status}
                  </span>
                  {!member.isCreator && (
                    <button
                      onClick={() => onRemoveMember(member.id)}
                      title="Remove from squad"
                      className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <UserMinus className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top AI Restaurant Recommendations */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E9E9EB] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-[#1C1C1C]">
              Top AI Picks for Squad
            </h2>
            <button
              onClick={() => onNavigate('matching')}
              className="text-xs font-semibold text-[#FC8019] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Explore All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {topMatches.map((match) => {
              const isSelected = squad.selectedRestaurantId === match.restaurant.id;
              return (
                <div
                  key={match.restaurant.id}
                  className={`rounded-xl border p-3.5 transition-all ${
                    isSelected
                      ? 'border-[#FC8019] bg-[#FFF5EB]/50'
                      : 'border-[#E9E9EB] hover:border-[#FC8019]/40'
                  }`}
                >
                  <div className="flex gap-3">
                    <img
                      src={match.restaurant.image}
                      alt={match.restaurant.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display font-bold text-sm text-[#1C1C1C] truncate">
                          {match.restaurant.name}
                        </h3>
                        <span className="px-2 py-0.5 rounded-full bg-[#1BA672] text-white text-[11px] font-bold shrink-0">
                          {match.matchScore}% Match
                        </span>
                      </div>
                      <p className="text-xs text-[#535665] mt-0.5">
                        {match.restaurant.cuisines.slice(0, 3).join(' • ')} •{' '}
                        {match.restaurant.deliveryTimeMins} mins
                      </p>
                      <p className="text-[11px] text-[#1BA672] font-medium mt-1">
                        {match.reasons[0]}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex justify-end">
                    <button
                      onClick={() => {
                        onSelectRestaurant(match.restaurant.id);
                        onNavigate('matching');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#1C1C1C] text-white text-xs font-semibold hover:bg-black cursor-pointer"
                    >
                      {isSelected ? 'Viewing Menu' : 'Select & View Menu'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
