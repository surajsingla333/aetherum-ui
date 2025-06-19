// src/api.ts
import axios from "axios";
import { useAuthStore } from "../store/auth";

const API = axios.create({
  baseURL: "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach token if available
API.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const loginUser = async (credentials: {
  email: string;
  password: string;
}) => {
  const response = await API.post("/auth/login", credentials);
  return response.data;
};

export const registerUser = async (details: {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  password: string;
}) => {
  const response = await API.post("/auth/register", details);
  return response.data;
};

export const updateUserAccounts = async (
  userId: string,
  accounts: Array<string>
) => {
  const response = await API.patch(`/users/${userId}/accounts`, { accounts });
  return response.data;
};

export const updateUserPlaidStatus = async (
  userId: string,
  isPlaidVerified: boolean
) => {
  const response = await API.patch(`/users/${userId}/plaid-status`, {
    isPlaidVerified,
  });
  return response.data;
};

export const logoutUser = () => {
  useAuthStore.getState().logout();
};

export const fetchPortfolio = async () => {
  const response = await API.get("/portfolio");
  return response.data;
};

export const fetchLoans = async () => {
  const response = await API.get("/loan");
  return response.data;
};

export const getCryptoAccounts = async () => {
  const response = await API.get("/crypto-accounts");
  return response.data.cryptoAccounts;
};

export const fetchUserCryptoAccounts = async (accountsId: string[]) => {
  const response = await API.post("/crypto-accounts", {
    userAccountIds: accountsId,
  });
  return response.data.cryptoAccounts;
};

export const fetchWalletHistory = async (address: string) => {
  const response = await API.get(`/blockchain/${address}`);
  return response.data;
};
