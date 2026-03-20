"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/app/stores";
import {
  Lock,
  LogOut,
  Trash2,
  Eye,
  EyeOff,
  AlertTriangle,
  Check,
  Loader,
  Shield,
} from "lucide-react";

function PasswordInput({
  value,
  onChange,
  placeholder,
  id,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  id: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        id={id}
        type={show ? "text" : "password"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 focus:border-emerald-500 outline-none pr-11"
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white transition-colors"
      >
        {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
      </button>
    </div>
  );
}

export default function AccountSecurityPage() {
  const router = useRouter();
  const {
    authUser,
    changePassword,
    logout,
    deleteAccount,
    isChangingPassword,
    isDeletingAccount,
  } = useAuthStore();

  // Change password state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  // Delete account state
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleteError, setDeleteError] = useState("");

  // Logout state
  const [loggingOut, setLoggingOut] = useState(false);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess(false);

    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError("Password must be at least 8 characters");
      return;
    }

    try {
      await changePassword({ currentPassword, newPassword });
      setPasswordSuccess(true);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setTimeout(() => setPasswordSuccess(false), 3000);
    } catch (err: any) {
      setPasswordError(err.message || "Failed to change password");
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    await logout();
    router.push("/login");
  };

  const handleDeleteAccount = async () => {
    setDeleteError("");
    if (!deletePassword) {
      setDeleteError("Password is required to confirm deletion");
      return;
    }

    try {
      await deleteAccount(deletePassword);
      router.push("/");
    } catch (err: any) {
      setDeleteError(err.message || "Failed to delete account");
    }
  };

  return (
    <div className="space-y-8 max-w-2xl">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Shield className="w-5 h-5 text-emerald-500" />
          <h2 className="text-xs font-bold text-emerald-500 uppercase tracking-[0.2em]">
            Account
          </h2>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Security</h1>
        <p className="text-neutral-500 mt-1 text-sm">
          Manage your password and account access.
        </p>
      </header>

      {/* Account info strip */}
      <div className="flex items-center gap-4 px-5 py-4 bg-neutral-900/30 border border-neutral-800 rounded-xl">
        <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-sm">
          {authUser?.name?.charAt(0)?.toUpperCase() ?? "?"}
        </div>
        <div>
          <p className="text-sm font-medium text-white">{authUser?.name}</p>
          <p className="text-xs text-neutral-500">{authUser?.email}</p>
        </div>
      </div>

      {/* Change password */}
      <div className="border border-neutral-800 rounded-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-6 py-5 bg-neutral-900/40 border-b border-neutral-800">
          <div className="p-2 bg-black border border-neutral-800 rounded-lg">
            <Lock className="w-4 h-4 text-emerald-500" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white">Change password</h2>
            <p className="text-xs text-neutral-500 mt-0.5">
              Choose a strong password you don't use elsewhere
            </p>
          </div>
        </div>

        <form onSubmit={handleChangePassword} className="px-6 py-6 space-y-4">
          <div className="space-y-1">
            <label
              htmlFor="current"
              className="text-xs font-medium text-neutral-400"
            >
              Current password
            </label>
            <PasswordInput
              id="current"
              value={currentPassword}
              onChange={setCurrentPassword}
              placeholder="Enter current password"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="new"
              className="text-xs font-medium text-neutral-400"
            >
              New password
            </label>
            <PasswordInput
              id="new"
              value={newPassword}
              onChange={setNewPassword}
              placeholder="Enter new password"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="confirm"
              className="text-xs font-medium text-neutral-400"
            >
              Confirm new password
            </label>
            <PasswordInput
              id="confirm"
              value={confirmPassword}
              onChange={setConfirmPassword}
              placeholder="Confirm new password"
            />
          </div>

          {passwordError && (
            <p className="text-xs text-red-400">{passwordError}</p>
          )}

          {passwordSuccess && (
            <div className="flex items-center gap-2 text-emerald-400 text-xs">
              <Check className="w-3.5 h-3.5" />
              Password changed successfully
            </div>
          )}

          <button
            type="submit"
            disabled={
              isChangingPassword ||
              !currentPassword ||
              !newPassword ||
              !confirmPassword
            }
            className="bg-white text-black px-5 py-2.5 rounded-xl w-full justify-center cursor-pointer text-sm font-medium hover:bg-neutral-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isChangingPassword && (
              <Loader className="w-3.5 h-3.5 animate-spin" />
            )}
            {isChangingPassword ? "Updating..." : "Update password"}
          </button>
        </form>
      </div>

      {/* Sessions / logout */}
      <div className="border border-neutral-800 rounded-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-6 py-5 bg-neutral-900/40 border-b border-neutral-800">
          <div className="p-2 bg-black border border-neutral-800 rounded-lg">
            <LogOut className="w-4 h-4 text-neutral-400" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white">Sessions</h2>
            <p className="text-xs text-neutral-500 mt-0.5">
              Sign out from all devices and sessions
            </p>
          </div>
        </div>

        <div className="px-6 py-6 flex flex-col items-start  justify-between">
          <div>
            <p className="text-sm text-neutral-300">Sign out everywhere</p>
            <p className="text-xs text-neutral-600 mt-0.5">
              This will invalidate all active tokens and require you to log in
              again
            </p>
          </div>
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex items-center mt-5 w-full justify-center cursor-pointer gap-2 px-4 py-2.5 bg-neutral-900 border border-neutral-700 rounded-xl text-sm text-neutral-300 hover:border-neutral-500 hover:text-white transition-all disabled:opacity-50"
          >
            {loggingOut ? (
              <Loader className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <LogOut className="w-3.5 h-3.5" />
            )}
            {loggingOut ? "Signing out..." : "Sign out"}
          </button>
        </div>
      </div>

      {/* Danger zone — delete account */}
      <div className="border border-red-500/20 rounded-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-6 py-5 bg-red-500/5 border-b border-red-500/20">
          <div className="p-2 bg-black border border-red-500/20 rounded-lg">
            <Trash2 className="w-4 h-4 text-red-400" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-red-400">Danger zone</h2>
            <p className="text-xs text-neutral-500 mt-0.5">
              Permanent and irreversible actions
            </p>
          </div>
        </div>

        <div className="px-6 py-6 space-y-4">
          <div className="flex flex-col  items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white">Delete account</p>
              <p className="text-xs text-neutral-500 mt-1 max-w-sm">
                Permanently delete your account and all associated data. This
                cannot be undone. Organizations you own will be deleted if you
                are the only member.
              </p>
            </div>
            {!showDeleteConfirm && (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="shrink-0 flex items-center w-full cursor-pointer justify-center gap-2 px-4 py-2.5 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400 hover:bg-red-500/20 transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete account
              </button>
            )}
          </div>

          {showDeleteConfirm && (
            <div className="space-y-4 p-5 bg-red-500/5 border border-red-500/20 rounded-xl">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <p className="text-xs text-red-300">
                  This will permanently delete your account, all your data, and
                  any organizations where you are the only member. This action
                  cannot be undone.
                </p>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-neutral-400">
                  Enter your password to confirm
                </label>
                <PasswordInput
                  id="delete-confirm"
                  value={deletePassword}
                  onChange={setDeletePassword}
                  placeholder="Your current password"
                />
              </div>

              {deleteError && (
                <p className="text-xs text-red-400">{deleteError}</p>
              )}

              <div className="flex items-center gap-3">
                <button
                  onClick={handleDeleteAccount}
                  disabled={isDeletingAccount || !deletePassword}
                  className="flex items-center gap-2 px-4 py-2.5 cursor-pointer bg-red-500 text-white rounded-xl text-sm font-bold hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDeletingAccount && (
                    <Loader className="w-3.5 h-3.5 animate-spin" />
                  )}
                  {isDeletingAccount ? "Deleting..." : "Yes, delete my account"}
                </button>
                <button
                  onClick={() => {
                    setShowDeleteConfirm(false);
                    setDeletePassword("");
                    setDeleteError("");
                  }}
                  className="px-4 py-2.5 text-sm text-neutral-500 cursor-pointer hover:text-white transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
