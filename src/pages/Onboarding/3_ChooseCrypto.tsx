import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Lock, Users, Search, X, ThumbsUp } from "lucide-react";
import NamedLogoBlack from "../../assets/images/named-logo-black.png";
import { CryptoAccountCategory } from "../../utils/enum";
import { getCryptoAccounts, updateUserAccounts } from "../../services/api";
import { LinkedAccounts, useAuthStore } from "../../store/auth";
import routes from "../../utils/routes";
import { getImagePath } from "../../utils/util";

function ChooseCrypto() {
  const navigate = useNavigate();
  const [cryptoAccounts, setCryptoAccounts] = useState<any[]>([]);
  const [selectedAccounts, setSelectedAccounts] = useState<string[]>([]);
  const [filter, setFilter] = useState<string>(CryptoAccountCategory.All);
  const [searchTerm, setSearchTerm] = useState("");
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const setAuth = useAuthStore((state) => state.setAuth);
  const location = useLocation();

  useEffect(() => {
    if (!user?.isPlaidVerified) {
      console.log("Before going to plaid again from 3");

      navigate(routes.plaid);
    }

    if (user && user.linkedAccounts.length > 0) {
      setSelectedAccounts(
        (user?.linkedAccounts as LinkedAccounts[]).map(
          (acc: LinkedAccounts) => acc.id
        )
      );
      if (!location.state?.shouldNotRedirect)
        navigate(routes.cryptoIntegrationSuccess);
    }

    const fetchAccounts = async () => {
      try {
        const data = await getCryptoAccounts();
        setCryptoAccounts(data);
      } catch (err) {
        console.error("Failed to load crypto accounts", err);
      }
    };
    fetchAccounts();
  }, []);

  const handleAccountToggle = (accountId: string) => {
    setSelectedAccounts((prev) =>
      prev.includes(accountId)
        ? prev.filter((id) => id !== accountId)
        : [...prev, accountId]
    );
  };

  const filteredAccounts =
    filter === CryptoAccountCategory.All
      ? cryptoAccounts.filter((account) =>
          account.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : cryptoAccounts
          .filter((account) => account.category === filter)
          .filter((account) =>
            account.name.toLowerCase().includes(searchTerm.toLowerCase())
          );

  const handleSuccess = async () => {
    const updatedUser = await updateUserAccounts(
      user?._id || "",
      selectedAccounts
    );
    setAuth(token || "", updatedUser.user);
    navigate(routes.cryptoIntegrationSuccess);
  };
  const handleSubmit = async () => {
    try {
      console.log("Selected accounts:", selectedAccounts);
      if (!user?._id) throw new Error("User ID missing");
      if (!selectedAccounts.length) throw new Error("No accounts selected");
      await handleSuccess();
    } catch (err) {
      console.error("Failed to update user accounts", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="flex items-center my-8">
          <img
            src={NamedLogoBlack}
            alt="Aetherum Named Logo"
            width={200}
            className="mx-auto"
          />
        </div>
        <h1 className="text-xl font-semibold text-center mb-4">
          Choose from your crypto accounts
        </h1>
        <div className="bg-white rounded shadow-sm border">
          <div className="px-8">
            {/* Progress Steps */}
            <div className="bg-[#F8FAFC] -mx-8 px-8 py-8">
              <div className="flex justify-between items-center">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-2">
                    <Lock className="w-6 h-6 text-green-600" />
                  </div>
                  <span className="text-sm text-gray-600">
                    Plaid Verification
                  </span>
                </div>
                <div className="flex-1 h-[2px] bg-blue-200 mx-4" />
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-2">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <span className="text-sm text-blue-600">Integrations</span>
                </div>
                <div className="flex-1 h-[2px] bg-gray-200 mx-4" />
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-2">
                    <ThumbsUp className="w-6 h-6 text-gray-400" />
                  </div>
                  <span className="text-sm text-gray-400">Done</span>
                </div>
              </div>
            </div>

            {/* Search and Filters */}
            <div className="mt-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Search here.."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    <X className="w-5 h-5 text-gray-400" />
                  </button>
                )}
              </div>

              <div className="flex gap-2 mt-4">
                {
                  // Map through the categories and create buttons dynamically
                  Object.keys(CryptoAccountCategory).map((category: string) => (
                    <button
                      key={category}
                      onClick={() => setFilter(category)}
                      className={`px-4 py-2 rounded-lg text-sm ${
                        filter.toLowerCase() === category.toLowerCase()
                          ? "bg-blue-100 text-blue-600"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {category}
                    </button>
                  ))
                }
              </div>
            </div>

            {/* Crypto Accounts Grid */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {filteredAccounts.map((account) => (
                <button
                  key={account.id}
                  onClick={() => handleAccountToggle(account.id)}
                  className={`p-4 rounded-xl border transition-all ${
                    selectedAccounts.includes(account.id)
                      ? "border-blue-500 bg-blue-50"
                      : //: "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                        "border-gray-200"
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <img
                      src={getImagePath(account.logo)}
                      alt={account.name}
                      className="w-12 h-12 mb-2"
                    />
                    <span className="text-sm font-medium text-gray-900">
                      {account.name}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Action Button Section */}
            <div className="bg-[#F8FAFC] -mx-8 mt-12 px-8 py-6 flex justify-end rounded-b-2xl">
              <button
                onClick={handleSubmit}
                className="bg-[#556FF6] hover:bg-blue-600 text-white text-sm font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center"
              >
                Next
                <span className="ml-2">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChooseCrypto;
