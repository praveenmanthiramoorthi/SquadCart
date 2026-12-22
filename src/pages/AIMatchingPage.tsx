import React, { useState } from 'react';
import { Sparkles, Star, Clock, Plus, Check, ShoppingBag } from 'lucide-react';
import type { AppPage, MenuItem, Restaurant, Squad } from '../types/squad';
import { matchRestaurantsForSquad } from '../utils/calculations';

interface AIMatchingPageProps {
  squad: Squad;
  restaurants: Restaurant[];
  onSelectRestaurant: (restaurantId: string) => void;
  onAddToCart: (item: MenuItem, memberId: string) => void;
  onNavigate: (page: AppPage) => void;
}

export const AIMatchingPage: React.FC<AIMatchingPageProps> = ({
  squad,
  restaurants,
  onSelectRestaurant,
  onAddToCart,
  onNavigate,
}) => {
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'non-veg'>('all');
  const [cuisineFilter, setCuisineFilter] = useState('All');
  const [maxPrice, setMaxPrice] = useState(300);
  const [selectedMemberId, setSelectedMemberId] = useState(
    squad.members[0]?.id ?? ''
  );
  const [addedId, setAddedId] = useState<string | null>(null);

  const matches = matchRestaurantsForSquad(restaurants, squad.members, {
    dietary: dietFilter,
    cuisine: cuisineFilter,
    maxPricePerPerson: maxPrice,
  });

  const activeMatch =
    matches.find((m) => m.restaurant.id === squad.selectedRestaurantId) ?? matches[0];

  const handleAdd = (item: MenuItem) => {
    const targetMember = selectedMemberId || squad.members[0]?.id;
    if (!targetMember) return;
    onAddToCart(item, targetMember);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF5EB] text-[#FC8019] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            AI Restaurant Matching Engine
          </span>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#1C1C1C] mt-2">
            Best Restaurants for {squad.name}
          </h1>
          <p className="text-sm text-[#535665]">
            Scored across {squad.members.length} squad preferences, budgets, ratings & combo deals.
          </p>
        </div>

        <button
          onClick={() => onNavigate('cart')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1C1C1C] text-white text-sm font-semibold hover:bg-black cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Go to Group Cart ({squad.cart.reduce((s, c) => s + c.quantity, 0)})</span>
        </button>
      </div>

      {/* Preference Filters */}
      <div className="bg-white rounded-2xl border border-[#E9E9EB] p-4 flex flex-wrap items-center gap-4">
        <div>
          <label className="block text-[11px] font-semibold text-[#535665] mb-1">
            Dietary Filter
          </label>
          <div className="flex rounded-xl bg-gray-100 p-1">
            {(['all', 'veg', 'non-veg'] as const).map((d) => (
              <button
                key={d}
                onClick={() => setDietFilter(d)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                  dietFilter === d ? 'bg-white text-[#1C1C1C] shadow-xs' : 'text-[#535665]'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#535665] mb-1">
            Cuisine
          </label>
          <select
            value={cuisineFilter}
            onChange={(e) => setCuisineFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-[#E9E9EB] text-xs font-semibold bg-white"
          >
            <option value="All">All Cuisines</option>
            <option value="Biryani">Biryani</option>
            <option value="Pizza">Pizza</option>
            <option value="Chinese">Chinese & Momos</option>
            <option value="South Indian">South Indian</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#535665] mb-1">
            Max Price/Person: ₹{maxPrice}
          </label>
          <input
            type="range"
            min={120}
            max={400}
            step={20}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="accent-[#FC8019]"
          />
        </div>

        <div className="ml-auto">
          <label className="block text-[11px] font-semibold text-[#535665] mb-1">
            Ordering For Member
          </label>
          <select
            value={selectedMemberId}
            onChange={(e) => setSelectedMemberId(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-[#FC8019]/40 bg-[#FFF5EB] text-xs font-semibold text-[#1C1C1C]"
          >
            {squad.members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} (Max ₹{m.preference.maxBudget})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Restaurant Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {matches.map((match) => {
          const isSelected = activeMatch?.restaurant.id === match.restaurant.id;
          return (
            <button
              key={match.restaurant.id}
              onClick={() => onSelectRestaurant(match.restaurant.id)}
              className={`text-left rounded-2xl border overflow-hidden transition-all cursor-pointer bg-white ${
                isSelected
                  ? 'border-[#FC8019] ring-2 ring-[#FC8019]/20 shadow-md'
                  : 'border-[#E9E9EB] hover:border-[#FC8019]/50'
              }`}
            >
              <div className="relative h-32">
                <img
                  src={match.restaurant.image}
                  alt={match.restaurant.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#1BA672] text-white text-xs font-bold shadow-sm">
                  {match.matchScore}% Match
                </span>
              </div>
              <div className="p-4 space-y-1.5">
                <h3 className="font-display font-bold text-sm text-[#1C1C1C] truncate">
                  {match.restaurant.name}
                </h3>
                <div className="flex items-center gap-3 text-xs text-[#535665]">
                  <span className="flex items-center gap-1 font-semibold text-[#1C1C1C]">
                    <Star className="w-3.5 h-3.5 fill-[#FC8019] text-[#FC8019]" />
                    {match.restaurant.rating}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {match.restaurant.deliveryTimeMins} mins
                  </span>
                </div>
                <p className="text-[11px] text-[#1BA672] font-medium pt-1">
                  {match.reasons[0]}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Restaurant Menu */}
      {activeMatch && (
        <div className="bg-white rounded-2xl border border-[#E9E9EB] p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E9E9EB]">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display font-bold text-xl text-[#1C1C1C]">
                  {activeMatch.restaurant.name}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#1BA672] text-xs font-bold">
                  AI Score: {activeMatch.matchScore}/100
                </span>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {activeMatch.reasons.map((r) => (
                  <span
                    key={r}
                    className="px-2.5 py-1 rounded-lg bg-[#FFF5EB] text-[#FC8019] text-xs font-medium"
                  >
                    ✓ {r}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {activeMatch.restaurant.menu.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-3.5 rounded-xl border border-[#E9E9EB] hover:border-[#FC8019]/40 transition-colors"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-3 h-3 rounded-xs border flex items-center justify-center ${
                          item.dietary === 'veg' ? 'border-emerald-600' : 'border-red-600'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            item.dietary === 'veg' ? 'bg-emerald-600' : 'bg-red-600'
                          }`}
                        />
                      </span>
                      <h4 className="font-display font-bold text-sm text-[#1C1C1C]">
                        {item.name}
                      </h4>
                    </div>
                    <p className="text-xs text-[#535665] mt-1 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <span className="font-display font-bold text-sm text-[#1C1C1C]">
                      ₹{item.price}
                    </span>
                    <button
                      onClick={() => handleAdd(item)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        addedId === item.id
                          ? 'bg-[#1BA672] text-white'
                          : 'bg-[#FFF5EB] text-[#FC8019] hover:bg-[#FC8019] hover:text-white'
                      }`}
                    >
                      {addedId === item.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Added
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" /> Add to Squad Cart
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
