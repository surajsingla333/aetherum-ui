import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  Bell,
  Search,
  Upload,
  Link as LinkIcon,
  PenSquare,
  RefreshCw,
  Trash2,
  MoreVertical,
} from "lucide-react";
import Coinbase from "../assets/images/crypto-logos/coinbase.png";
import NamedLogoBlack from "../assets/images/named-logo-black.png";

import { fetchPortfolio, fetchLoans, logoutUser } from "../services/api";
import Sidebar from "../components/Sidebar";
import Dashboard from "../components/Dashboard";
import { LinkedAccounts } from "../store/auth";
import { useAuthStore } from "../store/auth";

function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  // const [, setPortfolio] = useState([]);
  // const [, setLoans] = useState([]);
  // const [, setLoading] = useState(true);
  // const [, setError] = useState<string | null>(null);
  // const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isSelected, setIsSelected] = useState<LinkedAccounts>(
    (user?.linkedAccounts as any)[0]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {isLoading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl flex items-center gap-4">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-lg">Connecting to Coinbase...</span>
          </div>
        </div>
      )}

      <div className="flex gap-4 px-4 py-8">
        <Sidebar isSelected={isSelected} setIsSelected={setIsSelected} />
        <Dashboard setIsLoading={setIsLoading} selectedAccount={isSelected} />
      </div>
    </div>
  );
}

export default DashboardPage;
