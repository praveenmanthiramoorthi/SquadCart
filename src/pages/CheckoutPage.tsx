import React from 'react';
import { CheckCircle2, Clock, ShieldCheck, ArrowRight, AlertCircle } from 'lucide-react';
import type { SplitMethod, Squad } from '../types/squad';
import { calculateSquadBill } from '../utils/calculations';

interface CheckoutPageProps {
  squad: Squad;
  onChangeSplitMethod: (method: SplitMethod) => void;
  onToggleMemberPayment: (memberId: string) => void;
  onPlaceOrder: () => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  squad,
  onChangeSplitMethod,
  onToggleMemberPayment,
  onPlaceOrder,
}) => {
  const bill = calculateSquadBill(squad.members, squad.cart, squad.splitMethod);
  const paidCount = bill.memberBreakdowns.filter((m) => m.paymentStatus === 'paid').length;
  const totalMembers = bill.memberBreakdowns.length;
  const paymentProgress = totalMembers > 0 ? Math.round((paidCount / totalMembers) * 100) : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF5EB] text-[#FC8019] text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            Simulated Split & Checkout
          </span>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#1C1C1C] mt-2">
            Split Bill & Squad Payment
          </h1>
          <p className="text-sm text-[#535665]">
            Choose how delivery fees are split and simulate each member&apos;s payment confirmation.
          </p>
        </div>

        {/* Split Method Toggle */}
        <div className="bg-white border border-[#E9E9EB] rounded-xl p-1 flex items-center gap-1">
          <button
            onClick={() => onChangeSplitMethod('proportional')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              squad.splitMethod === 'proportional'
                ? 'bg-[#FC8019] text-white'
                : 'text-[#535665] hover:text-[#1C1C1C]'
            }`}
          >
            Proportional Order Split
          </button>
          <button
            onClick={() => onChangeSplitMethod('equal')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              squad.splitMethod === 'equal'
                ? 'bg-[#FC8019] text-white'
                : 'text-[#535665] hover:text-[#1C1C1C]'
            }`}
          >
            Equal Delivery Split
          </button>
        </div>
      </div>

      {/* Squad Payment Progress */}
      <div className="bg-white rounded-2xl border border-[#E9E9EB] p-5 space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="font-display font-bold text-[#1C1C1C]">
            Squad Payment Progress ({paidCount}/{totalMembers} Confirmed)
          </span>
          <span className="font-bold text-[#1BA672]">{paymentProgress}%</span>
        </div>
        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#1BA672] rounded-full transition-all duration-300"
            style={{ width: `${paymentProgress}%` }}
          />
        </div>
        <p className="text-xs text-[#535665]">
          Note: This is a simulated payment confirmation flow for prototype evaluation. No real UPI or payment gateway is connected.
        </p>
      </div>

      {/* Individual Breakdowns */}
      <div className="grid md:grid-cols-2 gap-4">
        {bill.memberBreakdowns.map((m) => (
          <div
            key={m.memberId}
            className={`bg-white rounded-2xl border p-5 space-y-3 transition-all ${
              m.paymentStatus === 'paid' ? 'border-[#1BA672]/50' : 'border-[#E9E9EB]'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FFF5EB] text-[#FC8019] font-bold text-sm flex items-center justify-center">
                  {m.avatar}
                </div>
                <div>
                  <p className="font-display font-bold text-base text-[#1C1C1C]">
                    {m.memberName}
                  </p>
                  <p className="text-xs text-[#535665]">Budget Limit: ₹{m.budgetLimit}</p>
                </div>
              </div>

              {m.paymentStatus === 'paid' ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-[#1BA672] text-xs font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Payment Confirmed
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold">
                  <Clock className="w-3.5 h-3.5" /> Pending Payment
                </span>
              )}
            </div>

            <div className="space-y-1.5 text-xs pt-2 border-t border-[#E9E9EB]">
              <div className="flex justify-between text-[#535665]">
                <span>Food Subtotal</span>
                <span>₹{m.foodSubtotal}</span>
              </div>
              <div className="flex justify-between text-[#1BA672]">
                <span>Squad Discount Share</span>
                <span>-₹{m.discountShare}</span>
              </div>
              <div className="flex justify-between text-[#535665]">
                <span>Tax & Platform Share</span>
                <span>₹{m.taxShare}</span>
              </div>
              <div className="flex justify-between text-[#535665]">
                <span>Delivery Share ({squad.splitMethod})</span>
                <span>{m.deliveryShare === 0 ? 'FREE' : `₹${m.deliveryShare}`}</span>
              </div>
              <div className="flex justify-between font-display font-bold text-sm text-[#1C1C1C] pt-2 border-t border-[#E9E9EB]">
                <span>Final Payable</span>
                <span>₹{m.finalPayable}</span>
              </div>
            </div>

            {!m.withinBudget && (
              <div className="flex items-center gap-1.5 text-[11px] text-amber-700 bg-amber-50 px-2.5 py-1.5 rounded-lg">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>Slightly above ₹{m.budgetLimit} budget cap</span>
              </div>
            )}

            <button
              onClick={() => onToggleMemberPayment(m.memberId)}
              className={`w-full py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                m.paymentStatus === 'paid'
                  ? 'bg-gray-100 text-[#535665] hover:bg-gray-200'
                  : 'bg-[#1C1C1C] text-white hover:bg-black'
              }`}
            >
              {m.paymentStatus === 'paid' ? 'Undo Simulated Payment' : `Pay My Share (₹${m.finalPayable})`}
            </button>
          </div>
        ))}
      </div>

      {/* Place Order */}
      <div className="bg-[#1C1C1C] text-white rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-gray-400">Combined Squad Total</p>
          <p className="font-display font-extrabold text-2xl">
            ₹{bill.finalPayable}{' '}
            <span className="text-sm font-normal text-[#1BA672]">
              (Saved ₹{bill.totalSavings})
            </span>
          </p>
        </div>

        <button
          onClick={onPlaceOrder}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FC8019] hover:bg-[#E56F0F] text-white font-semibold text-sm shadow-sm cursor-pointer"
        >
          <span>Place Squad Order (Simulated)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
