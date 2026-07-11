// admin_config.js
// ==========================================
// RITU: EDIT THIS FILE TO CONFIGURE THE APP
// ==========================================

const ZEVA_CONFIG = {
  // ----------------------------------------
  // 1. PAYMENT & ACCESS SETTINGS (RITU: EDIT THIS)
  // ----------------------------------------
  
  // ritu edit this: Change to true when the client pays, to unlock the app forever.
  isPaymentCompleted: false, 
  
  // ritu edit this: Set to false if you want to block the app completely from your side.
  ownerAllowed: true,         
  
  // ritu edit this: The date when the trial starts (Format: YYYY-MM-DD)
  trialStartDate: "2026-07-08", 
  
  // ritu edit this: How many days the trial should last (usually 3 days)
  trialDurationDays: 3,         

  // ritu edit this: Admin passcode to access secret dashboard (logs, registered users, debug options)
  ownerAdminPasscode: "ritu_admin_2026",

  // ----------------------------------------
  // 2. PRICING PLANS FOR THE PAYMENT SCREEN (RITU: EDIT THIS)
  // ----------------------------------------
  paymentPlans: [
    {
      id: "starter",
      name: "Starter Spark",
      // ritu edit this: Starter plan price
      price: "$29/month", 
      features: [
        "Send automatic birthday & anniversary wishes",
        "Schedule messages 7 days before events",
        "Support WhatsApp & normal SMS",
        "Up to 100 client records"
      ],
      ctaText: "Choose Starter"
    },
    {
      id: "pro",
      name: "Pro Thunder",
      // ritu edit this: Pro plan price
      price: "$79/month", 
      features: [
        "Everything in Starter Spark",
        "Custom follow-up frequency (15d, 30d, etc. up to 1 yr)",
        "WhatsApp Business integration hook",
        "Unlimited client records",
        "Instant visit log & automated thank-you's"
      ],
      ctaText: "Go Pro (Most Popular)"
    },
    {
      id: "enterprise",
      name: "Enterprise Storm",
      // ritu edit this: Enterprise plan price
      price: "$199/month", 
      features: [
        "Everything in Pro Thunder",
        "Custom greeting copy templates",
        "Multi-agent logins",
        "Dedicated automation queues",
        "24/7 Priority support & SLA"
      ],
      ctaText: "Get Enterprise"
    }
  ]
};

// Export to make it globally available or accessible in window
if (typeof window !== "undefined") {
  window.ZEVA_CONFIG = ZEVA_CONFIG;
}
