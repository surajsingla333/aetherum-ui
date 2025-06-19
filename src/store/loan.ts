// src/store/loan.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Loan {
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

interface LoanState {
  loan: [Loan] | null;
  setPortfolio: (loan: [Loan]) => void;
}

export const useLoanStore = create<LoanState>()(
  persist(
    (set) => ({
      loan: null,
      setPortfolio: (loan) => set({ loan }),
      resetLoan: () => set({ loan: null }), // 🔁 clears state
    }),
    {
      name: "aetherum-user-loan-store",
    }
  )
);
