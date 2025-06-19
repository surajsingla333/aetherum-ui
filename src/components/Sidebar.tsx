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
import { LinkedAccounts, useAuthStore } from "../store/auth";
import { getImagePath } from "../utils/util";
import routes from "../utils/routes";

type SidebarProps = {
  isSelected: LinkedAccounts | null;
  setIsSelected: React.Dispatch<React.SetStateAction<LinkedAccounts>>;
};

const Sidebar = ({ isSelected, setIsSelected }: SidebarProps) => {
  const user = useAuthStore((state) => state.user);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMenuClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowDropdown(!showDropdown);
  };

  const handleRemoveAccount = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowDropdown(false);
    console.log("Remove account clicked");
  };

  return (
    <div className="w-64 flex-shrink-0">
      <div className="bg-white rounded-lg border p-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-semibold">Your Wallets</h2>
          <button className="text-blue-500 hover:text-blue-600 text-sm flex items-center gap-1">
            <RefreshCw className="w-4 h-4" />
            Sync
          </button>
        </div>

        {/* Account List */}
        {(user?.linkedAccounts as LinkedAccounts[]).map(
          (crypto: LinkedAccounts) => {
            return (
              <div className="mb-4">
                <div className="relative">
                  <button
                    className={`w-full p-3 flex items-center justify-between rounded-lg hover:bg-blue-200 border bg-blue-50  ${
                      isSelected &&
                      isSelected.id === crypto.id &&
                      `bg-green-50 border-green-500 hover:bg-green-100`
                    }`}
                    onClick={() => setIsSelected(crypto)}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={getImagePath(crypto.logo)}
                        alt="Coinbase"
                        className="w-8 h-8"
                      />
                      <div className="text-left">
                        <div className="font-medium">{crypto.name}</div>
                        <div className={` ${  crypto.isConnected ? 'text-sm font-bold text-green-500' :'text-sm text-gray-500'} `}>
                          {crypto.isConnected ? "Connected" : "Not Connected"}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={handleMenuClick}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <Menu className="w-5 h-5" />
                    </button>
                  </button>

                  {/* Dropdown Menu */}
                  {showDropdown && (
                    <div
                      ref={dropdownRef}
                      className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-1 z-10"
                    >
                      <button
                        onClick={handleRemoveAccount}
                        className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        Remove Account
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          }
        )}

        <button
          className="w-full p-3 flex items-center justify-between rounded-lg border border-dashed text-gray-500 hover:text-gray-700 hover:bg-gray-50"
          onClick={() => {
            navigate(routes.chooseCrypto, {
              state: { shouldNotRedirect: true },
            });
          }}
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center">
              <span className="text-xl font-light">+</span>
            </div>
            <span>Add Account</span>
          </div>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
