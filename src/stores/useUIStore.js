import { create } from 'zustand';

export const useUIStore = create((set) => ({
  sidebarCollapsed: false,
  activeModal: null, // null | 'settings' | 'upgrade'
  notifications: [
    { id: 'not_1', message: 'Scan for Stripe completed', read: false, time: new Date().toISOString() }
  ],
  
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setActiveModal: (modal) => set({ activeModal: modal }),
  markNotificationRead: (id) => set((state) => ({
    notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n)
  })),
  addNotification: (message) => set((state) => ({
    notifications: [{ id: `not_${Date.now()}`, message, read: false, time: new Date().toISOString() }, ...state.notifications]
  }))
}));
