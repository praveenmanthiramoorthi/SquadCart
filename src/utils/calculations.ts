import type {
  AIMatchResult,
  CartItem,
  MemberBillBreakdown,
  Restaurant,
  SavingsTier,
  SplitMethod,
  SquadBillSummary,
  SquadMember,
} from '../types/squad';

export const SAVINGS_TIERS: SavingsTier[] = [
  { minMembers: 2, discountPercent: 5, label: 'Duo Saver', badgeColor: 'bg-amber-100 text-amber-800' },
  { minMembers: 4, discountPercent: 10, label: 'Squad Boost', badgeColor: 'bg-orange-100 text-orange-800' },
  { minMembers: 6, discountPercent: 15, label: 'Hostel Feast', badgeColor: 'bg-emerald-100 text-emerald-800' },
  { minMembers: 8, discountPercent: 20, label: 'Campus Mega', badgeColor: 'bg-purple-100 text-purple-800' },
];

export function getSavingsTierInfo(memberCount: number) {
  let currentTier: SavingsTier | null = null;
  let nextTier: SavingsTier | null = SAVINGS_TIERS[0];

  for (let i = 0; i < SAVINGS_TIERS.length; i++) {
    if (memberCount >= SAVINGS_TIERS[i].minMembers) {
      currentTier = SAVINGS_TIERS[i];
      nextTier = SAVINGS_TIERS[i + 1] ?? null;
    }
  }

  const membersNeeded = nextTier ? Math.max(0, nextTier.minMembers - memberCount) : 0;
  const maxMembers = SAVINGS_TIERS[SAVINGS_TIERS.length - 1].minMembers;
  const progressPercent = Math.min(100, Math.round((memberCount / maxMembers) * 100));

  return {
    currentTier,
    nextTier,
    membersNeeded,
    progressPercent,
    discountPercent: currentTier?.discountPercent ?? 0,
  };
}

export function calculateSquadBill(
  members: SquadMember[],
  cart: CartItem[],
  splitMethod: SplitMethod
): SquadBillSummary {
  const activeMembers = members.length;
  const { discountPercent } = getSavingsTierInfo(activeMembers);

  const memberSubtotals = new Map<string, number>();
  members.forEach((m) => memberSubtotals.set(m.id, 0));

  cart.forEach((item) => {
    const prev = memberSubtotals.get(item.memberId) ?? 0;
    memberSubtotals.set(item.memberId, prev + item.menuItem.price * item.quantity);
  });

  const foodSubtotal = Array.from(memberSubtotals.values()).reduce((sum, v) => sum + v, 0);
  const discountAmount = Math.round((foodSubtotal * discountPercent) / 100);
  const discountedFood = Math.max(0, foodSubtotal - discountAmount);

  // 5% GST on discounted food + ₹10 platform fee
  const taxesAndFees = foodSubtotal > 0 ? Math.round(discountedFood * 0.05) + 10 : 0;
  // Base delivery fee ₹40, waived if foodSubtotal >= 1200
  const deliveryFee = foodSubtotal === 0 ? 0 : foodSubtotal >= 1200 ? 0 : 40;
  const deliverySavings = foodSubtotal >= 1200 ? 40 : 0;

  const finalPayable = discountedFood + taxesAndFees + deliveryFee;
  const totalSavings = discountAmount + deliverySavings;

  const memberBreakdowns: MemberBillBreakdown[] = members.map((member) => {
    const sub = memberSubtotals.get(member.id) ?? 0;
    const shareRatio = foodSubtotal > 0 ? sub / foodSubtotal : 0;

    const discountShare = Math.round(discountAmount * shareRatio);
    const taxShare = Math.round(taxesAndFees * shareRatio);

    let deliveryShare = 0;
    if (deliveryFee > 0 && activeMembers > 0) {
      deliveryShare =
        splitMethod === 'equal'
          ? Math.round(deliveryFee / activeMembers)
          : Math.round(deliveryFee * shareRatio);
    }

    const memberFinal = Math.max(0, sub - discountShare + taxShare + deliveryShare);

    return {
      memberId: member.id,
      memberName: member.name,
      avatar: member.avatar,
      foodSubtotal: sub,
      taxShare,
      deliveryShare,
      discountShare,
      finalPayable: memberFinal,
      budgetLimit: member.preference.maxBudget,
      withinBudget: memberFinal <= member.preference.maxBudget,
      paymentStatus: member.paymentStatus,
    };
  });

  return {
    foodSubtotal,
    discountPercent,
    discountAmount,
    taxesAndFees,
    deliveryFee,
    finalPayable,
    totalSavings,
    memberBreakdowns,
  };
}

