import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import LoanHeader from "./Header";
import LoanSidebar from "./Sidebar";

interface LoanLayoutProps {
  children: React.ReactNode;
}

function LoanLayout({ children }: LoanLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const toggleMobileSidebar = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  return (
    <div className="min-h-[100dvh] h-full w-full bg-white">
      <LoanHeader
        onToggleSidebar={toggleSidebar}
        onToggleMobileSidebar={toggleMobileSidebar}
      />

      <AnimatePresence>
        {isMobileSidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <LoanSidebar isMobile={true} onClose={toggleMobileSidebar} />
          </div>
        )}
      </AnimatePresence>

      <div className="flex min-h-[calc(100dvh-59px)] h-full">
        {/* Desktop Sidebar - Always rendered but width animated */}
        <div className="hidden lg:block">
          <LoanSidebar isOpen={isSidebarOpen} />
        </div>

        <div className="flex-1 overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

export default LoanLayout;
