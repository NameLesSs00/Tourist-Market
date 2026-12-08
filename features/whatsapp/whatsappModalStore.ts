import { create } from "zustand";

export interface WhatsAppContextInput {
  itemTitle?: string;
  itemType?:
    | "privateTrip"
    | "groupTrip"
    | "product"
    | "service"
    | "transfer"
    | "blog"
    | "general";
  targetUrl?: string;
  customMessage?: string;
}

interface WhatsAppModalState {
  isOpen: boolean;
  context: WhatsAppContextInput | null;
  openWhatsAppModal: (context?: WhatsAppContextInput) => void;
  closeWhatsAppModal: () => void;
}

export const useWhatsAppModalStore = create<WhatsAppModalState>((set) => ({
  isOpen: false,
  context: null,
  openWhatsAppModal: (context) =>
    set({ isOpen: true, context: context ?? null }),
  closeWhatsAppModal: () => set({ isOpen: false, context: null }),
}));
