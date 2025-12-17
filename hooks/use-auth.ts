"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import { authAPI } from "@/lib/auth-api"

interface User {
    id: string
    email: string
    firstName?: string
    lastName?: string
    verified?: boolean
}

interface AuthState {
    user: User | null
    token: string | null
    refreshToken: string | null
    isLoading: boolean
    error: string | null
}

interface AuthActions {
    login: (email: string, password: string) => Promise<void>
    register: (email: string, password: string, firstName?: string, lastName?: string) => Promise<void>
    logout: () => Promise<void>
    refreshAuth: () => Promise<void>
    clearError: () => void
    setUser: (user: User | null) => void
}

export const useAuth = create<AuthState & AuthActions>()(
    persist(
        (set, get) => ({
            // State
            user: null,
            token: null,
            refreshToken: null,
            isLoading: false,
            error: null,

            // Actions
            login: async (email: string, password: string) => {
                set({ isLoading: true, error: null })
                try {
                    const response = await authAPI.login({ email, password })
                    if (response.success && response.token && response.user) {
                        set({
                            user: response.user,
                            token: response.token,
                            refreshToken: response.refreshToken || null,
                            isLoading: false,
                            error: null,
                        })
                    } else {
                        throw new Error(response.message || "Échec de la connexion")
                    }
                } catch (error) {
                    set({
                        isLoading: false,
                        error: error instanceof Error ? error.message : "Erreur de connexion",
                    })
                    throw error
                }
            },

            register: async (email: string, password: string, firstName?: string, lastName?: string) => {
                set({ isLoading: true, error: null })
                try {
                    const response = await authAPI.register({ email, password, firstName, lastName })
                    if (response.success && response.token && response.user) {
                        set({
                            user: response.user,
                            token: response.token,
                            refreshToken: response.refreshToken || null,
                            isLoading: false,
                            error: null,
                        })
                    } else {
                        throw new Error(response.message || "Échec de l'inscription")
                    }
                } catch (error) {
                    set({
                        isLoading: false,
                        error: error instanceof Error ? error.message : "Erreur d'inscription",
                    })
                    throw error
                }
            },

            logout: async () => {
                const { token } = get()
                set({ isLoading: true })
                try {
                    if (token) {
                        await authAPI.logout({ token })
                    }
                } catch (error) {
                    console.error("Erreur lors de la déconnexion:", error)
                } finally {
                    set({
                        user: null,
                        token: null,
                        refreshToken: null,
                        isLoading: false,
                        error: null,
                    })
                }
            },

            refreshAuth: async () => {
                const { refreshToken } = get()
                if (!refreshToken) return

                try {
                    const response = await authAPI.refreshToken({ refreshToken })
                    if (response.success && response.token && response.user) {
                        set({
                            user: response.user,
                            token: response.token,
                            refreshToken: response.refreshToken || refreshToken,
                        })
                    } else {
                        // Refresh failed, logout user
                        get().logout()
                    }
                } catch (error) {
                    console.error("Erreur lors du rafraîchissement du token:", error)
                    get().logout()
                }
            },

            clearError: () => set({ error: null }),
            setUser: (user: User | null) => set({ user }),
        }),
        {
            name: "auth-storage",
            partialize: (state) => ({
                user: state.user,
                token: state.token,
                refreshToken: state.refreshToken,
            }),
        },
    ),
)
