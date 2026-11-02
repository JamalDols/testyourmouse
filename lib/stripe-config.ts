export const stripeConfig = {
  secretKey: process.env.STRIPE_SECRET_KEY!,
};

export function validateStripeConfig() {
  if (!stripeConfig.secretKey) {
    throw new Error("Missing Stripe configuration: STRIPE_SECRET_KEY. Check your .env.local file.");
  }
}
