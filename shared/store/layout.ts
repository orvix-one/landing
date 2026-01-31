import { create } from "zustand";

type LayoutState = {
  isHeaderVisible: boolean;
  isFooterVisible: boolean;
  setHeaderVisible: (visible: boolean) => void;
  setFooterVisible: (visible: boolean) => void;
};

export const useLayoutStore = create<LayoutState>((set) => ({
  isHeaderVisible: true,
  isFooterVisible: true,
  setHeaderVisible: (visible) => set({ isHeaderVisible: visible }),
  setFooterVisible: (visible) => set({ isFooterVisible: visible }),
}));
