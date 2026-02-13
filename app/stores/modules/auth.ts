import { create } from "zustand";
import axiosInstance, { tokenStorage } from "@/app/api/axios";
import {
  AuthStore,
  SignupData,
  LoginData,
  UpdateProfileData,
  ChangePasswordData,
  ForgotPasswordData,
  ResetPasswordData,
  AuthUser,
  Organization,
} from "@/app/types/auth";

export const useAuthStore = create<AuthStore>((set, get) => ({
  authUser: null,
  organization: null,
  memberships: null,
  features: null,
  isCheckingAuth: true,
  isSigningUp: false,
  isLoggingIn: false,
  isUpdating: false,
  isChangingPassword: false,
  isSendingResetEmail: false,
  isResettingPassword: false,
  isVerifyingEmail: false,

  checkAuth: async (): Promise<boolean> => {
    try {
      set({ isCheckingAuth: true });

      // Check if we have any tokens
      const accessToken = tokenStorage.getAccessToken();
      if (!accessToken) {
        set({ isCheckingAuth: false });
        return false;
      }

      // Try to get user profile
      const response = await axiosInstance.get("/auth/profile");
      console.log("User:", response);

      if (response.data.user) {
        set({
          authUser: response.data.user,
          isCheckingAuth: false,
        });
        return true;
      }

      set({ isCheckingAuth: false });
      return false;
    } catch (error) {
      console.error("Auth check failed:", error);
      set({
        authUser: null,
        organization: null,
        memberships: null,
        features: null,
        isCheckingAuth: false,
      });
      return false;
    }
  },

  signup: async (data: SignupData, rememberMe: boolean = false) => {
    try {
      set({ isSigningUp: true });

      const response = await axiosInstance.post("/auth/register", {
        ...data,
        rememberMe, // Pass rememberMe to server if needed
      });

      if (!response.data.accessToken || !response.data.user) {
        throw new Error("Invalid response from server");
      }

      // Tokens are automatically stored by axios interceptor

      const user: AuthUser = {
        id: response.data.user.id,
        email: response.data.user.email,
        name: response.data.user.name,
        emailVerified: response.data.user.emailVerified,
      };

      const organization: Organization = response.data.organization;

      set({
        authUser: user,
        organization: organization,
        isSigningUp: false,
      });

      return { user, organization };
    } catch (error: any) {
      set({ isSigningUp: false });

      // Clear tokens on signup failure
      tokenStorage.clearTokens();

      if (error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }
      throw new Error("Signup failed");
    }
  },

  login: async (data: LoginData, rememberMe: boolean = false) => {
    try {
      set({ isLoggingIn: true });

      const response = await axiosInstance.post("/auth/login", {
        ...data,
        rememberMe,
      });

      if (!response.data.accessToken || !response.data.user) {
        throw new Error("Invalid response from server");
      }

      // Tokens are automatically stored by axios interceptor

      const user: AuthUser = {
        id: response.data.user.id,
        email: response.data.user.email,
        name: response.data.user.name,
        emailVerified: response.data.user.emailVerified,
      };

      set({
        authUser: user,
        memberships: response.data.memberships || [],
        features: response.data.features || {},
        isLoggingIn: false,
      });

      return {
        user,
        memberships: response.data.memberships || [],
        features: response.data.features || {},
      };
    } catch (error: any) {
      set({ isLoggingIn: false });

      // Clear tokens on login failure
      tokenStorage.clearTokens();

      if (error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }
      throw new Error("Login failed");
    }
  },

  logout: async () => {
    try {
      // Try to call logout endpoint
      await axiosInstance.post("/auth/logout");
    } catch (error) {
      console.error("Logout API call failed:", error);
    } finally {
      // Always clear local state
      get().clearAuth();
    }
  },

  updateProfile: async (data: UpdateProfileData) => {
    try {
      set({ isUpdating: true });

      const response = await axiosInstance.put("/auth/profile", data);

      if (!response.data.user) {
        throw new Error("Invalid response from server");
      }

      const user: AuthUser = {
        id: response.data.user.id,
        email: response.data.user.email,
        name: response.data.user.name,
        emailVerified: response.data.user.emailVerified,
      };

      set({
        authUser: user,
        isUpdating: false,
      });

      return user;
    } catch (error: any) {
      set({ isUpdating: false });

      if (error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }
      throw new Error("Profile update failed");
    }
  },

  changePassword: async (data: ChangePasswordData) => {
    try {
      set({ isChangingPassword: true });

      const response = await axiosInstance.put("/auth/change-password", data);

      set({ isChangingPassword: false });

      return response.data;
    } catch (error: any) {
      set({ isChangingPassword: false });

      if (error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }
      throw new Error("Password change failed");
    }
  },

  forgotPassword: async (data: ForgotPasswordData) => {
    try {
      set({ isSendingResetEmail: true });

      const response = await axiosInstance.post("/auth/forgot-password", data);

      set({ isSendingResetEmail: false });

      return response.data;
    } catch (error: any) {
      set({ isSendingResetEmail: false });

      if (error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }
      throw new Error("Failed to send reset email");
    }
  },

  resetPassword: async (data: ResetPasswordData) => {
    try {
      set({ isResettingPassword: true });

      const response = await axiosInstance.post("/auth/reset-password", data);

      set({ isResettingPassword: false });

      return response.data;
    } catch (error: any) {
      set({ isResettingPassword: false });

      if (error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }
      throw new Error("Password reset failed");
    }
  },

  verifyEmail: async (token: string) => {
    try {
      set({ isVerifyingEmail: true });

      const response = await axiosInstance.post("/auth/verify-email", {
        token,
      });

      // Update user email verification status
      const currentUser = get().authUser;
      if (currentUser) {
        set({
          authUser: { ...currentUser, emailVerified: true },
          isVerifyingEmail: false,
        });
      } else {
        set({ isVerifyingEmail: false });
      }

      return response.data;
    } catch (error: any) {
      set({ isVerifyingEmail: false });

      if (error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }
      throw new Error("Email verification failed");
    }
  },

  resendVerificationEmail: async (email: string) => {
    try {
      const response = await axiosInstance.post("/auth/resend-verification", {
        email,
      });
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }
      throw new Error("Failed to resend verification email");
    }
  },

  clearAuth: () => {
    tokenStorage.clearTokens();
    set({
      authUser: null,
      organization: null,
      memberships: null,
      features: null,
    });
  },
}));
