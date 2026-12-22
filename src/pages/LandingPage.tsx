import React from 'react';
import {
  ArrowRight,
  Users,
  Sparkles,
  Wallet,
  ShieldCheck,
  Clock,
  Play,
  Share2,
  CheckCircle2,
} from 'lucide-react';
import type { AppPage } from '../types/squad';

interface LandingPageProps {
  onNavigate: (page: AppPage) => void;
  onLoadDemo: () => void;
  onJoinCode: (code: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigate,
  onLoadDemo,
  onJoinCode,
}) => {
  const [inviteInput, setInviteInput] = React.useState('SQD-H4-2026');

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF5EB] to-[#FFFDFB] pt-10 pb-14 border-b border-[#E9E9EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#FC8019]/30 text-xs font-semibold text-[#FC8019] shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Swiggy Food for Thought 2.0 • Campus Innovation Concept</span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-[#1C1C1C] leading-[1.12] tracking-tight">
                Your cravings. Your squad.{' '}
                <span className="text-[#FC8019]">One smarter order.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#535665] max-w-2xl leading-relaxed">
                Join your hostel squad, discover the perfect restaurant, and unlock bigger savings
                together. Everyone orders what they love. Everyone saves together.
              </p>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={() => onNavigate('create')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FC8019] hover:bg-[#E56F0F] text-white font-semibold text-sm shadow-sm transition-all cursor-pointer"
                >
                  <span>Create a Squad Order</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={onLoadDemo}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#1C1C1C] hover:bg-black text-white font-semibold text-sm transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current text-[#FC8019]" />
                  <span>Try Interactive Demo</span>
                </button>
              </div>

              {/* Join Existing Squad */}
              <div className="bg-white p-2 rounded-2xl border border-[#E9E9EB] shadow-xs max-w-md flex items-center gap-2">
                <input
                  type="text"
                  value={inviteInput}
                  onChange={(e) => setInviteInput(e.target.value)}
                  placeholder="Enter Squad Code (e.g. SQD-H4-2026)"
                  className="flex-1 px-3 py-2 text-sm text-[#1C1C1C] bg-transparent focus:outline-none font-medium"
                />
                <button
                  onClick={() => onJoinCode(inviteInput)}
                  className="px-4 py-2 rounded-xl bg-[#FFF5EB] hover:bg-[#FC8019] text-[#FC8019] hover:text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  Join Squad
                </button>
              </div>
            </div>

            {/* Live Group Savings Illustration */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl border border-[#E9E9EB] p-6 shadow-md space-y-5">
                <div className="relative rounded-2xl overflow-hidden h-44">
                  <img
                    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
                    alt="Hostel squad feast"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-4">
                    <div className="text-white">
                      <span className="px-2 py-0.5 rounded-full bg-[#1BA672] text-[11px] font-semibold">
                        Live Demo Preview
                      </span>
                      <p className="font-display font-bold text-lg mt-1">
                        Hostel 4 Midnight Cravings
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#535665] font-medium">4 Friends Joined</span>
                    <span className="font-bold text-[#1BA672]">10% Squad Reward Unlocked</span>
                  </div>
                  <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full w-1/2 bg-gradient-to-r from-[#FC8019] to-[#1BA672] rounded-full" />
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                    <div className="p-2.5 rounded-xl bg-[#FFFDFB] border border-[#E9E9EB]">
                      <p className="text-[11px] text-[#535665]">Cart Value</p>
                      <p className="font-display font-bold text-base text-[#1C1C1C]">₹846</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
                      <p className="text-[11px] text-emerald-700">Squad Saved</p>
                      <p className="font-display font-bold text-base text-[#1BA672]">₹125</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#FFF5EB] border border-[#FC8019]/20">
                      <p className="text-[11px] text-[#FC8019]">Delivery/Person</p>
                      <p className="font-display font-bold text-base text-[#FC8019]">₹10</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1C1C1C]">
            How SquadCart Works
          </h2>
          <p className="text-sm text-[#535665] mt-2">
            From group craving chaos to one seamless hostel delivery in four simple steps.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              step: '01',
              title: 'Create & Share Link',
              desc: 'Set your hostel gate, order deadline, and share a 1-tap squad link on WhatsApp.',
              icon: <Share2 className="w-5 h-5 text-[#FC8019]" />,
            },
            {
              step: '02',
              title: 'AI Restaurant Match',
              desc: 'Friends add dietary prefs & budgets. AI picks the highest-scoring restaurant for all.',
              icon: <Sparkles className="w-5 h-5 text-[#FC8019]" />,
            },
            {
              step: '03',
              title: 'Unlock Group Tiers',
              desc: 'More friends = bigger collective discount (up to 20% off) + shared delivery fee.',
              icon: <Users className="w-5 h-5 text-[#FC8019]" />,
            },
            {
              step: '04',
              title: 'Auto-Split & Track',
              desc: 'Each student pays only their exact share. One rider delivers to the hostel gate.',
              icon: <CheckCircle2 className="w-5 h-5 text-[#1BA672]" />,
            },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-2xl border border-[#E9E9EB] p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#FFF5EB] flex items-center justify-center">
                  {item.icon}
                </div>
                <span className="font-display font-bold text-xs text-[#535665]">STEP {item.step}</span>
              </div>
              <h3 className="font-display font-bold text-base text-[#1C1C1C]">{item.title}</h3>
              <p className="text-sm text-[#535665] mt-1.5 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits & Campus Demo Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1C1C1C] rounded-3xl p-8 sm:p-10 text-white grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-[#FC8019]">
              Sample Campus Activity (Demo Data)
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl">
              Built for hostel nights, exam sprints, and weekend feasts.
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3">
                <Wallet className="w-5 h-5 text-[#FC8019] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">Budget-Safe Ordering</p>
                  <p className="text-xs text-gray-400">
                    Individual budget caps prevent overspending.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#FC8019] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">Zero Coordination Friction</p>
                  <p className="text-xs text-gray-400">
                    No more 50-message WhatsApp polls.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#1BA672] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm">Fair Bill Splitting</p>
                  <p className="text-xs text-gray-400">
                    Proportional or equal delivery split with 1-click pay.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {[
              { label: 'Avg. Squad Order Value', value: '₹1,140', sub: 'vs ₹265 solo (demo)' },
              { label: 'Avg. Student Savings', value: '₹68', sub: 'per order (demo)' },
              { label: 'Delivery Cost / Student', value: '₹7', sub: 'down from ₹40 (demo)' },
              { label: 'Repeat Group Rate', value: '74%', sub: 'weekly hostel squads (demo)' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white/5 border border-white/10 rounded-2xl p-4"
              >
                <p className="text-xs text-gray-400">{stat.label}</p>
                <p className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-1">
                  {stat.value}
                </p>
                <p className="text-[11px] text-[#FC8019] mt-1">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
