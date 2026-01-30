import Cookies from 'js-cookie';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  setTokens: (accessToken: string | null, refreshToken: string | null) => void;
  setAccessToken: (token: string | null) => void;
  isAuthenticated: () => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      accessToken: null,
      refreshToken: null,
      setTokens: (accessToken, refreshToken) => {
        set({ accessToken, refreshToken });
        const cookieOptions = {
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict' as const,
        };

        // Access Token: 1시간
        if (accessToken) {
          Cookies.set('accessToken', accessToken, {
            ...cookieOptions,
            expires: 1 / 24,
          });
          // isLoggedIn: 로그인 유지 (7일)
          Cookies.set('isLoggedIn', 'true', { ...cookieOptions, expires: 7 });
        } else {
          Cookies.remove('accessToken');
          Cookies.remove('isLoggedIn');
        }

        // Refresh Token: 7일
        if (refreshToken) {
          Cookies.set('refreshToken', refreshToken, {
            ...cookieOptions,
            expires: 7,
          });
        } else {
          Cookies.remove('refreshToken');
        }
      },
      setAccessToken: (token) => {
        set({ accessToken: token });
        const cookieOptions = {
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict' as const,
        };

        if (token) {
          // Access Token: 1시간
          Cookies.set('accessToken', token, {
            ...cookieOptions,
            expires: 1 / 24,
          });
          Cookies.set('isLoggedIn', 'true', { ...cookieOptions, expires: 7 });
        } else {
          Cookies.remove('accessToken');
          Cookies.remove('isLoggedIn');
        }
      },
      isAuthenticated: () => !!get().accessToken,
    }),
    {
      name: 'auth-storage', // LocalStorage 키
      storage: createJSONStorage(() => localStorage),
    }
  )
);
