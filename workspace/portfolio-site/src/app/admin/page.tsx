"use client";

import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type RequestItem = {
  id: number;
  title: string | null;
  email: string | null;
  request_type: string;
  message: string | null;
  state: string;
  created_at: string;
  latest_comment?: string | null;
  comment_count?: number;
};

type PortfolioConfig = Record<string, unknown>;

const TOKEN_KEY = "portfolio-admin-token";

function authHeaders(token: string) {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export default function AdminPage() {
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginOk, setLoginOk] = useState("");
  const [requests, setRequests] = useState<RequestItem[]>([]);
  const [configText, setConfigText] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(TOKEN_KEY) || "";
    setToken(saved);
  }, []);

  async function login() {
    setLoginError("");
    setLoginOk("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    if (!res.ok) {
      setLoginError(data.error || "Login failed");
      return;
    }
    window.localStorage.setItem(TOKEN_KEY, data.token);
    setToken(data.token);
    setLoginOk("Logged in.");
  }

  async function loadAdminData(currentToken: string) {
    setLoading(true);
    try {
      const [overviewRes, configRes] = await Promise.all([
        fetch("/api/admin/overview", { headers: authHeaders(currentToken) }),
        fetch("/api/portfolio-config"),
      ]);
      const overviewData = await overviewRes.json();
      const configData = await configRes.json();

      if (!overviewRes.ok) {
        throw new Error(overviewData.error || "Failed to load admin overview");
      }

      setRequests(overviewData.changeRequests || []);
      setConfigText(JSON.stringify(configData.config || {}, null, 2));
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : "Failed to load admin data");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) {
      void loadAdminData(token);
    }
  }, [token]);

  async function saveConfig() {
    setSaveMessage("");
    try {
      const parsed = JSON.parse(configText) as PortfolioConfig;
      const res = await fetch("/api/admin/portfolio-config", {
        method: "POST",
        headers: authHeaders(token),
        body: JSON.stringify({ config: parsed }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save config");
      setConfigText(JSON.stringify(data.config || parsed, null, 2));
      setSaveMessage("Saved portfolio config.");
    } catch (error) {
      setSaveMessage(error instanceof Error ? error.message : "Save failed");
    }
  }

  async function updateRequestState(id: number, state: string) {
    const res = await fetch(`/api/admin/change-requests/${id}/state`, {
      method: "POST",
      headers: authHeaders(token),
      body: JSON.stringify({ state }),
    });
    const data = await res.json();
    if (!res.ok) {
      setSaveMessage(data.error || "State update failed");
      return;
    }
    await loadAdminData(token);
  }

  const grouped = useMemo(() => requests.slice(0, 20), [requests]);

  return (
    <main className="min-h-screen bg-background">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10 md:px-10 lg:px-12">
        <header className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">Portfolio admin</p>
          <h1 className="text-4xl font-semibold tracking-tight">Manage portfolio content and requests</h1>
        </header>

        {!token ? (
          <Card className="max-w-md border-border/70">
            <CardHeader>
              <CardTitle>Admin login</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Admin password"
              />
              <Button type="button" onClick={login}>Log in</Button>
              {loginError ? <p className="text-sm text-red-500">{loginError}</p> : null}
              {loginOk ? <p className="text-sm text-green-600">{loginOk}</p> : null}
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <div className="space-y-6">
              <Card className="border-border/70">
                <CardHeader>
                  <CardTitle>Requests</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {loading ? <p className="text-sm text-muted-foreground">Loading…</p> : null}
                  {grouped.map((request) => (
                    <div key={request.id} className="rounded-lg border border-border p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-medium">{request.title || "Untitled request"}</p>
                          <p className="text-sm text-muted-foreground">{request.email || "No email"}</p>
                        </div>
                        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{request.state}</span>
                      </div>
                      <p className="mt-3 text-sm text-muted-foreground">{request.latest_comment || request.message}</p>
                      <div className="mt-3 flex gap-2">
                        <Button type="button" variant="outline" onClick={() => updateRequestState(request.id, "opened")}>Open</Button>
                        <Button type="button" variant="outline" onClick={() => updateRequestState(request.id, "closed")}>Close</Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card className="border-border/70">
              <CardHeader>
                <CardTitle>Portfolio config JSON</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea value={configText} onChange={(event) => setConfigText(event.target.value)} className="min-h-[32rem] font-mono text-xs" />
                <div className="flex items-center gap-3">
                  <Button type="button" onClick={saveConfig}>Save config</Button>
                  <Button type="button" variant="outline" onClick={() => loadAdminData(token)}>Refresh</Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => {
                      window.localStorage.removeItem(TOKEN_KEY);
                      setToken("");
                    }}
                  >
                    Log out
                  </Button>
                </div>
                {saveMessage ? <p className="text-sm text-muted-foreground">{saveMessage}</p> : null}
              </CardContent>
            </Card>
          </div>
        )}
      </section>
    </main>
  );
}
