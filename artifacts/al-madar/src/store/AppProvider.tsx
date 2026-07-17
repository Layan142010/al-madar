import React, { createContext, useContext, useState, ReactNode } from 'react';
import mockData from '../data/mock-data.json';

interface Bank {
  id: string;
  name: string;
  type: string;
  balance: number;
  logoText: string;
  color: string;
}

interface User {
  name: string;
  phone: string;
  points: number;
}

interface AppState {
  isDemoMode: boolean;
  linkedBanks: string[];
  user: User;
  setDemoMode: (val: boolean) => void;
  linkBank: (id: string) => void;
  unlinkBank: (id: string) => void;
  setUser: (user: User) => void;
  allBanks: Bank[];
  totalBalance: number;
  resetApp: () => void;
  redeemReward: (rewardId: string) => boolean;
  transfer: (fromId: string, toId: string, amount: number) => boolean;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [isDemoMode, setDemoModeState] = useState(false);
  const [linkedBanks, setLinkedBanks] = useState<string[]>([]);
  const [user, setUser] = useState<User>(mockData.user);

  const [allBanks, setAllBanks] = useState<Bank[]>(mockData.banks);

  const linkBank = (id: string) => {
    if (!linkedBanks.includes(id)) {
      setLinkedBanks([...linkedBanks, id]);
    }
  };

  const unlinkBank = (id: string) => {
    setLinkedBanks(linkedBanks.filter(b => b !== id));
  };

  const setDemoMode = (val: boolean) => {
    setDemoModeState(val);
    setAllBanks(mockData.banks);
    if (val) {
      setLinkedBanks(mockData.banks.map(b => b.id));
      setUser(mockData.user);
    }
  };

  const resetApp = () => {
    setDemoModeState(false);
    setAllBanks(mockData.banks);
    setLinkedBanks([]);
    setUser({ name: '', phone: '', points: 0 });
  };

  const redeemReward = (rewardId: string): boolean => {
    const reward = mockData.rewards.find(r => r.id === rewardId);
    if (!reward) return false;
    if (user.points < reward.costPoints) return false;

    setUser({ ...user, points: user.points - reward.costPoints });
    return true;
  };

  const transfer = (fromId: string, toId: string, amount: number): boolean => {
    if (amount <= 0) return false;
    const fromBank = allBanks.find(b => b.id === fromId);
    const toBank = allBanks.find(b => b.id === toId);
    if (!fromBank || !toBank) return false;
    if (fromBank.balance < amount) return false;
    if (fromId === toId) return false;

    setAllBanks(prev => prev.map(b => {
      if (b.id === fromId) return { ...b, balance: b.balance - amount };
      if (b.id === toId) return { ...b, balance: b.balance + amount };
      return b;
    }));
    return true;
  };

  const activeBanks = allBanks.filter(b => linkedBanks.includes(b.id));
  const totalBalance = activeBanks.reduce((sum, b) => sum + b.balance, 0);

  return (
    <AppContext.Provider value={{
      isDemoMode, setDemoMode,
      linkedBanks, linkBank, unlinkBank,
      user, setUser,
      allBanks, totalBalance,
      resetApp, redeemReward, transfer
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppProvider");
  return ctx;
};
