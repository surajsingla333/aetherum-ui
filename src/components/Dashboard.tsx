import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  Bell,
  Search,
  Upload,
  Link as LinkIcon,
  PackageOpen,
  PenSquare,
  RefreshCw,
  Trash2,
  MoreVertical,
} from "lucide-react";

import { useAccount, useConnect, useDisconnect } from "wagmi";

import Coinbase from "../assets/images/crypto-logos/coinbase.png";
import NamedLogoBlack from "../assets/images/named-logo-black.png";
import {
  fetchPortfolio,
  fetchLoans,
  logoutUser,
  fetchWalletHistory,
} from "../services/api";
import { LinkedAccounts, useAuthStore } from "../store/auth";
import { getImagePath } from "../utils/util";
import { CryptoAccountCategory } from "../utils/enum";
import { ConnectButton } from "@rainbow-me/rainbowkit";

import {
  injected,
  metaMask,
  coinbaseWallet,
  walletConnect,
  safe,
} from "wagmi/connectors";

import {
  useConnectModal,
  useAccountModal,
  useChainModal,
} from "@rainbow-me/rainbowkit";
import { getWalletHistory } from "../utils/moralis";

// Mock transaction data
const mockTransactions = Array.from({ length: 85 }, (_, i) => ({
  id: i + 1,
  date: new Date(2022, 11 + Math.floor(i / 7), 1 + (i % 28)),
  type: "Staking Income",
  account: "Coinbase",
  value: "+5.4868956 BTC",
}));

const walletMap: any = {
  metamask: metaMask,
  injected: injected,
  coinbase: coinbaseWallet,
  walletconnect: walletConnect,
  safe: safe,
};

type DashboardType = {
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  selectedAccount: LinkedAccounts;
};

