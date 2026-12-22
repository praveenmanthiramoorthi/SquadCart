import React, { useState } from 'react';
import {
  Users,
  ShoppingBag,
  Sparkles,
  LayoutDashboard,
  TrendingUp,
  Menu,
  X,
  Play,
} from 'lucide-react';
import type { AppPage } from '../types/squad';

interface NavbarProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
  cartCount: number;
  memberCount: number;
  onLoadDemo: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  cartCount,
  memberCount,
  onLoadDemo,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: AppPage; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'room', label: 'Squad Room', icon: <Users className="w-4 h-4" />, badge: memberCount },
    { id: 'matching', label: 'AI Match', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'cart', label: 'Group Cart', icon: <ShoppingBag className="w-4 h-4" />, badge: cartCount },
    { id: 'impact', label: 'Impact', icon: <TrendingUp className="w-4 h-4" /> },
  ];

  const handleNav = (page: AppPage) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E9E9EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <button
            onClick={() => handleNav('landing')}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-[#FC8019] flex items-center justify-center text-white font-bold text-lg shadow-sm group-hover:scale-105 transition-transform">
              S
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-lg tracking-tight text-[#1C1C1C]">
                  Swiggy <span className="text-[#FC8019]">SquadCart</span>
                </span>
              </div>
              <p className="text-[10px] font-medium text-[#535665] -mt-0.5 hidden sm:block">
                Everyone orders what they love. Everyone saves together.
              </p>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#FFF5EB] text-[#FC8019] font-semibold'
                      : 'text-[#535665] hover:bg-gray-50 hover:text-[#1C1C1C]'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={`ml-0.5 px-1.5 py-0.5 text-[11px] rounded-full font-semibold ${
                        active ? 'bg-[#FC8019] text-white' : 'bg-gray-100 text-[#1C1C1C]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right CTA */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              onClick={onLoadDemo}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1C1C1C] text-white text-sm font-semibold hover:bg-black transition-colors cursor-pointer shadow-sm"
            >
              <Play className="w-3.5 h-3.5 fill-current text-[#FC8019]" />
              <span>Try Interactive Demo</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-xl text-[#535665] hover:bg-gray-100"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E9E9EB] bg-white px-4 py-3 space-y-1.5">
          {navItems.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium ${
                  active ? 'bg-[#FFF5EB] text-[#FC8019] font-semibold' : 'text-[#535665]'
                }`}
              >
                <span className="flex items-center gap-2">
                  {item.icon}
                  {item.label}
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="px-2 py-0.5 text-xs rounded-full bg-[#FC8019] text-white font-semibold">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
          <button
            onClick={() => {
              onLoadDemo();
              setMobileOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1C1C1C] text-white text-sm font-semibold mt-2"
          >
            <Play className="w-3.5 h-3.5 fill-current text-[#FC8019]" />
            Try Interactive Demo
          </button>
        </div>
      )}
    </header>
  );
};
