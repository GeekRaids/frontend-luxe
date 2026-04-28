export const TIERS = {
  BASIC: "Basic",
  SILVER: "Silver",
  GOLD: "Gold",
  BLACK: "Black",
};

export const TIER_ORDER = [TIERS.BASIC, TIERS.SILVER, TIERS.GOLD, TIERS.BLACK];

export const TIER_PRICING = {
  [TIERS.BASIC]: {
    price: 0,
    formatted: "Free",
    label: "Free",
  },
  [TIERS.SILVER]: {
    price: 4200,
    formatted: "$4,200/year",
    label: "$4,200",
  },
  [TIERS.GOLD]: {
    price: 7900,
    formatted: "$7,900/year",
    label: "$7,900",
  },
  [TIERS.BLACK]: {
    price: 13800,
    formatted: "$13,800/year",
    label: "$13,800",
  },
};

export const TIER_DETAILS = {
  [TIERS.BASIC]: {
    desc: "Digital event access and public forum entry.",
    perks: ["Digital Lounge", "Public Forum", "Standard Support"],
  },
  [TIERS.SILVER]: {
    desc: "Exclusive physical meet & greet lottery access.",
    perks: ["Lottery Entry", "Digital Lounge", "Priority Support"],
  },
  [TIERS.GOLD]: {
    desc: "Guaranteed VIP backstage passes and 1-on-1 private calls.",
    perks: ["Luxury Cruise Access", "1-on-1 Private Calls", "Concierge Service"],
  },
  [TIERS.BLACK]: {
    desc: "Invitation-only tier for ultra-private arrangements.",
    perks: ["Private Jet Meetups", "Estate Access", "Personal Assistant"],
  },
};
