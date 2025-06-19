// src/store/portfolio.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Portfolio {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  isPlaidVerified: boolean;
  linkedAccounts: Array<string>;
  createdAt: string;
  updatedAt: string;
}

interface PortfolioState {
  portfolio: [Portfolio] | null;
  setPortfolio: (portfolio: [Portfolio]) => void;
}

export const usePortfolioStore = create<PortfolioState>()(
  persist(
    (set) => ({
      portfolio: null,
      setPortfolio: (portfolio) => set({ portfolio }),
      resetPortfolio: () => set({ portfolio: null }), // 🔁 clears state
    }),
    {
      name: "aetherum-user-portfolio-store",
    }
  )
);
