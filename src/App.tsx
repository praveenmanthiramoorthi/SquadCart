import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { CreateSquadPage } from './pages/CreateSquadPage';
import { SquadRoomPage } from './pages/SquadRoomPage';
import { AIMatchingPage } from './pages/AIMatchingPage';
import { GroupCartPage } from './pages/GroupCartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderTrackingPage } from './pages/OrderTrackingPage';
import { ImpactDashboardPage } from './pages/ImpactDashboardPage';
import { DEMO_ACTIVE_SQUAD, PAST_SQUADS } from './data/mockData';
import { restaurantProvider } from './services/restaurantProvider';
import type { AppPage, MenuItem, Restaurant, SplitMethod, Squad, SquadMember } from './types/squad';

const STORAGE_KEY = 'swiggy_squadcart_demo_v1';

export function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>('landing');
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const [activeSquad, setActiveSquad] = useState<Squad>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return DEMO_ACTIVE_SQUAD;
  });

  useEffect(() => {
    restaurantProvider.getRestaurants().then(setRestaurants);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(activeSquad));
    } catch {
      // ignore storage errors
    }
  }, [activeSquad]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleLoadDemo = () => {
    setActiveSquad(DEMO_ACTIVE_SQUAD);
    setCurrentPage('room');
    showToast('Interactive Demo Squad loaded! Try adding friends or changing quantities.');
  };

  const handleJoinCode = (code: string) => {
    setCurrentPage('room');
    showToast(`Joined Squad ${code || activeSquad.inviteCode}`);
  };

  const handleCreateSquad = (data: Partial<Squad> & { creatorBudget: number }) => {
    const newSquad: Squad = {
      ...DEMO_ACTIVE_SQUAD,
      id: `sq-${Date.now()}`,
      name: data.name || 'New Hostel Squad',
      college: data.college || 'IIT Bombay',
      hostel: data.hostel || 'Hostel 4',
      deliveryLocation: data.deliveryLocation || 'Hostel Main Gate',
      category: data.category || 'Biryani & North Indian',
      deadlineMinutes: data.deadlineMinutes || 20,
      minOrderTarget: data.minOrderTarget || 1000,
      inviteCode: data.inviteCode || 'SQD-NEW',
      createdAt: 'Just now',
      orderStage: 'drafting',
      members: [
        {
          ...DEMO_ACTIVE_SQUAD.members[0],
          preference: {
            ...DEMO_ACTIVE_SQUAD.members[0].preference,
            maxBudget: data.creatorBudget,
          },
        },
      ],
      cart: [],
    };
    setActiveSquad(newSquad);
    setCurrentPage('room');
    showToast(`Created "${newSquad.name}"! Share your invite link.`);
  };

  const handleAddMember = (member: SquadMember) => {
    setActiveSquad((prev) => ({
      ...prev,
      members: [...prev.members, member],
    }));
    showToast(`${member.name} joined the squad!`);
  };

  const handleRemoveMember = (memberId: string) => {
    setActiveSquad((prev) => ({
      ...prev,
      members: prev.members.filter((m) => m.id !== memberId),
      cart: prev.cart.filter((c) => c.memberId !== memberId),
    }));
  };

  const handleSelectRestaurant = (restaurantId: string) => {
    setActiveSquad((prev) => ({
      ...prev,
      selectedRestaurantId: restaurantId,
    }));
  };

  const handleAddToCart = (menuItem: MenuItem, memberId: string) => {
    setActiveSquad((prev) => {
      const existing = prev.cart.find(
        (c) => c.menuItem.id === menuItem.id && c.memberId === memberId
      );
      if (existing) {
        return {
          ...prev,
          cart: prev.cart.map((c) =>
            c.id === existing.id ? { ...c, quantity: c.quantity + 1 } : c
          ),
        };
      }
      return {
        ...prev,
        cart: [
          ...prev.cart,
          { id: `cart-${Date.now()}-${Math.random()}`, menuItem, memberId, quantity: 1 },
        ],
      };
    });
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setActiveSquad((prev) => ({
      ...prev,
      cart: prev.cart
        .map((c) => (c.id === cartItemId ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0),
    }));
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setActiveSquad((prev) => ({
      ...prev,
      cart: prev.cart.filter((c) => c.id !== cartItemId),
    }));
  };

  const handleUpdateBudget = (memberId: string, budget: number) => {
    setActiveSquad((prev) => ({
      ...prev,
      members: prev.members.map((m) =>
        m.id === memberId
          ? { ...m, preference: { ...m.preference, maxBudget: budget } }
          : m
      ),
    }));
  };

  const handleChangeSplitMethod = (splitMethod: SplitMethod) => {
    setActiveSquad((prev) => ({ ...prev, splitMethod }));
  };

  const handleToggleMemberPayment = (memberId: string) => {
    setActiveSquad((prev) => ({
      ...prev,
      members: prev.members.map((m) =>
        m.id === memberId
          ? { ...m, paymentStatus: m.paymentStatus === 'paid' ? 'pending' : 'paid' }
          : m
      ),
    }));
  };

  const handlePlaceOrder = () => {
    setActiveSquad((prev) => ({ ...prev, orderStage: 'confirmed' }));
    setCurrentPage('tracking');
    showToast('Squad order placed! Tracking live delivery.');
  };

  const cartCount = activeSquad.cart.reduce((s, c) => s + c.quantity, 0);
  const selectedRestaurant = restaurants.find((r) => r.id === activeSquad.selectedRestaurantId);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDFB]">
      <Navbar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        cartCount={cartCount}
        memberCount={activeSquad.members.length}
        onLoadDemo={handleLoadDemo}
      />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#1C1C1C] text-white px-4 py-3 rounded-xl shadow-lg text-sm font-medium border border-white/10">
          {toast}
        </div>
      )}

      <main className="flex-1">
        {currentPage === 'landing' && (
          <LandingPage
            onNavigate={setCurrentPage}
            onLoadDemo={handleLoadDemo}
            onJoinCode={handleJoinCode}
          />
        )}
        {currentPage === 'dashboard' && (
          <DashboardPage
            activeSquad={activeSquad}
            pastSquads={PAST_SQUADS}
            onNavigate={setCurrentPage}
            onJoinCode={handleJoinCode}
          />
        )}
        {currentPage === 'create' && (
          <CreateSquadPage onCreateSquad={handleCreateSquad} />
        )}
        {currentPage === 'room' && (
          <SquadRoomPage
            squad={activeSquad}
            restaurants={restaurants}
            onAddMember={handleAddMember}
            onRemoveMember={handleRemoveMember}
            onSelectRestaurant={handleSelectRestaurant}
            onNavigate={setCurrentPage}
          />
        )}
        {currentPage === 'matching' && (
          <AIMatchingPage
            squad={activeSquad}
            restaurants={restaurants}
            onSelectRestaurant={handleSelectRestaurant}
            onAddToCart={handleAddToCart}
            onNavigate={setCurrentPage}
          />
        )}
        {currentPage === 'cart' && (
          <GroupCartPage
            squad={activeSquad}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveCartItem}
            onUpdateBudget={handleUpdateBudget}
            onNavigate={setCurrentPage}
          />
        )}
        {currentPage === 'checkout' && (
          <CheckoutPage
            squad={activeSquad}
            onChangeSplitMethod={handleChangeSplitMethod}
            onToggleMemberPayment={handleToggleMemberPayment}
            onPlaceOrder={handlePlaceOrder}
          />
        )}
        {currentPage === 'tracking' && (
          <OrderTrackingPage squad={activeSquad} restaurant={selectedRestaurant} />
        )}
        {currentPage === 'impact' && <ImpactDashboardPage />}
      </main>

      <footer className="border-t border-[#E9E9EB] bg-white py-6 text-center text-xs text-[#535665]">
        Swiggy SquadCart • Food for Thought 2.0 Prototype • All metrics, discounts & payments are simulated for demo purposes.
      </footer>
    </div>
  );
}

export default App;
