import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Users, ThumbsUp } from "lucide-react";
import NamedLogoBlack from "../../assets/images/named-logo-black.png";
import AllSet from "../../assets/images/all-set.png";
import { useAuthStore } from "../../store/auth";
import routes from "../../utils/routes";

function CryptoIntegrationSuccess() {
  const user = useAuthStore((state) => state.user);
  const setUserOnboarding = useAuthStore((state) => state.setUserOnboarding);
  const userOnboarding = useAuthStore((state) => state.userOnboarding);
  const navigate = useNavigate();

  const navigateToDashboard = () => {
    setUserOnboarding({ userId: user?._id, isOnboardingComplete: true });
    navigate(routes.dashboard, { state: { goToDashboard: true } });
  };

  useEffect(() => {
    if (
      userOnboarding?.userId === user?._id &&
      userOnboarding?.isOnboardingComplete
    )
      navigateToDashboard();
  }, [userOnboarding?.isOnboardingComplete, userOnboarding?.userId, user?._id]);

  useEffect(() => {
    setTimeout(() => {
      if (user?.isPlaidVerified && user?.linkedAccounts.length) {
        setUserOnboarding({ userId: user._id, isOnboardingComplete: true });
        navigateToDashboard();
      } else if (user?.isPlaidVerified && !user?.linkedAccounts.length)
        navigate(routes.chooseCrypto);
      else if (!user?.isPlaidVerified) {
        console.log("Before going to plaid again from 4");

        navigate(routes.plaid);
      }
    }, 10000);
  }, [user?.isPlaidVerified, user]);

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
          You’re all set!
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
                <div className="flex-1 h-[2px] bg-gray-200 mx-4" />
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-2">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                  <span className="text-sm text-gray-400">Integrations</span>
                </div>
                <div className="flex-1 h-[2px] bg-gray-200 mx-4" />
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-2">
                    <ThumbsUp className="w-6 h-6 text-green-600" />
                  </div>
                  <span className="text-sm text-gray-400">Done</span>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="max-w-md mx-auto text-center mt-12">
              <img src={AllSet} alt="Plaid" className="mx-auto" />
            </div>
            {/* Action Button */}
            <div className="bg-[#F8FAFC] -mx-8 mt-12 px-8 py-6 flex justify-end rounded-b-2xl">
              <button
                onClick={navigateToDashboard}
                className="bg-[#556FF6] hover:bg-blue-600 text-white text-sm font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center"
              >
                Welcome
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CryptoIntegrationSuccess;
