import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set, get) => ({
      isLoggedIn: false,
      user: null,
      favorites: [],

      setAuth: (userData) => set({ 
        isLoggedIn: true, 
        user: {
          ...userData,
          initials: userData.name ? userData.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'VIP'
        }
      }),
      
      login: (userData) => set({ 
        isLoggedIn: true, 
        user: { 
          ...userData,
          initials: userData.name ? userData.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'VP'
        } 
      }),
      
      logout: () => set({ isLoggedIn: false, user: null, favorites: [] }),

      toggleFavorite: (celebrityId) => {
        const { favorites, isLoggedIn } = get();
        if (!isLoggedIn) return false;
        
        if (favorites.includes(celebrityId)) {
          set({ favorites: favorites.filter(id => id !== celebrityId) });
        } else {
          set({ favorites: [...favorites, celebrityId] });
        }
        return true;
      },

      isFavorite: (celebrityId) => get().favorites.includes(celebrityId),
    }),
    {
      name: 'vip-auth-storage', // unique name for localStorage
      storage: createJSONStorage(() => localStorage), 
    }
  )
);
