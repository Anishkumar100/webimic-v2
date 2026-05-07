import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  currentRole: 'user', // 'user' | 'admin'
  
  login: (email, password) => {
    // Mock login
    const isAdmin = email.includes('admin');
    set({
      user: {
        id: 'usr_1',
        name: isAdmin ? 'Admin User' : 'Design Lead',
        email,
        plan: isAdmin ? 'admin' : 'pro'
      },
      isAuthenticated: true,
      currentRole: isAdmin ? 'admin' : 'user'
    });
  },
  
  logout: () => set({ user: null, isAuthenticated: false, currentRole: 'user' })
}));
