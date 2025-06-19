import { Routes, Route, useNavigate } from "react-router-dom";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import Plaid from "./pages/Onboarding/1_Plaid";
import Logo from "./assets/images/logo.png";
import Wallet from "./assets/images/wallet.png";
import Loan from "./assets/images/loan.png";
import Insurance from "./assets/images/insurance.png";
import BankVerificationSuccess from "./pages/Onboarding/2_BankVerificationSuccess";
import ChooseCrypto from "./pages/Onboarding/3_ChooseCrypto";
import CryptoIntegrationSuccess from "./pages/Onboarding/4_CryptoIntegrationSuccess";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./routes/ProtectedRoute";
import UnprotectedRoute from "./routes/UnprotectedRoute";
import routes from "./utils/routes";
import Portfolio from "./pages/Portfolio";

// Loan pages
import LoanLayout from "./components/LoanComponents/Layout";
import LoanHome from "./pages/Loan/Home";
import LoanTransactions from "./pages/Loan/Transactions";
import LoanCollateral from "./pages/Loan/Collateral";
import LoanApproveLoan from "./pages/Loan/ApproveLoan";
import LoanActiveLoan from "./pages/Loan/ActiveLoan";
import LoanThankyou from "./pages/Loan/Thankyou";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark-900 bg-grids bg-cover text-white relative overflow-hidden">
      {/* Content wrapper */}
      <div className="relative">
        {/* Hero Section */}
        <div className="container mx-auto px-8 py-12 md:py-24">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="flex-1 space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold">
                Welcome To American Bank
              </h1>
              <p className="text-gray-300 text-lg">
                Please create an Aetherum account or login if you are existing
                customer.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => navigate(routes.signup)}
                  className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg transition-colors"
                >
                  Create an Aetherum Account
                </button>
                <button
                  onClick={() => navigate(routes.login)}
                  className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg transition-colors"
                >
                  Login
                </button>
              </div>
            </div>
            <div className="flex-1 flex justify-center">
              <img src={Logo} alt="Aetherum Logo" width={400} />
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="container mx-auto px-8 py-24">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold">
              Introducing Aetherum.ai Core Product Offering
            </h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Unlock the Power of Blockchain with AI-Driven Solutions for
              Compliance, Risk, and Tokenization
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
            {/* Wallet Service */}
            <div className="bg-gray-800/50 p-8 rounded-2xl backdrop-blur-sm hover:transform hover:-translate-y-1 transition-all">
              <div className="bg-orange-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <img src={Wallet} alt="Wallet" />
              </div>
              <h3 className="text-xl font-bold mb-2">Aetherum A²</h3>
              <h4 className="text-gray-400 mb-4">Wallet as a Service</h4>
              <p className="text-gray-300">
                Digital asset management is essential. Our Wallet-as-a-Service
                solution helps you meet the growing customer demand while
                ensuring control, security and regulatory compliance
              </p>
            </div>

            {/* Loan Service */}
            <div className="bg-gray-800/50 p-8 rounded-2xl backdrop-blur-sm hover:transform hover:-translate-y-1 transition-all">
              <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <img src={Loan} alt="Loan" />
              </div>
              <h3 className="text-xl font-bold mb-2">
                Crypto Based Loan Service
              </h3>
              <p className="text-gray-300">
                Our platform provides crypto collateralized loans with real-time
                LTV and rate adjustments, assuring lender safety and borrower
                flexibility by utilizing current market statistics.
              </p>
            </div>

            {/* Insurance Service */}
            <div className="bg-gray-800/50 p-8 rounded-2xl backdrop-blur-sm hover:transform hover:-translate-y-1 transition-all">
              <div className="bg-purple-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <img src={Insurance} alt="Insurance" />
              </div>
              <h3 className="text-xl font-bold mb-2">Insurance Service</h3>
              <p className="text-gray-300">
                Our platform helps financial institutions offer crypto services
                safely by reducing risk, ensuring regulatory compliance, and
                enabling comprehensive insurance against hacks and volatility
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route
        path={routes.home}
        element={
          <UnprotectedRoute>
            <Home />
          </UnprotectedRoute>
        }
      />
      <Route
        path={routes.signup}
        element={
          <UnprotectedRoute>
            <SignUp />
          </UnprotectedRoute>
        }
      />
      <Route
        path={routes.login}
        element={
          <UnprotectedRoute>
            <Login />
          </UnprotectedRoute>
        }
      />
      <Route
        path={routes.forgotPassword}
        element={
          <UnprotectedRoute>
            <ForgotPassword />
          </UnprotectedRoute>
        }
      />

      {/* Loan Routes - Unprotected */}
      <Route
        path={routes.loan}
        element={
          <UnprotectedRoute>
            <LoanLayout>
              <LoanHome />
            </LoanLayout>
          </UnprotectedRoute>
        }
      />
      <Route
        path={routes.loanTransactions}
        element={
          <UnprotectedRoute>
            <LoanLayout>
              <LoanTransactions />
            </LoanLayout>
          </UnprotectedRoute>
        }
      />
      <Route
        path={routes.loanCollateral}
        element={
          <UnprotectedRoute>
            <LoanLayout>
              <LoanCollateral />
            </LoanLayout>
          </UnprotectedRoute>
        }
      />
      <Route
        path={routes.loanApproveLoan}
        element={
          <UnprotectedRoute>
            <LoanLayout>
              <LoanApproveLoan />
            </LoanLayout>
          </UnprotectedRoute>
        }
      />
      <Route
        path={routes.loanActiveLoan}
        element={
          <UnprotectedRoute>
            <LoanLayout>
              <LoanActiveLoan />
            </LoanLayout>
          </UnprotectedRoute>
        }
      />
      <Route
        path={routes.loanThankyou}
        element={
          <UnprotectedRoute>
            <LoanThankyou />
          </UnprotectedRoute>
        }
      />

      <Route
        path={routes.plaid}
        element={
          <ProtectedRoute>
            {/* <ForgotPassword /> */}

            {/* <div>APPLE</div> */}
            <Plaid />
          </ProtectedRoute>
        }
      />
      <Route
        path={routes.bankVerificationSuccess}
        element={
          <ProtectedRoute>
            <BankVerificationSuccess />
          </ProtectedRoute>
        }
      />
      <Route
        path={routes.chooseCrypto}
        element={
          <ProtectedRoute>
            <ChooseCrypto />
          </ProtectedRoute>
        }
      />
      <Route
        path={routes.cryptoIntegrationSuccess}
        element={
          <ProtectedRoute>
            <CryptoIntegrationSuccess />
          </ProtectedRoute>
        }
      />
      <Route
        path={routes.dashboard}
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path={routes.portfolio}
        element={
          <ProtectedRoute>
            <Portfolio />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
