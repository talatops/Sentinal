import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authService } from '../services/auth';

// Mock user for development bypass
const MOCK_USER = {
  id: 'dev-user-123',
  username: 'dev-user',
  email: 'dev@example.com',
  name: 'Development User'
};

const MOCK_TOKEN = 'mock-access-token-development';

const useAuthStore = create(
  persist(
    (set) => ({
      user: MOCK_USER,
      accessToken: MOCK_TOKEN,
      refreshToken: 'mock-refresh-token',
      isAuthenticated: true,
      
      login: async (username, password) => {
        try {
          const response = await authService.login(username, password);
          set({
            user: response.user,
            accessToken: response.access_token,
            refreshToken: response.refresh_token,
            isAuthenticated: true,
          });
          return { success: true };
        } catch (error) {
          return { success: false, error: error.message };
        }
      },
      
      loginWithGitHub: () => {
        authService.initiateGitHubAuth();
      },
      
      logout: () => {
        authService.logout();
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
        });
      },
      
      setTokens: (accessToken, refreshToken) => {
        set({ accessToken, refreshToken });
      },
      
      setUser: (user) => {
        set({ user, isAuthenticated: true });
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export { useAuthStore };

