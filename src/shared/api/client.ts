import axios, { AxiosError, AxiosResponse } from 'axios';
import Cookies from 'js-cookie';

import { useAuthStore } from '@/entities/user/auth-store';

export const apiClient = axios.create({
  baseURL: typeof window === 'undefined' ? 'http://localhost:3000/api' : '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Access Token 주입
apiClient.interceptors.request.use(
  (config) => {
    // AuthStore 상태 직접 접근
    const token = useAuthStore.getState().accessToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Token Refresh 중복 요청 방지 큐
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: AxiosError | Error) => void;
}> = [];

const processQueue = (
  error: AxiosError | Error | null,
  token: string | null = null
) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else if (token) {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Response Interceptor: 401 핸들링 및 토큰 갱신
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error) => {
    const originalRequest = error.config;

    // 401 Unauthorized 감지 및 1회 재시도
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (originalRequest.signal?.aborted) {
        return Promise.reject(error);
      }

      if (isRefreshing) {
        return new Promise<string>((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return apiClient(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const { refreshToken } = useAuthStore.getState();
        if (!refreshToken) throw new Error('No refresh token');

        const newAccessToken = await refreshAuthToken(refreshToken);

        // 갱신된 토큰으로 원래 요청 재시도
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        processQueue(null, newAccessToken);

        return apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError as AxiosError | Error, null);
        handleLogout();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

// --- Helper Functions ---

async function refreshAuthToken(refreshToken: string): Promise<string> {
  const { data } = await axios.post(
    '/api/refresh',
    {},
    {
      baseURL: apiClient.defaults.baseURL,
      headers: { Authorization: `Bearer ${refreshToken}` },
    }
  );

  const { accessToken: newAccessToken, refreshToken: newRefreshToken } = data;

  // Update Store & Cookies
  useAuthStore.getState().setTokens(newAccessToken, newRefreshToken);
  updateCookies(newAccessToken, newRefreshToken);

  return newAccessToken;
}

function updateCookies(accessToken: string, refreshToken: string) {
  const cookieOptions = {
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict' as const,
  };
  Cookies.set('accessToken', accessToken, {
    ...cookieOptions,
    expires: 1 / 24,
  });
  Cookies.set('refreshToken', refreshToken, { ...cookieOptions, expires: 7 });
  Cookies.set('isLoggedIn', 'true', { ...cookieOptions, expires: 7 });
}

function handleLogout() {
  useAuthStore.getState().setTokens(null, null);
  Cookies.remove('accessToken');
  Cookies.remove('refreshToken');
  Cookies.remove('isLoggedIn');

  if (typeof window !== 'undefined') {
    localStorage.removeItem('REACT_QUERY_OFFLINE_CACHE');
    if (!window.location.pathname.startsWith('/sign-in')) {
      window.location.href = '/sign-in';
    }
  }
}
