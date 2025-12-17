import { useAuthStore } from '@/store/useAuthStore';

// Define the base URL for your API. It's best to use environment variables.
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://58afb570a495.ngrok-free.app/api/v1";

/**
 * A generic function to make API requests.
 * It automatically includes the Authorization header if a token exists.
 * @param endpoint The API endpoint to call (e.g., '/auth/login').
 * @param options The standard RequestInit options for fetch.
 * @returns A promise that resolves with the JSON response.
 */
export async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    // Get the access token from the Zustand store.
    const token = useAuthStore.getState().accessToken;

    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...options.headers,
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const config: RequestInit = {
        ...options,
        headers,
    };

    try {
        const response = await fetch(url, config);
        const data = await response.json();

        if (!response.ok) {
            // Throw an error with the message from the backend if available.
            throw new Error(data.message || 'An API error occurred');
        }

        return data;
    } catch (error) {
        console.error('API Request Error:', error);
        if (error instanceof Error) {
            throw error;
        }
        throw new Error('A network error occurred');
    }
}