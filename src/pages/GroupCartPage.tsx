import React from 'react';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import type { AppPage, Squad } from '../types/squad';
import { calculateSquadBill } from '../utils/calculations';
import { SavingsEngineCard } from '../components/SavingsEngineCard';

interface GroupCartPageProps {
  squad: Squad;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onUpdateBudget: (memberId: string, budget: number) => void;
  onNavigate: (page: AppPage) => void;
}

export const GroupCartPage: React.FC<GroupCartPageProps> = ({
  squad,
  onUpdateQuantity,
  onRemoveItem,
  onUpdateBudget,
  onNavigate,
}) => {
  const bill = calculateSquadBill(squad.members, squad.cart, squad.splitMethod);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#1C1C1C]">
            Shared Group Cart
          </h1>
          <p className="text-sm text-[#535665]">
            Review individual orders, adjust quantities, and track collective savings.
          </p>
        </div>

        <button
          onClick={() => onNavigate('matching')}
          className="px-4 py-2 rounded-xl border border-[#E9E9EB] bg-white text-sm font-semibold text-[#1C1C1C] hover:bg-gray-50 cursor-pointer"
        >
          + Add More Items
        </button>
      </div>

      <SavingsEngineCard
        memberCount={squad.members.length}
        foodSubtotal={bill.foodSubtotal}
        totalSavings={bill.totalSavings}
        compact
      />

      {squad.cart.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E9E9EB] p-12 text-center space-y-3">
          <ShoppingBag className="w-10 h-10 text-gray-300 mx-auto" />
          <h3 className="font-display font-bold text-lg text-[#1C1C1C]">
            Your Squad Cart is empty
          </h3>
          <p className="text-sm text-[#535665]">
            Head to AI Restaurant Match to add dishes for your squad.
          </p>
          <button
            onClick={() => onNavigate('matching')}
            className="px-5 py-2.5 rounded-xl bg-[#FC8019] text-white text-sm font-semibold cursor-pointer"
          >
            Browse Restaurants
          </button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Member-by-member Cart */}
          <div className="lg:col-span-8 space-y-4">
            {squad.members.map((member) => {
              const memberItems = squad.cart.filter((c) => c.memberId === member.id);
              const breakdown = bill.memberBreakdowns.find((b) => b.memberId === member.id);

              return (
                <div
                  key={member.id}
                  className="bg-white rounded-2xl border border-[#E9E9EB] p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E9E9EB]">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#FFF5EB] text-[#FC8019] font-bold text-xs flex items-center justify-center">
                        {member.avatar}
                      </div>
                      <div>
                        <p className="font-display font-bold text-sm text-[#1C1C1C]">
                          {member.name}
                        </p>
                        <p className="text-xs text-[#535665]">
                          Subtotal: ₹{breakdown?.foodSubtotal ?? 0}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#535665]">Budget: ₹</span>
                      <input
                        type="number"
                        min={50}
                        step={50}
                        value={member.preference.maxBudget}
                        onChange={(e) => onUpdateBudget(member.id, Number(e.target.value))}
                        className="w-20 px-2 py-1 rounded-lg border border-[#E9E9EB] text-xs font-semibold text-right"
                      />
                    </div>
                  </div>

                  {memberItems.length === 0 ? (
                    <p className="text-xs text-[#535665] italic">No items selected yet.</p>
                  ) : (
                    <div className="space-y-2.5">
                      {memberItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={item.menuItem.image}
                              alt={item.menuItem.name}
                              className="w-12 h-12 rounded-lg object-cover shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="font-medium text-sm text-[#1C1C1C] truncate">
                                {item.menuItem.name}
                              </p>
                              <p className="text-xs text-[#535665]">
                                ₹{item.menuItem.price} each
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <div className="flex items-center border border-[#E9E9EB] rounded-lg">
                              <button
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                className="p-1.5 text-[#535665] hover:text-[#1C1C1C] cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-2.5 text-xs font-bold">{item.quantity}</span>
                              <button
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                className="p-1.5 text-[#535665] hover:text-[#1C1C1C] cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <span className="font-semibold text-sm w-14 text-right">
                              ₹{item.menuItem.price * item.quantity}
                            </span>
                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="p-1.5 text-gray-400 hover:text-red-600 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bill Summary */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-2xl border border-[#E9E9EB] p-6 space-y-4 sticky top-24">
              <h2 className="font-display font-bold text-lg text-[#1C1C1C]">
                Combined Cart Summary
              </h2>

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-[#535665]">
                  <span>Restaurant Subtotal</span>
                  <span className="font-medium text-[#1C1C1C]">₹{bill.foodSubtotal}</span>
                </div>
                <div className="flex justify-between text-[#1BA672]">
                  <span>Squad Discount ({bill.discountPercent}%)</span>
                  <span className="font-semibold">-₹{bill.discountAmount}</span>
                </div>
                <div className="flex justify-between text-[#535665]">
                  <span>Estimated Taxes & Platform Fee</span>
                  <span className="font-medium text-[#1C1C1C]">₹{bill.taxesAndFees}</span>
                </div>
                <div className="flex justify-between text-[#535665]">
                  <span>Delivery Fee</span>
                  <span className="font-medium text-[#1C1C1C]">
                    {bill.deliveryFee === 0 ? (
                      <span className="text-[#1BA672] font-semibold">FREE</span>
                    ) : (
                      `₹${bill.deliveryFee}`
                    )}
                  </span>
                </div>

                <div className="pt-3 border-t border-[#E9E9EB] flex justify-between items-center">
                  <span className="font-display font-bold text-base text-[#1C1C1C]">
                    Final Payable
                  </span>
                  <span className="font-display font-extrabold text-xl text-[#1C1C1C]">
                    ₹{bill.finalPayable}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-[#1BA672] font-semibold text-center">
                Total Squad Savings: ₹{bill.totalSavings}
              </div>

              <button
                onClick={() => onNavigate('checkout')}
                className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#FC8019] hover:bg-[#E56F0F] text-white font-semibold text-sm shadow-sm cursor-pointer"
              >
                <span>Proceed to Split Bill</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
