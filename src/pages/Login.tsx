import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/images/logo.png";
import { loginUser } from "../services/api";
import * as plaid from "../services/plaid";
import { useAuthStore } from "../store/auth";
import routes from "../utils/routes";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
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
      const response = await loginUser({
        email: formData.email,
        password: formData.password,
      });
      try {
        console.log("Fetching link token...");
        const linkToken = await plaid.fetchTokenAndProceed(response.user._id);

        console.log(linkToken);
        if (linkToken) {
          setAuth(response.access_token, response.user);
          console.log("Before going to plaid again from login");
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
      console.log("Before going to dashboard again from login");
      navigate(routes.dashboard);
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Login failed. Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 bg-grids text-white relative overflow-hidden">
      <div className="relative container mx-auto px-4 py-12 md:py-24">
        <div className="max-w-md mx-auto text-center">
          <img
            src={Logo}
            alt="Aetherum Logo"
            width={50}
            className="mx-auto mb-4"
          />
          <h1 className="text-3xl font-bold mb-12">Login to Aetherum</h1>

          <form
            onSubmit={handleSubmit}
            className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl"
          >
            <div className="mb-6">
              <label
                htmlFor="email"
                className="block text-sm font-medium mb-2 text-left"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="password" className="block text-sm font-medium">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-sm text-blue-400 hover:text-blue-300"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Password"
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
            </div>

            <div className="flex items-center mb-6">
              <input
                type="checkbox"
                id="remember"
                className="w-4 h-4 rounded border-gray-600 bg-gray-700/50 text-blue-500 focus:ring-blue-500"
                checked={formData.rememberMe}
                onChange={(e) =>
                  setFormData({ ...formData, rememberMe: e.target.checked })
                }
              />
              <label htmlFor="remember" className="ml-2 text-sm text-gray-300">
                Remember Me
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2.5 rounded-lg transition-colors"
            >
              Log In
            </button>

            <p className="text-sm text-center mt-6">
              Do not have an account?{" "}
              <Link to="/signup" className="text-blue-400 hover:text-blue-300">
                Sign Up
              </Link>
            </p>
          </form>

          <div className="mt-12 flex justify-center gap-4 text-sm text-gray-400">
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
              Helps
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
