export interface SignupData {
  email: string;
  password: string;
  organizationName: string;
  name: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface UpdateProfileData {
  email?: string;
  name?: string;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
}

export interface ForgotPasswordData {
  email: string;
}

export interface ResetPasswordData {
  password: string;
  token: string;
}

export interface AuthUser {
  id: number;
  email: string;
  name: string;
  emailVerified: boolean;
}

export interface Organization {
  id: number;
  name: string;
  slug: string;
}

export interface AuthStore {
  authUser: AuthUser | null;
  organization: Organization | null;
  memberships: any[] | null;
  features: Record<string, number | "unlimited"> | null;
  isCheckingAuth: boolean;
  isSigningUp: boolean;
  isLoggingIn: boolean;
  isUpdating: boolean;
  isChangingPassword: boolean;
  isSendingResetEmail: boolean;
  isResettingPassword: boolean;
  isVerifyingEmail: boolean;
  isDeletingAccount: boolean;
  onboardingRequired: boolean;
  orgId: string | null;

  // Actions
  checkAuth: () => Promise<boolean>;
  signup: (
    data: SignupData,
    rememberMe?: boolean,
  ) => Promise<{ user: AuthUser; organization: Organization }>;
  login: (
    data: LoginData,
    rememberMe?: boolean,
  ) => Promise<{ user: AuthUser; memberships: any[]; features: any }>;
  logout: () => Promise<void>;
  updateProfile: (data: UpdateProfileData) => Promise<AuthUser>;
  changePassword: (data: ChangePasswordData) => Promise<void>;
  forgotPassword: (data: ForgotPasswordData) => Promise<void>;
  resetPassword: (data: ResetPasswordData) => Promise<void>;
  verifyEmail: (token: string) => Promise<void>;
  resendVerificationEmail: (email: string) => Promise<void>;
  clearAuth: () => void;
  deleteAccount: (password: string) => Promise<void>;
}
