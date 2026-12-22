import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { TrendingUp, Users, Truck, Repeat } from 'lucide-react';
import { CAMPUS_DEMO_STATS } from '../data/mockData';

const COMPARISON_DATA = [
  { metric: 'Order Value (₹)', Solo: 265, Squad: 1140 },
  { metric: 'Delivery Cost/User (₹)', Solo: 40, Squad: 7 },
  { metric: 'Avg Savings/User (₹)', Solo: 15, Squad: 68 },
];

export const ImpactDashboardPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <span className="inline-block px-3 py-1 rounded-full bg-[#FFF5EB] text-[#FC8019] text-xs font-semibold">
          Simulated Business Impact • Prototype Metrics
        </span>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#1C1C1C] mt-2">
          Swiggy SquadCart Business Impact
        </h1>
        <p className="text-sm text-[#535665] mt-1 max-w-2xl">
          Illustrative unit-economics model showing how group ordering drives higher AOV, lower
          delivery cost per customer, and organic campus acquisition.
        </p>
      </div>

      {/* KPI Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Avg. Squad Order Value',
            value: `₹${CAMPUS_DEMO_STATS.avgSquadOrderValue}`,
            sub: '4.3x higher than solo orders',
            icon: <TrendingUp className="w-4 h-4 text-[#FC8019]" />,
          },
          {
            label: 'Delivery Cost / Customer',
            value: `₹${CAMPUS_DEMO_STATS.deliveryCostPerCustomerSquad}`,
            sub: 'Down from ₹40 solo delivery',
            icon: <Truck className="w-4 h-4 text-[#1BA672]" />,
          },
          {
            label: 'New Users / Squad Invite',
            value: `${CAMPUS_DEMO_STATS.newUsersPerSquadInvite}`,
            sub: 'Organic campus viral loop',
            icon: <Users className="w-4 h-4 text-[#FC8019]" />,
          },
          {
            label: 'Repeat Group Order Rate',
            value: CAMPUS_DEMO_STATS.repeatGroupOrderRate,
            sub: 'Weekly hostel squad retention',
            icon: <Repeat className="w-4 h-4 text-[#1BA672]" />,
          },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white rounded-2xl border border-[#E9E9EB] p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-[#535665]">{kpi.label}</p>
              {kpi.icon}
            </div>
            <p className="font-display font-extrabold text-2xl text-[#1C1C1C] mt-2">
              {kpi.value}
            </p>
            <p className="text-xs text-[#535665] mt-1">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Chart + Hypothesis */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E9E9EB] p-6">
          <h2 className="font-display font-bold text-lg text-[#1C1C1C] mb-1">
            Solo vs. Squad Economics (Simulated)
          </h2>
          <p className="text-xs text-[#535665] mb-4">
            Comparison of order value, delivery cost per student, and savings.
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={COMPARISON_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E9E9EB" />
                <XAxis dataKey="metric" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="Solo" fill="#535665" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Squad" fill="#FC8019" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#1C1C1C] text-white rounded-2xl p-6 space-y-4">
          <h2 className="font-display font-bold text-lg">Core Business Hypothesis</h2>
          <ul className="space-y-3 text-sm text-gray-300">
            <li>
              <strong className="text-white">1. Higher Group AOV:</strong> Combining 4–6 hostel
              orders into one cart increases average order value by 3–4x.
            </li>
            <li>
              <strong className="text-white">2. Lower Delivery Cost/User:</strong> One rider
              delivers to a single hostel gate, slashing last-mile cost per customer.
            </li>
            <li>
              <strong className="text-white">3. Organic Campus Growth:</strong> Every squad invite
              link brings friends into the Swiggy ecosystem with zero paid CAC.
            </li>
            <li>
              <strong className="text-white">4. Habitual Retention:</strong> Collective savings
              tiers incentivize recurring group orders during exams and weekends.
            </li>
          </ul>
          <p className="text-[11px] text-gray-400 pt-2 border-t border-white/10">
            Disclaimer: All metrics shown are simulated prototype estimates for Food for Thought 2.0,
            not official Swiggy performance data.
          </p>
        </div>
      </div>
    </div>
  );
};
