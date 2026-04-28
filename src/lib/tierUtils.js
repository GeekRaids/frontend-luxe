import { TIER_ORDER, TIER_DETAILS, TIERS } from "./constants";

/**
 * Single source of truth for all tier-related logic.
 */

/**
 * Returns the formal tier name for a user object.
 * @param {Object} user 
 * @returns {string}
 */
export const getUserTier = (user) => {
  return user?.tier || TIERS.BASIC;
};

/**
 * Returns the numerical level of a tier (0 for Basic, 3 for Black)
 */
export const getTierLevel = (tier) => {
  const level = TIER_ORDER.indexOf(tier);
  return level === -1 ? 0 : level;
};

/**
 * Checks if targetTier is strictly higher than currentTier.
 */
export const isTierHigher = (currentTier, targetTier) => {
  return getTierLevel(targetTier) > getTierLevel(currentTier);
};

/**
 * Returns list of allowed interaction types based on tier.
 */
export const getAllowedActions = (tier) => {
  const level = getTierLevel(tier);
  const actions = {
    virtual: level >= 1, // Silver+
    physical: level >= 0, // Everyone
    backstage: level >= 2, // Gold+
    concierge: level >= 3, // Black only
  };
  return actions;
};

/**
 * Returns the next available tier for upgrade.
 */
export const getUpgradePath = (currentTier) => {
  const level = getTierLevel(currentTier);
  if (level >= TIER_ORDER.length - 1) return null;
  return TIER_ORDER[level + 1];
};

/**
 * Determines the action label for a target tier UI.
 */
export const getTierActions = (currentTier, targetTier) => {
  if (!currentTier) return { label: "Apply for Access", type: "upgrade" };
  
  const currentLevel = getTierLevel(currentTier);
  const targetLevel = getTierLevel(targetTier);

  if (currentLevel === targetLevel) {
    return { label: "Active Status", type: "current" };
  } else if (targetLevel > currentLevel) {
    return { label: "Ascend to " + targetTier, type: "upgrade" };
  } else {
    return { label: "Managed Access", type: "downgrade" };
  }
};
