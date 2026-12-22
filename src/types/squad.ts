export type DietaryType = 'veg' | 'non-veg' | 'egg';

export type SplitMethod = 'equal' | 'proportional';

export type MemberPaymentStatus = 'pending' | 'paid';

export type OrderStage =
  | 'drafting'
  | 'placed'
  | 'confirmed'
  | 'preparing'
  | 'out_for_delivery'
  | 'delivered';

export interface MemberPreference {
  dietary: 'veg' | 'non-veg' | 'both';
  cuisines: string[];
  maxBudget: number;
  craving: string;
  allergies?: string;
}

export interface SquadMember {
  id: string;
  name: string;
  avatar: string;
  hostelRoom: string;
  isCreator?: boolean;
  status: 'ready' | 'browsing' | 'paid';
  paymentStatus: MemberPaymentStatus;
  preference: MemberPreference;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  dietary: DietaryType;
  category: string;
  image: string;
  isBestseller?: boolean;
  prepTimeMins?: number;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisines: string[];
  rating: number;
  reviewCount: string;
  deliveryTimeMins: number;
  costForTwo: number;
  hasComboDiscounts: boolean;
  comboLabel?: string;
  vegOnly: boolean;
  image: string;
  distanceKm: number;
  menu: MenuItem[];
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  memberId: string;
  quantity: number;
}

export interface SavingsTier {
  minMembers: number;
  discountPercent: number;
  label: string;
  badgeColor: string;
}

export interface Squad {
  id: string;
  name: string;
  college: string;
  hostel: string;
  deliveryLocation: string;
  category: string;
  deadlineMinutes: number;
  minOrderTarget: number;
  inviteCode: string;
  createdAt: string;
  status: 'active' | 'completed';
  selectedRestaurantId: string | null;
  members: SquadMember[];
  cart: CartItem[];
  splitMethod: SplitMethod;
  orderStage: OrderStage;
}

export interface AIMatchResult {
  restaurant: Restaurant;
  matchScore: number;
  reasons: string[];
  preferencesSatisfied: number;
  totalMembers: number;
  withinBudgetCount: number;
}

export interface MemberBillBreakdown {
  memberId: string;
  memberName: string;
  avatar: string;
  foodSubtotal: number;
  taxShare: number;
  deliveryShare: number;
  discountShare: number;
  finalPayable: number;
  budgetLimit: number;
  withinBudget: boolean;
  paymentStatus: MemberPaymentStatus;
}

export interface SquadBillSummary {
  foodSubtotal: number;
  discountPercent: number;
  discountAmount: number;
  taxesAndFees: number;
  deliveryFee: number;
  finalPayable: number;
  totalSavings: number;
  memberBreakdowns: MemberBillBreakdown[];
}

export type AppPage =
  | 'landing'
  | 'dashboard'
  | 'create'
  | 'room'
  | 'matching'
  | 'cart'
  | 'checkout'
  | 'tracking'
  | 'impact';
