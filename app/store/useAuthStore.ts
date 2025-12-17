// src/store/useAuthStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { User } from '@/types';
import * as authService from '@/services/authService';
import { AuthResponse } from '@/types/auth';

interface AuthState {
    user: User | null;
    accessToken: string | null;
    refreshToken: string | null;
    isLoading: boolean;
    error: string | null;
    isAuthenticated: () => boolean;
    setAuthData: (data: AuthResponse) => void;
    logout: () => void;
    clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            accessToken: null,
            refreshToken: null,
            isLoading: false,
            error: null,

            /**
             * Checks if the user is authenticated.
             * @returns True if an access token exists, false otherwise.
             */
            isAuthenticated: () => !!get().accessToken,

            /**
             * Sets user and token data in the store from an API response.
             */
            setAuthData: (data) => {
                if (data.success && data.user && data.accessToken && data.refreshToken) {
                    set({
                        user: data.user,
                        accessToken: data.accessToken,
                        refreshToken: data.refreshToken,
                        error: null,
                    });
                } else {
                    set({ error: data.message || 'Authentication failed' });
                }
            },

            /**
             * Logs the user out by clearing all auth data from the store.
             */
            logout: () => {
                // Optionally call the backend to invalidate the token
                // const token = get().refreshToken;
                // if (token) authService.logout({ token });
                set({ user: null, accessToken: null, refreshToken: null, error: null });
            },

            /**
             * Clears any existing error messages.
             */
            clearError: () => set({ error: null }),
        }),
        {
            name: 'auth-storage', // Unique name for localStorage item
            storage: createJSONStorage(() => localStorage), // Persist to localStorage
            // Only persist these fields to avoid storing sensitive or temporary data
            partialize: (state) => ({
                user: state.user,
                accessToken: state.accessToken,
                refreshToken: state.refreshToken,
            }),
        }
    )
);
