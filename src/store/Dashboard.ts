// src/store/dashboard.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Holding {
  token: string;
  symbol: string;
  price: number;
  change24h: number;
  marketCap: number;
}

interface DashboardState {
  portfolioValue: number;
  costBasis: number;
  cash: number;
  totalReturn: number;
  walletScore: number;
  holdings: Holding[];
  loadDashboardData: () => void;
}

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set) => ({
      portfolioValue: 52000,
      costBasis: 41000,
      cash: 3000,
      totalReturn: 11000,
      walletScore: 86,
      holdings: [],
      loadDashboardData: async () => {
        try {
          const response = await fetch("/api/dashboard", {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
          });
          const data = await response.json();

          set({
            portfolioValue: data.portfolioValue,
            costBasis: data.costBasis,
            cash: data.cash,
            totalReturn: data.totalReturn,
            walletScore: data.walletScore,
            holdings: data.holdings,
          });
        } catch (error) {
          console.error("Failed to load dashboard data:", error);
        }
      },
    }),
    { name: "dashboard-store" }
  )
);
