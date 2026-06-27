export const siteConfig = {
  name: "PingCadence",
  description:
    "A mobile-first follow-up workspace for real estate agents who live on WhatsApp, calls, and fast lead response.",
  url: "https://pingcadence.com",
  pricing: {
    free: "Free",
    pro: "$25/mo",
    india: "INR 799/mo"
  }
};

export const heroStats = [
  { label: "Leads needing action", value: "24" },
  { label: "Minutes to inbox zero", value: "11" },
  { label: "Saved from going cold", value: "8" }
];

export const painPoints = [
  "Desktop CRM workflows are too heavy for agents between showings.",
  "Cold leads slip because follow-ups depend on memory and scattered chats.",
  "One recovered lead can pay for the subscription many times over."
];

export const featureCards = [
  {
    title: "Daily follow-up board",
    body: "See who needs a ping today, who was contacted this week, and which leads are cooling off."
  },
  {
    title: "WhatsApp-ready scripts",
    body: "Start from proven real-estate follow-up templates, then tailor them before sending."
  },
  {
    title: "Mobile speed",
    body: "Built for agents working from the car, a site visit, or an open house instead of a desktop."
  },
  {
    title: "Clear ROI",
    body: "If PingCadence helps close one extra deal, the monthly fee becomes a rounding error."
  }
];

export const workflowSteps = [
  {
    title: "Capture the lead",
    body: "Add a buyer, seller, or referral in under 20 seconds with source, stage, and next action."
  },
  {
    title: "Stay on cadence",
    body: "Track overdue conversations, recent pings, and today's must-send follow-ups."
  },
  {
    title: "Send fast",
    body: "Open WhatsApp with a prefilled message or copy the script before the next showing starts."
  }
];

export const pricingTiers = [
  {
    name: "Starter",
    price: "Free",
    description: "Validate daily usage before paying.",
    features: ["Up to 20 contacts", "Daily cadence board", "Core WhatsApp templates"]
  },
  {
    name: "Pro",
    price: "$25/mo",
    description: "For solo agents who need a dependable follow-up habit.",
    features: ["Unlimited contacts", "Template customization", "Reminder intelligence", "Priority support"]
  },
  {
    name: "India Plan",
    price: "INR 799/mo",
    description: "Localized pricing for the Indian market.",
    features: ["Everything in Pro", "India-friendly pricing", "WhatsApp-first workflows"]
  }
];

export const faqItems = [
  {
    question: "Why target real estate first?",
    answer:
      "Agents feel the pain sharply: fast-moving leads, high commission upside, and a phone-first workflow that generic CRMs often ignore."
  },
  {
    question: "Is this replacing Salesforce or a big CRM?",
    answer:
      "No. The early product focuses on one critical job: never forgetting the next follow-up that could save a commission."
  },
  {
    question: "What makes the subscription worth it?",
    answer:
      "Recovering even one lead per year can cover the plan many times over, especially in markets with high commission values."
  }
];

export const dashboardMetrics = [
  { label: "Follow-ups due today", value: "12", change: "+3 since yesterday" },
  { label: "Warm buyers", value: "18", change: "5 touched this week" },
  { label: "Reactivated leads", value: "4", change: "Estimated pipeline: $36k" }
];

export const dueContacts = [
  {
    name: "Aarav Mehta",
    stage: "Buyer - site visit done",
    nextAction: "Send budget range recap",
    channel: "WhatsApp",
    overdue: "Due now"
  },
  {
    name: "Sophia Carter",
    stage: "Seller - valuation call",
    nextAction: "Follow up after listing proposal",
    channel: "Call",
    overdue: "2 days late"
  },
  {
    name: "Ritika Shah",
    stage: "Referral lead",
    nextAction: "Share 2BHK options near metro",
    channel: "WhatsApp",
    overdue: "Due today"
  }
];

export const templateLibrary = [
  {
    title: "Post-showing follow-up",
    body:
      "Hi {name}, thanks for visiting the property today. What stood out to you most, and would you like me to shortlist 2 more options in the same area?"
  },
  {
    title: "Cold lead revival",
    body:
      "Hi {name}, checking in to see if your home search is still active. If priorities changed, I can share a better-fit shortlist and save you time."
  },
  {
    title: "Seller reactivation",
    body:
      "Hi {name}, I wanted to revisit your selling plans. Buyer demand has shifted this week, and I can share a quick pricing view if helpful."
  }
];

export const roadmapItems = [
  "Replace mock data with Supabase auth and Postgres models.",
  "Add Razorpay subscriptions, plan limits, and invoice events.",
  "Introduce secure reminders, export/import, and feedback collection.",
  "Ship real PWA assets, service worker registration, and offline caching."
];
