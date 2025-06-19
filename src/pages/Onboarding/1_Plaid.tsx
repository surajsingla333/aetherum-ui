/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useState } from "react";
import {
  usePlaidLink,
  PlaidLinkOptions,
  PlaidLinkOnSuccess,
} from "react-plaid-link";
import { useNavigate, useLocation } from "react-router-dom";
import { updateUserPlaidStatus } from "../../services/api";
import { useAuthStore } from "../../store/auth";
import * as plaid from "../../services/plaid";
import routes from "../../utils/routes";

function Plaid() {
  const [isUpdateAndNavigate, setIsUpdateAndNavigate] = useState(false);
  const [user, setUser] = useState(useAuthStore((state) => state.user));
  const setAuthUser = useAuthStore((state) => state.setAuthUser);
  const plaidLinkToken = useAuthStore((state) => state.plaidLinkToken);
  const setPlaidLinkToken = useAuthStore((state) => state.setPlaidLinkToken);

  console.log({ user });

  const navigate = useNavigate();
  const location = useLocation();

  const updateAndNavigate = async () => {
    const updatedUser = await updateUserPlaidStatus(user?._id || "", true);
    console.log("Updated user:", updatedUser);
    setUser(updatedUser);
    setAuthUser(updatedUser.user);
    navigate(routes.bankVerificationSuccess);
  };

  useEffect(() => {
    async function getLinkedToken() {
      const linkToken = await plaid.fetchTokenAndProceed(user?._id);
      setPlaidLinkToken(linkToken);
    }
    if (!plaidLinkToken) {
      getLinkedToken();
    }
  }, [plaidLinkToken]);

  const config: PlaidLinkOptions = {
    onSuccess: async (public_token, metadata) => {
      console.log("Calling from here?");
      await updateAndNavigate();
    },
    onExit: (err, metadata) => {
      navigate("/");
    },
    onEvent: (eventName, metadata) => {},
    token: plaidLinkToken,
  };

  const { open, exit, ready } = usePlaidLink(config);

  useEffect(() => {
    async function manageVerificationStatus() {
      console.log("SADFSAFDSA ", navigate.length, location);
      // console.log("User Plaid status:", user?.isPlaidVerified);

      if (user?.isPlaidVerified) navigate(routes.bankVerificationSuccess);
      // // TODO: Handle the case when the user is not plaid verified
      else if (!isUpdateAndNavigate) {
        console.log("Calling from else? ", user?.isPlaidVerified, user);
        setIsUpdateAndNavigate(true);
        await updateAndNavigate();
      }

      // if (ready) {
      //   open();
      // }
    }

    manageVerificationStatus();
  }, [user?.isPlaidVerified, isUpdateAndNavigate]);

  return <div></div>;
}

export default Plaid;
