import MyPortfolio from "../../components/DashboardComponents/MyPortfolio";
import PortfolioTracker from "../../components/DashboardComponents/PortfolioTracker";
import WalletScore from "../../components/DashboardComponents/WalletScore";
import LoanCalculation from "../../components/DashboardComponents/LoanCalculation";
import LoanDetails from "../../components/DashboardComponents/LoanDetails";

function Home() {
  return (
    <div className="h-full w-full bg-gray-50 p-4 md:p-6 flex flex-col gap-6">
      <PortfolioTracker />
      <div className="flex flex-col md:flex-row gap-4 md:gap-6">
        <MyPortfolio />
        <WalletScore css="max-w-[350px]" />
      </div>
      <div className="flex flex-col md:flex-row gap-4 md:gap-6">
        <LoanCalculation />
        <LoanDetails />
      </div>
    </div>
  );
}

export default Home;
