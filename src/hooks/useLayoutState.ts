import { create } from 'zustand';

type LayoutState = {
  leftSidebarOpen: boolean;
  rightSidebarOpen: boolean;
  toggleLeftSidebar: () => void;
  toggleRightSidebar: () => void;
  closeBothSidebars: () => void;
  openBothSidebars: () => void;
  setDrawersOpen: (open: boolean) => void;
};

// Initialize based on screen size - drawers only on mobile/tablet
const getInitialDrawerState = () => {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 1024;
};

export const useLayoutState = create<LayoutState>((set) => ({
  leftSidebarOpen: getInitialDrawerState(),
  rightSidebarOpen: getInitialDrawerState(),
  toggleLeftSidebar: () => set((state) => ({ leftSidebarOpen: !state.leftSidebarOpen })),
  toggleRightSidebar: () => set((state) => ({ rightSidebarOpen: !state.rightSidebarOpen })),
  closeBothSidebars: () => set({ leftSidebarOpen: false, rightSidebarOpen: false }),
  openBothSidebars: () => set({ leftSidebarOpen: true, rightSidebarOpen: true }),
  setDrawersOpen: (open: boolean) => set({ leftSidebarOpen: open, rightSidebarOpen: open }),
}));
