import { create } from "zustand";

export const useBookingStore = create((set) => ({
  step: 1,
  formData: {
    experienceType: "",
    date: "",
    location: "N/A - Virtual",
    notes: "",
  },
  setStep: (step) => set({ step }),
  nextStep: () => set((state) => ({ step: state.step + 1 })),
  prevStep: () => set((state) => ({ step: Math.max(1, state.step - 1) })),
  updateFormData: (data) => set((state) => ({ 
    formData: { ...state.formData, ...data } 
  })),
  resetForm: () => set({ 
    step: 1, 
    formData: { experienceType: "", date: "", location: "N/A - Virtual", notes: "" } 
  }),
}));
