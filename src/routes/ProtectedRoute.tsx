// src/components/ProtectedRoute.tsx
import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../store/auth";
import routes from "../utils/routes";
import Header from "../components/Header";

interface ProtectedRouteProps {
  children: React.ReactElement;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  // const token = useAuthStore((state) => state.token);
  // const user = useAuthStore((state) => state.user);
  // const userOnboarding = useAuthStore((state) => state.userOnboarding);
  // const location = useLocation();
  // let redirectTo: string | null = null;

  // console.log("IN PROTECTED ROUTES ", user, user?.isPlaidVerified, location, location.pathname);
  // if (!token || !user) {
  //   redirectTo = routes.login;
  // } else if (!user.isPlaidVerified) {
  //   redirectTo = routes.plaid;
  // } else if (
  //   user.isPlaidVerified &&
  //   user.linkedAccounts.length === 0 &&
  //   location.state?.goToCryptoSelection
  // ) {
  //   redirectTo = routes.chooseCrypto;
  // } else if (user.isPlaidVerified && user.linkedAccounts.length === 0) {
  //   redirectTo = routes.bankVerificationSuccess;
  // } else if (
  //   user.isPlaidVerified &&
  //   user.linkedAccounts.length > 0 &&
  //   location.state?.goToDashboard
  // ) {
  //   redirectTo = routes.dashboard;
  // } else if (
  //   user.isPlaidVerified &&
  //   user.linkedAccounts.length > 0 &&
  //   ((userOnboarding?.userId === user?._id &&
  //     !userOnboarding?.isOnboardingComplete) ||
  //     userOnboarding?.userId !== user?._id)
  // ) {
  //   redirectTo = routes.cryptoIntegrationSuccess;
  // }

  // if (redirectTo && location.pathname !== redirectTo) {
  //   return <Navigate to={redirectTo} replace />;
  // }

  return (
    <>
      <Header />
      {children}
    </>
  );
};

export default ProtectedRoute;
