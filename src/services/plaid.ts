// src/plaid.ts
import axios from "axios";

const API = axios.create({
  baseURL:
    "https://248dh7byc7.execute-api.us-east-2.amazonaws.com/default/plaid-link-token",
  headers: {
    "Content-Type": "application/json",
  },
});

export const fetchTokenAndProceed = async (userId: string = "12345") => {
  try {
    const res = await post({
      userId,
    });
    console.log(res);
    const linkToken = res.body.link_token;
    if (linkToken) {
      return linkToken;
    } else {
      console.error("Token not found in response");
    }
  } catch (error) {
    console.error("Error fetching token:", error);
    throw new Error("Failed to fetch Plaid token");
  }
};

export const post = async (body: any = {}, options: any = {}) => {
  const response = await API.post("/", body, options);
  return response.data;
};
