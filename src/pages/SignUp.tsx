import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Shield, Eye, EyeOff, Wallet, Users } from "lucide-react";
import NamedLogo from "../assets/images/named-logo.png";
import { registerUser } from "../services/api";
import { useAuthStore } from "../store/auth";
import * as plaid from "../services/plaid";
import routes from "../utils/routes";

function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    rememberMe: false,
  });
  const [, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const setPlaidLinkToken = useAuthStore((state) => state.setPlaidLinkToken);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const response = await registerUser({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
      });

      try {
        console.log("Fetching link token...", { response });
        const linkToken = await plaid.fetchTokenAndProceed(response.user._id);

        console.log(linkToken);
        if (linkToken) {
          setAuth(response.access_token, response.user);

          console.log("Before going to plaid again from signup");
          setPlaidLinkToken(linkToken);
          navigate(routes.plaid, {
            state: { linkToken },
          });
          return;
        }
      } catch (err: any) {
        setError(
          err.response?.data?.message ||
            "Failed to fetch data from Plaid. Please try again."
        );
        return;
      }

      setAuth(response.access_token, response.user);
      console.log("Before going to dashboard again from signup");
      navigate(routes.dashboard);
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Signup failed. Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 bg-grids text-white relative overflow-hidden">
      <div className="relative container mx-auto px-4 py-12 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-16">
            {/* Left Column */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-8">
                <img src={NamedLogo} alt="Aetherum Named Logo" width={200} />
              </div>

              <h1 className="text-4xl font-bold mb-4">
                Create an Aetherum Account
              </h1>
              <p className="text-gray-400 mb-12">
                Unlock the Power of Blockchain with AI-Driven Solutions for
                Compliance, Risk, and Tokenization
              </p>

              {/* Features */}
              <div className="space-y-12">
                <div className="flex gap-4">
                  <Wallet className="w-6 h-6 text-blue-500 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-2">A2 Wallet Score</h3>
                    <p className="text-gray-400">
                      Meet Your Digital Asset Score: The New Standard in Crypto
                      Trust.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Shield className="w-6 h-6 text-blue-500 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-2">
                      Compliance & Security
                    </h3>
                    <p className="text-gray-400">
                      Aetherum AI implements robust KYC/AML protocols and fraud
                      detection mechanisms to ensure regulatory compliance.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Users className="w-6 h-6 text-blue-500 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-2">Real-Time Risk Agent</h3>
                    <p className="text-gray-400">
                      Our platform analyzes real-time market data and
                      transaction history to provide accurate risk assessments.
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer Links */}
              <div className="mt-12 flex gap-4 text-sm text-gray-400">
                <Link to="/terms" className="hover:text-white">
                  Terms
                </Link>
                <span>·</span>
                <Link to="/privacy" className="hover:text-white">
                  Privacy
                </Link>
                <span>·</span>
                <Link to="/docs" className="hover:text-white">
                  Docs
                </Link>
                <span>·</span>
                <Link to="/help" className="hover:text-white">
                  Help
                </Link>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="flex-1">
              <form
                onSubmit={handleSubmit}
                className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl"
              >
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block text-sm font-medium mb-2"
                    >
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData({ ...formData, firstName: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-sm font-medium mb-2"
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={(e) =>
                        setFormData({ ...formData, lastName: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter Email ID"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                  <p className="text-sm text-gray-400 mt-1">
                    Please use bank linked email address
                  </p>
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium mb-2"
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter Phone"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium mb-2"
                  >
                    Create Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({ ...formData, password: e.target.value })
                      }
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  <p className="text-sm text-gray-400 mt-1">
                    Minimum length is 8 characters.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2.5 rounded-lg transition-colors"
                >
                  Sign Up
                </button>

                <p className="text-sm text-gray-400 mt-6 text-center">
                  By creating an account, you agree to the{" "}
                  <Link
                    to="/terms"
                    className="text-blue-400 hover:text-blue-300"
                  >
                    Terms of Service
                  </Link>
                  . We'll occasionally send you account-related emails.
                </p>

                <p className="text-sm text-center mt-6">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="text-blue-400 hover:text-blue-300"
                  >
                    Login
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
