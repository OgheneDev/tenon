"use client";

import { useState, useEffect } from "react";
import { Key, Copy, Plus, Trash2, Check } from "lucide-react";
import axiosInstance from "@/app/api/axios";
import { useAuthStore } from "@/app/stores";

interface ApiKey {
  id: string;
  createdAt: string;
  lastUsedAt: string | null;
  revokedAt: string | null;
}

interface NewlyCreatedKey extends ApiKey {
  rawKey: string;
}

export default function DeveloperPage() {
  const { memberships } = useAuthStore();
  const orgId = memberships?.[0]?.organizationId;

  const [keys, setKeys] = useState<ApiKey[]>([]);
  const [newKey, setNewKey] = useState<NewlyCreatedKey | null>(null);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [revoking, setRevoking] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmRevoke, setConfirmRevoke] = useState<string | null>(null);

  useEffect(() => {
    console.log("🔑 DeveloperPage mount:", { orgId, memberships });
    fetchKeys();
  }, [orgId]);

  const fetchKeys = async () => {
    try {
      const res = await axiosInstance.get("/api-keys/developer/api-keys", {
        headers: { "x-org-id": orgId },
      });
      setKeys(res.data.keys ?? []);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load API keys");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    if (!orgId) return;
    setCreating(true);
    setError(null);
    try {
      const res = await axiosInstance.post(
        "/api-keys/developer/api-keys",
        {},
        { headers: { "x-org-id": orgId } },
      );
      const created: NewlyCreatedKey = {
        id: res.data.id,
        rawKey: res.data.apiKey,
        createdAt: res.data.createdAt,
        lastUsedAt: null,
        revokedAt: null,
      };
      setNewKey(created);
      setKeys((prev) => [created, ...prev]);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to create API key");
    } finally {
      setCreating(false);
    }
  };

  const handleRevoke = async (keyId: string) => {
    if (!orgId) return;
    setRevoking(keyId);
    try {
      await axiosInstance.delete(`/api-keys/developer/api-keys/${keyId}`, {
        headers: { "x-org-id": orgId },
      });
      setKeys((prev) =>
        prev.map((k) =>
          k.id === keyId ? { ...k, revokedAt: new Date().toISOString() } : k,
        ),
      );
      if (newKey?.id === keyId) setNewKey(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to revoke API key");
    } finally {
      setRevoking(null);
      setConfirmRevoke(null);
    }
  };

  const handleCopy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const maskKey = (id: string) => `tn_${"•".repeat(12)}${id.slice(-4)}`;
  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  const activeKeys = keys.filter((k) => !k.revokedAt);
  const revokedKeys = keys.filter((k) => k.revokedAt);

  return (
    <div className="space-y-10 px-4 sm:px-0 max-w-5xl mx-auto pb-20">
      {/* Header: Responsive stack */}
      <header className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            API Keys
          </h1>
          <p className="text-sm sm:text-base text-neutral-500">
            Use these keys to authenticate your server-side integration.
          </p>
        </div>
        <button
          onClick={handleCreate}
          disabled={creating}
          className="w-full sm:w-auto bg-emerald-600 text-black cursor-pointer px-4 py-2.5 rounded-lg font-medium text-sm flex justify-center items-center gap-2 disabled:opacity-50 transition-all"
        >
          <Plus className="w-4 h-4" />
          {creating ? "Generating..." : "Generate Secret Key"}
        </button>
      </header>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-sm wrap-break-word">
          {error}
        </div>
      )}

      {/* Newly created key banner: Responsive padding and font size */}
      {newKey && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4 sm:p-5 space-y-3">
          <div className="flex items-start gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
            <p className="text-emerald-400 font-medium text-xs sm:text-sm">
              New API key generated — copy it now. It won't be shown again.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-black/40 rounded-xl px-3 sm:px-4 py-3 font-mono text-xs sm:text-sm text-white overflow-hidden">
            <span className="flex-1 break-all select-all">{newKey.rawKey}</span>
            <button
              onClick={() => handleCopy(newKey.rawKey)}
              className="shrink-0 p-1 text-neutral-400 hover:text-white transition-colors"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-500" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      )}

      {/* Active keys: Responsive grid/layout */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-600">
          Active Keys
        </h3>
        {loading ? (
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="h-24 sm:h-20 bg-neutral-900/40 border border-neutral-800 rounded-2xl animate-pulse"
              />
            ))}
          </div>
        ) : activeKeys.length === 0 ? (
          <div className="text-center py-12 sm:py-16 border border-dashed border-neutral-800 rounded-2xl">
            <Key className="w-8 h-8 text-neutral-700 mx-auto mb-3" />
            <p className="text-neutral-500 text-sm">No active API keys.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {activeKeys.map((k) => {
              const isNew = newKey?.id === k.id;
              return (
                <div
                  key={k.id}
                  className="p-4 sm:p-6 bg-neutral-900/20 border border-neutral-800 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 sm:p-3 bg-black rounded-xl border border-neutral-800 text-emerald-500 shrink-0">
                      <Key className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-white text-sm">
                          {isNew ? "New key" : "Secret key"}
                        </h4>
                        {isNew && (
                          <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-medium">
                            Just created
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1">
                        <code className="text-[11px] sm:text-xs text-neutral-500 font-mono">
                          {maskKey(k.id)}
                        </code>
                        {k.lastUsedAt && (
                          <span className="text-[10px] text-neutral-600 shrink-0">
                            · Last used {formatDate(k.lastUsedAt)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 border-t border-neutral-800/50 pt-4 sm:border-0 sm:pt-0">
                    <div className="sm:text-right">
                      <p className="text-[9px] text-neutral-600 font-bold uppercase tracking-widest mb-0.5">
                        Created
                      </p>
                      <p className="text-xs sm:text-sm text-neutral-400">
                        {formatDate(k.createdAt)}
                      </p>
                    </div>

                    {confirmRevoke === k.id ? (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleRevoke(k.id)}
                          className="text-[11px] bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1.5 rounded-lg font-medium"
                        >
                          {revoking === k.id ? "..." : "Revoke"}
                        </button>
                        <button
                          onClick={() => setConfirmRevoke(null)}
                          className="text-[11px] text-neutral-500 hover:text-white px-2 py-1.5"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setConfirmRevoke(k.id)}
                        className="sm:opacity-0 sm:group-hover:opacity-100 transition-opacity p-2 bg-red-500/5 sm:bg-transparent rounded-lg text-neutral-500 hover:text-red-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Revoked keys Section: Similar logic */}
      {revokedKeys.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-600">
            Revoked Keys
          </h3>
          <div className="grid gap-3">
            {revokedKeys.map((k) => (
              <div
                key={k.id}
                className="p-4 bg-neutral-900/10 border border-neutral-800/50 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 opacity-50"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-black rounded-xl border border-neutral-800 text-neutral-600 shrink-0">
                    <Key className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-neutral-500 text-sm">
                      Revoked key
                    </h4>
                    <code className="text-[11px] text-neutral-700 font-mono truncate block">
                      {maskKey(k.id)}
                    </code>
                  </div>
                </div>
                <div className="flex justify-between sm:block sm:text-right border-t border-neutral-800/20 pt-3 sm:border-0 sm:pt-0">
                  <p className="text-[9px] text-neutral-700 font-bold uppercase tracking-widest mb-0.5">
                    Revoked
                  </p>
                  <p className="text-xs text-neutral-600">
                    {k.revokedAt ? formatDate(k.revokedAt) : "—"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Usage card: Ensures long code blocks don't overflow */}
      <div className="border border-neutral-800/50 rounded-2xl p-5 space-y-2 bg-neutral-900/5">
        <h3 className="text-sm font-bold text-neutral-300">Usage</h3>
        <p className="text-xs text-neutral-500">
          Pass your API key in the{" "}
          <code className="text-emerald-400">x-api-key</code> header.
        </p>
        <div className="bg-black rounded-xl px-4 py-3 font-mono text-[11px] sm:text-xs text-neutral-400 flex items-center justify-between gap-4 mt-2 overflow-hidden">
          <span className="truncate">x-api-key: tn_your_key_here</span>
          <button
            onClick={() => handleCopy("x-api-key: tn_your_key_here")}
            className="shrink-0 p-1 text-neutral-600 hover:text-white transition-colors"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
