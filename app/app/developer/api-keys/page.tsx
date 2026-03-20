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
    if (!orgId) {
      console.log("❌ No orgId — skipping fetch. memberships:", memberships);
      return;
    }
    console.log("📡 Fetching keys for orgId:", orgId);
    try {
      const res = await axiosInstance.get("/api-keys/developer/api-keys", {
        headers: { "x-org-id": orgId },
      });
      console.log("✅ Keys response:", res.data);
      setKeys(res.data.keys ?? []);
    } catch (err: any) {
      console.error("❌ Fetch keys error:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Failed to load API keys");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!orgId) {
      setLoading(false); // ← stop the skeleton
      return;
    }
    fetchKeys(); //
  }, [orgId]);

  const handleCreate = async () => {
    console.log("🔑 Creating key for orgId:", orgId);
    if (!orgId) {
      console.log("❌ No orgId — cannot create key");
      return;
    }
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
    setError(null);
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

  const maskKey = (id: string) => `tn_${"•".repeat(20)}${id.slice(-6)}`;

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  const activeKeys = keys.filter((k) => !k.revokedAt);
  const revokedKeys = keys.filter((k) => k.revokedAt);

  return (
    <div className="space-y-10">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">API Keys</h1>
          <p className="text-neutral-500 mt-1">
            Use these keys to authenticate your server-side integration.
          </p>
        </div>
        <button
          onClick={handleCreate}
          disabled={creating}
          className="bg-emerald-600 text-black cursor-pointer px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <Plus className="w-4 h-4" />
          {creating ? "Generating..." : "Generate Secret Key"}
        </button>
      </header>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-sm">
          {error}
        </div>
      )}

      {/* Newly created key banner */}
      {newKey && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <p className="text-emerald-400 font-medium text-sm">
              New API key generated — copy it now. It won't be shown again.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-black/40 rounded-xl px-4 py-3 font-mono text-sm text-white">
            <span className="flex-1 break-all">{newKey.rawKey}</span>
            <button
              onClick={() => handleCopy(newKey.rawKey)}
              className="shrink-0 text-neutral-400 hover:text-white transition-colors"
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

      {/* Active keys */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="h-20 bg-neutral-900/40 border border-neutral-800 rounded-2xl animate-pulse"
            />
          ))}
        </div>
      ) : activeKeys.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-neutral-800 rounded-2xl">
          <Key className="w-8 h-8 text-neutral-700 mx-auto mb-3" />
          <p className="text-neutral-500 text-sm">No active API keys.</p>
          <p className="text-neutral-600 text-xs mt-1">
            Generate one to start integrating.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {activeKeys.map((k) => {
            const isNew = newKey?.id === k.id;
            return (
              <div
                key={k.id}
                className="p-6 bg-neutral-900/20 border border-neutral-800 rounded-2xl flex items-center justify-between group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-black rounded-xl border border-neutral-800 text-emerald-500">
                    <Key className="w-5 h-5" />
                  </div>
                  <div>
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
                    <div className="flex items-center gap-2 mt-1">
                      <code className="text-xs text-neutral-500 font-mono">
                        {maskKey(k.id)}
                      </code>
                      {k.lastUsedAt && (
                        <span className="text-[10px] text-neutral-600">
                          · Last used {formatDate(k.lastUsedAt)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-[10px] text-neutral-600 font-bold uppercase tracking-widest mb-1">
                      Created
                    </p>
                    <p className="text-sm text-neutral-400">
                      {formatDate(k.createdAt)}
                    </p>
                  </div>

                  {confirmRevoke === k.id ? (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-neutral-400">Revoke?</span>
                      <button
                        onClick={() => handleRevoke(k.id)}
                        disabled={revoking === k.id}
                        className="text-xs bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1.5 rounded-lg hover:bg-red-500/30 transition-all disabled:opacity-50"
                      >
                        {revoking === k.id ? "Revoking..." : "Yes, revoke"}
                      </button>
                      <button
                        onClick={() => setConfirmRevoke(null)}
                        className="text-xs text-neutral-500 hover:text-white px-2 py-1.5"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmRevoke(k.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer p-2 hover:bg-red-500/10 rounded-lg text-neutral-600 hover:text-red-400"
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

      {/* Revoked keys */}
      {revokedKeys.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-600">
            Revoked Keys
          </h3>
          <div className="grid gap-3">
            {revokedKeys.map((k) => (
              <div
                key={k.id}
                className="p-5 bg-neutral-900/10 border border-neutral-800/50 rounded-2xl flex items-center justify-between opacity-50"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-black rounded-xl border border-neutral-800 text-neutral-600">
                    <Key className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-500 text-sm">
                      Revoked key
                    </h4>
                    <code className="text-xs text-neutral-700 font-mono">
                      {maskKey(k.id)}
                    </code>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-neutral-700 font-bold uppercase tracking-widest mb-1">
                    Revoked
                  </p>
                  <p className="text-sm text-neutral-600">
                    {k.revokedAt ? formatDate(k.revokedAt) : "—"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="border border-neutral-800/50 rounded-2xl p-5 space-y-2">
        <h3 className="text-sm font-bold text-neutral-300">Usage</h3>
        <p className="text-xs text-neutral-500">
          Pass your API key in the{" "}
          <code className="text-emerald-400">x-api-key</code> header on every
          request.
        </p>
        <div className="bg-black rounded-xl px-4 py-3 font-mono text-xs text-neutral-400 flex items-center justify-between gap-4 mt-2">
          <span>x-api-key: tn_your_key_here</span>
          <button
            onClick={() => handleCopy("x-api-key: tn_your_key_here")}
            className="shrink-0 text-neutral-600 hover:text-white cursor-pointer transition-colors"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
