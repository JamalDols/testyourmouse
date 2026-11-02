// Stripe client initialization
import Stripe from "stripe";
import { stripeConfig, validateStripeConfig } from "./stripe-config";

// Validate config on import
validateStripeConfig();

// Initialize Stripe with the appropriate secret key
export const stripe = new Stripe(stripeConfig.secretKey, {
  apiVersion: "2025-10-29.clover",
  typescript: true,
});