export function matchRestaurantsForSquad(
  restaurants: Restaurant[],
  members: SquadMember[],
  extraFilters?: {
    dietary?: 'all' | 'veg' | 'non-veg';
    cuisine?: string;
    maxPricePerPerson?: number;
  }
): AIMatchResult[] {
  if (members.length === 0) {
    return restaurants.map((r) => ({
      restaurant: r,
      matchScore: Math.round(r.rating * 18),
      reasons: [`Rated ${r.rating}★ on campus`, `Delivers in ${r.deliveryTimeMins} mins`],
      preferencesSatisfied: 0,
      totalMembers: 0,
      withinBudgetCount: 0,
    }));
  }

  return restaurants
    .filter((r) => {
      if (extraFilters?.dietary === 'veg' && !r.vegOnly) return false;
      if (
        extraFilters?.cuisine &&
        extraFilters.cuisine !== 'All' &&
        !r.cuisines.some((c) => c.toLowerCase().includes(extraFilters.cuisine!.toLowerCase()))
      ) {
        return false;
      }
      return true;
    })
    .map((restaurant) => {
      let preferencesSatisfied = 0;
      let withinBudgetCount = 0;
      const reasons: string[] = [];

      members.forEach((m) => {
        const wantsVeg = m.preference.dietary === 'veg';
        const hasVegOptions = restaurant.menu.some((item) => item.dietary === 'veg');
        const hasNonVegOptions = restaurant.menu.some((item) => item.dietary === 'non-veg');

        const dietOk = wantsVeg ? hasVegOptions : m.preference.dietary === 'non-veg' ? hasNonVegOptions : true;
        const cuisineOk = m.preference.cuisines.some((c) =>
          restaurant.cuisines.some((rc) => rc.toLowerCase().includes(c.toLowerCase()))
        );

        if (dietOk && (cuisineOk || restaurant.menu.length >= 4)) {
          preferencesSatisfied += 1;
        }

        const avgItemPrice =
          restaurant.menu.reduce((s, i) => s + i.price, 0) / Math.max(1, restaurant.menu.length);
        const cap = extraFilters?.maxPricePerPerson ?? m.preference.maxBudget;
        if (avgItemPrice <= cap) {
          withinBudgetCount += 1;
        }
      });

      const prefRatio = preferencesSatisfied / members.length;
      const budgetRatio = withinBudgetCount / members.length;
      const ratingScore = (restaurant.rating / 5) * 20;
      const speedScore = restaurant.deliveryTimeMins <= 30 ? 10 : 5;
      const comboScore = restaurant.hasComboDiscounts ? 10 : 0;

      const matchScore = Math.min(
        99,
        Math.round(prefRatio * 40 + budgetRatio * 20 + ratingScore + speedScore + comboScore)
      );

      reasons.push(`Satisfies ${preferencesSatisfied}/${members.length} squad preferences`);
      reasons.push(`Fits budget for ${withinBudgetCount}/${members.length} members`);
      if (restaurant.hasComboDiscounts && restaurant.comboLabel) {
        reasons.push(restaurant.comboLabel);
      }
      reasons.push(`Fast ${restaurant.deliveryTimeMins} min hostel delivery`);

      return {
        restaurant,
        matchScore,
        reasons,
        preferencesSatisfied,
        totalMembers: members.length,
        withinBudgetCount,
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore);
}
