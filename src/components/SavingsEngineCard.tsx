import React from 'react';
import { PartyPopper, Users, Sparkles, TrendingDown } from 'lucide-react';
import { SAVINGS_TIERS, getSavingsTierInfo } from '../utils/calculations';

interface SavingsEngineCardProps {
  memberCount: number;
  foodSubtotal: number;
  totalSavings: number;
  compact?: boolean;
}

export const SavingsEngineCard: React.FC<SavingsEngineCardProps> = ({
  memberCount,
  foodSubtotal,
  totalSavings,
  compact = false,
}) => {
  const { currentTier, nextTier, membersNeeded, progressPercent, discountPercent } =
    getSavingsTierInfo(memberCount);

  const perMemberSavings = memberCount > 0 ? Math.round(totalSavings / memberCount) : 0;

  return (
    <div className="bg-white rounded-2xl border border-[#E9E9EB] p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#FFF5EB] text-[#FC8019]">
              <Sparkles className="w-3.5 h-3.5" />
              Collective Savings Engine
            </span>
            {currentTier && (
              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${currentTier.badgeColor}`}>
                {currentTier.label} • {currentTier.discountPercent}% OFF
              </span>
            )}
          </div>
          <h3 className="font-display font-bold text-lg text-[#1C1C1C] mt-2">
            {currentTier
              ? `Squad unlocked ${discountPercent}% collective reward!`
              : 'Add 2+ friends to unlock group rewards'}
          </h3>
        </div>

        <div className="text-right">
          <p className="text-xs text-[#535665]">Total Squad Savings</p>
          <p className="font-display font-extrabold text-2xl text-[#1BA672]">₹{totalSavings}</p>
          {memberCount > 0 && (
            <p className="text-[11px] text-[#535665]">~₹{perMemberSavings} saved/member</p>
          )}
        </div>
      </div>

      {/* Animated Progress Bar */}
      <div className="relative pt-1 pb-3">
        <div className="flex items-center justify-between text-xs font-medium text-[#535665] mb-1.5">
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-[#FC8019]" />
            {memberCount} {memberCount === 1 ? 'member' : 'members'} joined
          </span>
          {nextTier ? (
            <span className="text-[#FC8019] font-semibold">
              +{membersNeeded} more for {nextTier.discountPercent}% ({nextTier.label})
            </span>
          ) : (
            <span className="text-[#1BA672] font-semibold flex items-center gap-1">
              <PartyPopper className="w-3.5 h-3.5" /> Max 20% tier unlocked!
            </span>
          )}
        </div>

        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#FC8019] to-[#1BA672] rounded-full transition-all duration-500 ease-out"
            style={{ width: `${Math.max(6, progressPercent)}%` }}
          />
        </div>
      </div>

      {/* Tier Milestones */}
      {!compact && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-3">
          {SAVINGS_TIERS.map((tier) => {
            const unlocked = memberCount >= tier.minMembers;
            return (
              <div
                key={tier.minMembers}
                className={`p-2.5 rounded-xl border text-center transition-all ${
                  unlocked
                    ? 'border-[#1BA672]/40 bg-emerald-50/60'
                    : 'border-[#E9E9EB] bg-gray-50/60 opacity-75'
                }`}
              >
                <p className="text-xs font-semibold text-[#1C1C1C]">
                  {tier.minMembers} Members
                </p>
                <p
                  className={`font-display font-bold text-base ${
                    unlocked ? 'text-[#1BA672]' : 'text-[#535665]'
                  }`}
                >
                  {tier.discountPercent}% OFF
                </p>
                <p className="text-[10px] text-[#535665]">{tier.label}</p>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-3 pt-3 border-t border-[#E9E9EB] flex items-center justify-between text-[11px] text-[#535665]">
        <span className="flex items-center gap-1">
          <TrendingDown className="w-3.5 h-3.5 text-[#1BA672]" />
          Illustrative prototype tiers • Cart subtotal: ₹{foodSubtotal}
        </span>
        {foodSubtotal >= 1200 && (
          <span className="text-[#1BA672] font-semibold">Free Delivery Unlocked!</span>
        )}
      </div>
    </div>
  );
};
