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

import {
  fetchPortfolio,
  fetchLoans,
  logoutUser,
  fetchUserCryptoAccounts,
} from "../services/api";
import routes from "../utils/routes";
import { LinkedAccounts, useAuthStore } from "../store/auth";
import { CryptoAccountCategory } from "../utils/enum";

const Header = () => {
  const user = useAuthStore((state) => state.user);
  const setAuthUser = useAuthStore((state) => state.setAuthUser);
  const [searchTerm, setSearchTerm] = useState("");
  const [, setPortfolio] = useState([]);
  const [, setLoans] = useState([]);
  const [, setLoading] = useState(true);
  const [, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [portfolioData, loanData] = await Promise.all([
          fetchPortfolio(),
          fetchLoans(),
        ]);

        if (
          user &&
          (!user.linkedAccounts.length ||
            !(user?.linkedAccounts as LinkedAccounts[]).every(
              (item: LinkedAccounts) =>
                Object.values(CryptoAccountCategory).includes(item.category)
            ))
        ) {
          const data = await fetchUserCryptoAccounts(
            user?.linkedAccounts as string[]
          );
          setAuthUser({ ...user, linkedAccounts: data });
        }
        setPortfolio(portfolioData);
        setLoans(loanData);
      } catch (err: any) {
        setError(err.response?.data?.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleLogout = () => {
    logoutUser();
    navigate(routes.login);
  };

  return (
    <div className="bg-white border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Left section */}
          <div className="flex items-center gap-4">
            <img
              src={NamedLogoBlack}
              alt="Aetherum Named Logo"
              width={180}
              className="mx-auto"
            />
          </div>

          {/* Search bar */}
          <div className="flex-1 max-w-xl mx-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Search.."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Right section */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg relative">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full"></span>
            </button>
            <button
              className="p-2 hover:bg-gray-100 rounded-lg relative"
              onClick={() =>
                navigate(routes.portfolio)
              }
            >
              <Bell className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full"></span>
            </button>
            <button
              className="p-2 hover:bg-gray-100 rounded-lg"
              onClick={handleLogout}
            >
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=faces"
                alt="Profile"
                className="w-8 h-8 rounded-full"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
