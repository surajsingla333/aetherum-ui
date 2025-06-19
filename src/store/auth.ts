// src/store/auth.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { usePortfolioStore } from "./portfolio";
import { useLoanStore } from "./loan";
import { CryptoAccountCategory } from "../utils/enum";

interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  isPlaidVerified: boolean;
  linkedAccounts: Array<string> | Array<LinkedAccounts>;
  createdAt: string;
  updatedAt: string;
}

export interface LinkedAccounts {
  id: string;
  name: string;
  logo: string;
  category: CryptoAccountCategory;
  isConnected: boolean;
  address: string;
}

interface UserOnboarding {
  userId: string;
  isOnboardingComplete: boolean;
}

interface AuthState {
  token: string | null;
  user: User | null;
  userOnboarding: UserOnboarding | null;
  plaidLinkToken: string | null;
  setAuth: (token: string, user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      userOnboarding: null,
      plaidLinkToken: null,
      setPlaidLinkToken: (plaidLinkToken: string) => set({ plaidLinkToken }),
      setAuth: (token, user) => set({ token, user }),
      setUserOnboarding: (userOnboarding: UserOnboarding) =>
        set({ userOnboarding }),
      setAuthUser: (user: User) => set({ user }),
      setAuthToken: (token: string) => set({ token }),
      logout: () => {
        set({ token: null, user: null });
        usePortfolioStore.getState().resetPortfolio();
        useLoanStore.getState().resetLoan();
      },
    }),
    {
      name: "aetherum-auth-store",
    }
  )
);
