"use client";

import { useState, useEffect } from "react";
import { useAuthStore, useToastStore } from "@/app/stores";
import { Loader2 } from "lucide-react";

export default function ProfilePage() {
  const { authUser, isUpdating, updateProfile } = useAuthStore();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });
  const { showToast } = useToastStore();

  useEffect(() => {
    if (authUser) {
      setFormData({
        name: authUser.name,
        email: authUser.email,
      });
    }
  }, [authUser]);

  const handleSave = async () => {
    if (!authUser) {
      return;
    }
    try {
      await updateProfile(formData);
      showToast("Profile updated successfully", "success");
    } catch (error: any) {
      showToast(
        error.response?.data?.message || "Failed to update profile",
        "error"
      );
    }
  };

  return (
    <div className="space-y-12 max-w-2xl">
      <section>
        <h1 className="text-3xl font-bold tracking-tight mb-2">My Account</h1>
        <p className="text-neutral-500">
          Manage your personal profile and security.
        </p>
      </section>

      <div className="space-y-8">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-neutral-800 border-2 border-neutral-700 flex items-center justify-center text-2xl font-bold text-neutral-500">
            {authUser?.name.charAt(0).toUpperCase()}
          </div>
          <button className="text-sm text-emerald-500 font-bold hover:underline">
            Change Avatar
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full bg-neutral-900 border border-neutral-800 outline-none focus:border-emerald-500 rounded-lg px-4 py-2 text-white"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest">
                Email
              </label>
              <input
                type="email"
                value={authUser?.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full bg-neutral-900 border outline-none focus:border-emerald-500 border-neutral-800 rounded-lg px-4 py-2 text-white"
              />
            </div>
          </div>
          <button
            onClick={handleSave}
            disabled={isUpdating}
            className="bg-emerald-500 cursor-pointer text-black px-6 py-2 rounded-lg font-bold text-sm"
          >
            {isUpdating ? (
              <>
                <div className="flex gap-4 items-center">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </div>
              </>
            ) : (
              <>Save Changes</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