const Dashboard = ({ setIsLoading, selectedAccount }: DashboardType) => {
  const setAuthUser = useAuthStore((state) => state.setAuthUser);
  const user = useAuthStore((state) => state.user);
  const [transactions, setTransactions] = useState<typeof mockTransactions>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [timeRange, setTimeRange] = useState("All Years");
  const [sortOrder, setSortOrder] = useState("Descending");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const { openConnectModal } = useConnectModal();
  const { openAccountModal } = useAccountModal();
  const { openChainModal } = useChainModal();

  const { address, isConnected: isWalletConnected } = useAccount();
  const { connect, connectors, connectAsync } = useConnect();
  const { disconnect } = useDisconnect();

  useEffect(() => {
    async function getWalletData() {
      console.log("sadfdsaf");
      const r: any = await fetchWalletHistory(`${address}`);
      console.log({ r });
      setTransactions(r);
    }

    console.log({
      address,
      user,
      isWalletConnected,
      r: selectedAccount.category === CryptoAccountCategory.Wallet,
    });

    if (
      address &&
      isWalletConnected &&
      selectedAccount.category === CryptoAccountCategory.Wallet
    ) {
      getWalletData();
      console.log("user la", { r: user?.linkedAccounts, selectedAccount });
      const la: any = user?.linkedAccounts.filter(
        (account: any) => account?.id !== selectedAccount.id
      );

      console.log({ la });
      setAuthUser({
        ...user,
        linkedAccounts: [
          ...la,
          { ...selectedAccount, isConnected: true, address },
        ],
      });
    } else if (
      address &&
      !isWalletConnected &&
      selectedAccount.category === CryptoAccountCategory.Wallet
    )
      handleConnect();
  }, [address, selectedAccount.id]);

  const handleConnect = async () => {
    if (!isConnected || !address) {
      try {
        console.log({ r: walletMap[selectedAccount.id] });
        const connector: any = walletMap[selectedAccount.id]
          ? walletMap[selectedAccount.id]?.()
          : walletMap["walletconnect"]?.();
        if (!connector) throw new Error("Connector not found");
        const data = await connectAsync({ connector });
        console.log("Connected to:", data);
      } catch (err) {
        console.error("Wallet connection error:", err);
      }
    }
  };

  const handleConnectAPI = async () => {
    console.log({
      address,
      isWalletConnected,
      selectedAccount,
      cat: selectedAccount.category,
    });
    if (selectedAccount.category === CryptoAccountCategory.Wallet) {
      console.log("sadfdasdf", connectors);
      return openConnectModal;
      //   connect(
      //     { connector: connectors[1] },
      //     {
      //       onError(error, variables, context) {
      //         console.log({ error, variables, context });
      //       },
      //       onSettled(data, error, variables, context) {
      //         console.log({ data, error, variables, context });
      //       },
      //       onSuccess(data, variables, context) {
      //         console.log({ data, variables, context });
      //       },
      //     }
      //   );
    } else if (selectedAccount.category === CryptoAccountCategory.Exchange) {
      setIsLoading(true);
      // Simulate API connection delay
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setTransactions(mockTransactions);
      setIsConnected(true);
      setIsLoading(false);
    }
  };

  const totalPages = Math.ceil(transactions.length / itemsPerPage);
  const paginatedTransactions = transactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const notConnectedTransactions = () => (
    <div className="grid grid-cols-3 gap-6">
      <div className="border border-dashed rounded-lg p-6 text-center hover:bg-gray-50 cursor-pointer">
        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
          <Upload className="w-6 h-6 text-gray-600" />
        </div>
        <h3 className="font-medium mb-2">Browse File</h3>
        <p className="text-gray-500 text-sm">
          Upload a transaction history file from your exchange.
        </p>
      </div>

      <div className="border border-dashed rounded-lg p-6 text-center hover:bg-gray-50 cursor-pointer">
        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
          <LinkIcon className="w-6 h-6 text-gray-600" />
        </div>
        <h3 className="font-medium mb-2">Auto Import</h3>
        <p className="text-gray-500 text-sm">
          Connect your account via read-only API.
        </p>
        <span className="inline-block mt-2 text-xs text-green-600 bg-green-50 px-2 py-1 rounded">
          Recommended
        </span>
      </div>

      <div className="border border-dashed rounded-lg p-6 text-center hover:bg-gray-50 cursor-pointer">
        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
          <PenSquare className="w-6 h-6 text-gray-600" />
        </div>
        <h3 className="font-medium mb-2">Manual Input</h3>
        <p className="text-gray-500 text-sm">Add a transaction manually.</p>
      </div>
    </div>
  );

  const emptyTransactions = () => (
    <div className="grid grid-cols-3 gap-6">
      <div className=" rounded-lg p-6 text-center hover:bg-gray-50 cursor-pointer"></div>

      <div className="border border-dashed rounded-lg p-6 text-center hover:bg-gray-50 cursor-pointer">
        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
          <PackageOpen className="w-6 h-6 text-gray-600" />
        </div>
        <h3 className="font-medium mb-2">No transactions</h3>
        <p className="text-gray-500 text-sm">
          There's no history for this wallet.
        </p>
      </div>

      <div className="rounded-lg p-6 text-center hover:bg-gray-50 cursor-pointer"></div>
    </div>
  );

  const transactionsTable = () => (
    /* Transaction Table */
    <div>
      <div className="border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">
                Date
              </th>
              <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">
                Income Source
              </th>
              <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">
                Account
              </th>
              <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">
                Value
              </th>
              <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {paginatedTransactions.map((transaction) => (
              <tr key={transaction.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm">
                  {transaction.date.toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </td>
                <td className="px-6 py-4 text-sm">{transaction.type}</td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center gap-2">
                    <img src={Coinbase} alt="Coinbase" className="w-5 h-5" />
                    {transaction.account}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center gap-1">
                    <span className="w-4 h-4 bg-orange-100 rounded-full flex items-center justify-center">
                      <span className="text-orange-500 text-xs">₿</span>
                    </span>
                    {transaction.value}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4 text-sm">
        <button
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          className="text-gray-600 hover:text-gray-900 disabled:opacity-50"
        >
          ← Prev
        </button>
        <div className="flex items-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                currentPage === page
                  ? "bg-blue-100 text-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {page}
            </button>
          ))}
        </div>
        <button
          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages}
          className="text-gray-600 hover:text-gray-900 disabled:opacity-50"
        >
          Next →
        </button>
      </div>
    </div>
  );

  const walletTransactions = () => {
    // !transactions.length
    return (
      <div>
        {!isWalletConnected || !address
          ? /* Import Options */
            notConnectedTransactions()
          : !transactions.length
          ? emptyTransactions()
          : transactionsTable()}
      </div>
    );
  };

  const exchangeTransactions = () => {
    return (
      <div>
        {!isConnected
          ? /* Import Options */
            notConnectedTransactions()
          : !transactions.length
          ? emptyTransactions()
          : transactionsTable()}
      </div>
    );
  };

  return (
    <div className="container mx-auto">
      <div className="flex gap-8">
        {/* Main Content Area */}
        <div className="flex-1">
          <div className="bg-white rounded-lg border p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <img
                  src={getImagePath(selectedAccount.logo)}
                  alt="Coinbase"
                  className="w-12 h-12"
                />
                <div>
                  <h1 className="text-2xl font-semibold">
                    {selectedAccount.name}
                  </h1>
                  <p className="text-gray-500">
                    Import all available transactions and holdings.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="px-4 py-2 border rounded-lg hover:bg-gray-50 flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  Import File
                </button>
                <button
                  onClick={
                    selectedAccount.category === CryptoAccountCategory.Wallet
                      ? //   ? openConnectModal
                        handleConnect
                      : handleConnectAPI
                  }
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2"
                >
                  <LinkIcon className="w-5 h-5" />
                  {selectedAccount.category === CryptoAccountCategory.Wallet
                    ? isWalletConnected
                      ? "Manage Wallet"
                      : "Connect Wallet"
                    : isConnected
                    ? "Manage API"
                    : "Connect API"}
                  {/* <ConnectButton /> */}
                </button>
              </div>
            </div>

            {/* Filters */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <span className="text-gray-600">
                  {transactions.length} Transactions
                </span>
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="border rounded-lg px-3 py-2 bg-white"
                >
                  <option>All Years</option>
                  <option>2024</option>
                  <option>2023</option>
                </select>
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="border rounded-lg px-3 py-2 bg-white"
                >
                  <option>Sort by : Descending</option>
                  <option>Sort by : Ascending</option>
                </select>
              </div>
              <button className="text-blue-500 hover:text-blue-600 flex items-center gap-1">
                <PenSquare className="w-5 h-5" />
                Add Transaction
              </button>
            </div>
            <>
              {selectedAccount.category === CryptoAccountCategory.Exchange
                ? exchangeTransactions()
                : walletTransactions()}
            </>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
