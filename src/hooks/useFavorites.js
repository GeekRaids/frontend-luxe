/**
 * useFavorites — Single source of truth for the entire favorites system.
 *
 * Architecture:
 * - State lives in useAuthStore (Zustand + persist → localStorage)
 * - This hook wraps it with:
 *   1. SSR-safe hydration guard (mounted) — prevents hydration mismatch
 *   2. Optimistic updates — UI flips instantly, no waiting
 *   3. Per-item animation state — justLiked tracked cleanly
 *   4. Single toggleFavorite call-site — no duplicated logic
 *
 * Usage:
 *   const { liked, toggleLike, canFavorite } = useFavorites(celebrity.id);
 */

"use client";

import { useState, useEffect, useCallback } from "react";
import { useAuthStore } from "@/store/useAuthStore";

// ── Global mounted flag ────────────────────────────────────────────────────────
// We track mounting at module level so all hook instances share one signal.
// This avoids N separate useEffect timers for N CelebrityCards on a page.
let globalMounted = false;

export function useFavorites(celebrityId) {
  const { isLoggedIn, favorites, toggleFavorite } = useAuthStore();

  // SSR hydration guard — prevents localStorage mismatch on first render
  const [mounted, setMounted] = useState(globalMounted);
  const [justLiked, setJustLiked] = useState(false);
  const [isToggling, setIsToggling] = useState(false);

  useEffect(() => {
    if (!globalMounted) {
      globalMounted = true;
    }
    setMounted(true);
  }, []);

  // Derive liked state from the centralized Zustand store.
  // This re-computes whenever `favorites` array changes in the store.
  // SSR-safe: always false until mounted (avoids hydration mismatch).
  const liked = mounted && favorites.includes(celebrityId);

  // Optimistic toggle with animation trigger
  const toggleLike = useCallback(
    (e) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (!isLoggedIn || isToggling) return false;

      setIsToggling(true);

      // Optimistic: update store immediately (Zustand is synchronous)
      const wasLiked = favorites.includes(celebrityId);
      toggleFavorite(celebrityId);

      // Trigger pop animation only when adding (not removing)
      if (!wasLiked) {
        setJustLiked(true);
        setTimeout(() => setJustLiked(false), 600);
      }

      // Brief debounce to prevent rapid double-clicks
      setTimeout(() => setIsToggling(false), 300);

      return true; // success signal
    },
    [isLoggedIn, isToggling, favorites, celebrityId, toggleFavorite]
  );

  return {
    liked,           // boolean — derived from store, SSR-safe
    justLiked,       // boolean — triggers pop animation frame
    isToggling,      // boolean — debounce guard
    canFavorite: isLoggedIn && mounted, // false for guests and during SSR
    mounted,         // expose for conditional rendering if needed
  };
}
