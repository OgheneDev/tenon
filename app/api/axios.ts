import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
  withCredentials: true,
});

// Token storage keys
const ACCESS_TOKEN_KEY = "auth_access_token";
const REFRESH_TOKEN_KEY = "auth_refresh_token";

// Module-level memory token — lives only in current JS session
// Never touches localStorage/sessionStorage, dies on page refresh
const ONBOARDING_TOKEN_KEY = "onboarding_token";

export const clearOnboardingToken = () => {
  localStorage.removeItem(ONBOARDING_TOKEN_KEY);
};

export const tokenStorage = {
  getAccessToken: (): string | null => {
    if (typeof window === "undefined") return null;
    try {
      return (
        sessionStorage.getItem(ACCESS_TOKEN_KEY) ||
        localStorage.getItem(ACCESS_TOKEN_KEY)
      );
    } catch {
      return null;
    }
  },

  setAccessToken: (token: string, persist: boolean = false): void => {
    if (typeof window === "undefined") return;
    try {
      if (persist) {
        localStorage.setItem(ACCESS_TOKEN_KEY, token);
      } else {
        sessionStorage.setItem(ACCESS_TOKEN_KEY, token);
      }
    } catch (error) {
      console.error("Error storing access token:", error);
    }
  },

  getRefreshToken: (): string | null => {
    if (typeof window === "undefined") return null;
    try {
      return localStorage.getItem(REFRESH_TOKEN_KEY);
    } catch {
      return null;
    }
  },

  setRefreshToken: (token: string): void => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(REFRESH_TOKEN_KEY, token);
    } catch (error) {
      console.error("Error storing refresh token:", error);
    }
  },

  clearTokens: (): void => {
    if (typeof window === "undefined") return;
    try {
      console.log("🧹 clearTokens called from:", new Error().stack);
      sessionStorage.removeItem(ACCESS_TOKEN_KEY);
      localStorage.removeItem(ACCESS_TOKEN_KEY);
      localStorage.removeItem(REFRESH_TOKEN_KEY);
    } catch (error) {
      console.error("Error clearing tokens:", error);
    }
  },
};

const isTokenExpired = (token: string): boolean => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.exp * 1000 < Date.now() + 60000;
  } catch {
    return true;
  }
};

// Request interceptor — use persisted token first, fall back to onboarding memory token
axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = tokenStorage.getAccessToken();
    const onboardingToken = localStorage.getItem(ONBOARDING_TOKEN_KEY);

    const token =
      accessToken && !isTokenExpired(accessToken)
        ? accessToken
        : onboardingToken && !isTokenExpired(onboardingToken)
          ? onboardingToken
          : null;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    if (response.data?.accessToken) {
      const isRegister = response.config.url?.includes("/register");
      const isLogin = response.config.url?.includes("/login");

      if (isRegister) {
        // Store in localStorage so it survives the new tab opened by email link
        localStorage.setItem(ONBOARDING_TOKEN_KEY, response.data.accessToken);
        return response;
      }

      tokenStorage.setAccessToken(response.data.accessToken, isLogin ?? false);

      if (response.data.refreshToken) {
        tokenStorage.setRefreshToken(response.data.refreshToken);
      }
    }

    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refreshToken = tokenStorage.getRefreshToken();
      if (!refreshToken) {
        tokenStorage.clearTokens();
        return Promise.reject(error);
      }

      try {
        const refreshResponse = await axios.post(
          `${axiosInstance.defaults.baseURL}/auth/refresh`,
          { refreshToken },
        );

        if (refreshResponse.data.accessToken) {
          tokenStorage.setAccessToken(refreshResponse.data.accessToken, true);
          if (refreshResponse.data.refreshToken) {
            tokenStorage.setRefreshToken(refreshResponse.data.refreshToken);
          }
          originalRequest.headers.Authorization = `Bearer ${refreshResponse.data.accessToken}`;
          return axiosInstance(originalRequest);
        }
      } catch {
        tokenStorage.clearTokens();
      }
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
