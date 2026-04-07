"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CheckCircle2, Circle, Clock3, MoreHorizontal, Search, XCircle } from "lucide-react";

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

type RequestComment = {
  id: number;
  author_type: string;
  body: string;
  created_at: string;
};

type RequestDetail = {
  request: RequestItem & {
    image_path?: string | null;
  };
  comments: RequestComment[];
};

type ImageSlot = {
  url?: string;
  alt?: string;
};

type PortfolioConfig = {
  templateId?: string;
  theme?: { paletteId?: string };
  hero?: { image?: ImageSlot };
  profile?: { avatar?: ImageSlot };
  about?: { image?: ImageSlot };
  brand?: { logo?: ImageSlot };
};

type InquiryItem = {
  id: number;
  name: string | null;
  email: string;
  notes: string | null;
  created_at: string;
};

type AssetItem = {
  id: number;
  filename: string;
  original_name: string;
  mime_type: string | null;
  size_bytes: number | null;
  public_url: string;
  label: string | null;
  tags: string | null;
  notes: string | null;
  created_at: string;
};

const TOKEN_KEY = "portfolio-admin-token";

const templateOptions = [
  {
    id: "classic",
    label: "Classic",
    description: "Balanced hero and card-based sections for a straightforward portfolio.",
  },
  {
    id: "editorial",
    label: "Editorial",
    description: "More presentation-driven with stronger hierarchy and longer-form storytelling.",
  },
  {
    id: "portrait_showcase",
    label: "Portrait showcase",
    description: "Editorial portrait hero with side rails, metrics, and a stronger personal-brand feel.",
  },
  {
    id: "editorial_grid",
    label: "Editorial grid",
    description: "Image-heavy case-study layout with modular project cards and a sharper editorial rhythm.",
  },
  {
    id: "cinematic_residence",
    label: "Cinematic residence",
    description: "Large hero media, restrained luxury pacing, and a reveal-led headline for a more atmospheric presentation.",
  },
  {
    id: "service_studio",
    label: "Service studio",
    description: "Business-forward layout with stronger services, trust signals, and clear contact conversion.",
  },
] as const;

const paletteOptions = [
  {
    id: "paper_ink",
    label: "Paper ink",
    description: "Warm editorial neutrals with dark ink contrast for a polished portfolio feel.",
    swatches: ["#f5f2eb", "#faf9f6", "#ffffff", "#111111"],
  },
  {
    id: "charcoal_editorial",
    label: "Charcoal editorial",
    description: "Dark gallery-style contrast that makes project imagery and typography feel more dramatic.",
    swatches: ["#121212", "#1f1f1f", "#f2f0ea", "#7a7a7a"],
  },
  {
    id: "sage_studio",
    label: "Sage studio",
    description: "Soft green-gray surfaces for a quieter, more crafted studio presentation.",
    swatches: ["#edf2ee", "#ffffff", "#27362d", "#cfd9d0"],
  },
  {
    id: "sand_mono",
    label: "Sand mono",
    description: "Muted paper and sand tones for a softer monochrome direction without going flat.",
    swatches: ["#f3ede2", "#fbf8f1", "#3d3125", "#dfd3bf"],
  },
] as const;

function formatSelectionLabel(value: string) {
  return value
    .split("_")
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");
}

function formatDate(value: string) {
  const date = new Date(value.replace(" ", "T") + "Z");
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
}

function authHeaders(token: string) {
  return {
    "Content-Type": "application/json",
    "x-admin-token": token,
  };
}

function stateIcon(state: string) {
  if (state === "closed") return <CheckCircle2 className="h-4 w-4" />;
  if (state === "opened") return <Clock3 className="h-4 w-4" />;
  return <Circle className="h-4 w-4" />;
}

function stateClasses(state: string) {
  if (state === "closed") return "border-emerald-500/20 bg-emerald-50 text-emerald-700";
  if (state === "opened") return "border-blue-500/20 bg-blue-50 text-blue-700";
  return "border-amber-500/20 bg-amber-50 text-amber-700";
}

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loginOk, setLoginOk] = useState("");
  const [requests, setRequests] = useState<RequestItem[]>([]);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [assets, setAssets] = useState<AssetItem[]>([]);
  const [currentTemplate, setCurrentTemplate] = useState("unknown");
  const [currentPalette, setCurrentPalette] = useState("paper_ink");
  const [selectedTemplate, setSelectedTemplate] = useState("classic");
  const [selectedPalette, setSelectedPalette] = useState("paper_ink");
  const [templateRequestNote, setTemplateRequestNote] = useState("");
  const [activeMenuId, setActiveMenuId] = useState<number | null>(null);
  const [menuPosition, setMenuPosition] = useState<{ top: number; left: number } | null>(null);
  const [selectedRequestId, setSelectedRequestId] = useState<number | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<RequestDetail | null>(null);
  const [selectedInquiry, setSelectedInquiry] = useState<InquiryItem | null>(null);
  const [commentBody, setCommentBody] = useState("");
  const [configText, setConfigText] = useState("");
  const [showAdvancedConfig, setShowAdvancedConfig] = useState(false);
  const [activeTab, setActiveTab] = useState<"requests" | "inquiries" | "assets">("requests");
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "opened" | "closed">("all");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [assetLabel, setAssetLabel] = useState("");
  const [assetTags, setAssetTags] = useState("");
  const [assetNotes, setAssetNotes] = useState("");
  const [assetFiles, setAssetFiles] = useState<File[]>([]);
  const [editingAssetId, setEditingAssetId] = useState<number | null>(null);
  const [editingAssetLabel, setEditingAssetLabel] = useState("");
  const [editingAssetTags, setEditingAssetTags] = useState("");
  const [editingAssetNotes, setEditingAssetNotes] = useState("");

  const loadCurrentTemplate = useCallback(async () => {
    const res = await fetch("/api/portfolio-config");
    const data = (await res.json()) as { config?: PortfolioConfig };
    const templateId = data.config?.templateId || "classic";
    const paletteId = data.config?.theme?.paletteId || "paper_ink";
    setCurrentTemplate(templateId);
    setCurrentPalette(paletteId);
    setSelectedTemplate((current) => current || templateId);
    setSelectedPalette((current) => current || paletteId);
    setConfigText(JSON.stringify(data.config || {}, null, 2));
  }, []);

  const loadRequests = useCallback(async () => {
    if (!token) throw new Error("Unauthorized");

    const res = await fetch("/api/admin/change-requests", {
      headers: authHeaders(token),
    });
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Failed to load requests");
    }

    setRequests(data.requests || []);
  }, [token]);

  const loadInquiries = useCallback(async () => {
    if (!token) throw new Error("Unauthorized");

    const res = await fetch("/api/admin/inquiries", {
      headers: authHeaders(token),
    });
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Failed to load inquiries");
    }

    setInquiries(data.inquiries || []);
  }, [token]);

  const loadAssets = useCallback(async () => {
    if (!token) throw new Error("Unauthorized");

    const res = await fetch("/api/admin/assets", {
      headers: { "x-admin-token": token },
    });
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Failed to load assets");
    }

    setAssets(data.assets || []);
  }, [token]);

  const loadAdminData = useCallback(async () => {
    setLoading(true);
    setFeedback("");

    try {
      await Promise.all([loadCurrentTemplate(), loadRequests(), loadInquiries(), loadAssets()]);
      setIsAuthenticated(true);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to load admin data";
      setFeedback(message);
      if (/unauthorized/i.test(message)) {
        setIsAuthenticated(false);
      }
    } finally {
      setLoading(false);
    }
  }, [loadAssets, loadCurrentTemplate, loadInquiries, loadRequests]);

  const loadRequestDetail = useCallback(async (requestId: number) => {
    if (!token) throw new Error("Unauthorized");

    const res = await fetch(`/api/admin/change-requests/${requestId}`, {
      headers: authHeaders(token),
    });
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Failed to load request detail");
    }

    setSelectedRequestId(requestId);
    setSelectedRequest(data);
    setCommentBody("");
  }, [token]);

  useEffect(() => {
    const saved = window.localStorage.getItem(TOKEN_KEY) || "";
    if (saved) {
      setToken(saved);
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (token) {
      void loadAdminData();
    }
  }, [loadAdminData, token]);

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const matchesState = statusFilter === "all" ? true : request.state === statusFilter;
      const haystack = [
        request.title || "",
        request.email || "",
        request.latest_comment || "",
        request.message || "",
        request.request_type || "",
      ].join(" ").toLowerCase();
      const matchesQuery = query.trim() ? haystack.includes(query.trim().toLowerCase()) : true;
      return matchesState && matchesQuery;
    });
  }, [query, requests, statusFilter]);

  const filteredInquiries = useMemo(() => {
    return inquiries.filter((inquiry) => {
      const haystack = [
        inquiry.name || "",
        inquiry.email || "",
        inquiry.notes || "",
      ].join(" ").toLowerCase();
      return query.trim() ? haystack.includes(query.trim().toLowerCase()) : true;
    });
  }, [inquiries, query]);

  useEffect(() => {
    function closeMenu() {
      setActiveMenuId(null);
      setMenuPosition(null);
    }

    function handleWindowChange() {
      if (activeMenuId !== null) {
        closeMenu();
      }
    }

    window.addEventListener("resize", handleWindowChange);
    window.addEventListener("scroll", handleWindowChange, true);

    return () => {
      window.removeEventListener("resize", handleWindowChange);
      window.removeEventListener("scroll", handleWindowChange, true);
    };
  }, [activeMenuId]);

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
    setIsAuthenticated(true);
  }

  async function updateRequestState(requestId: number, state: "pending" | "opened" | "closed") {
    const res = await fetch(`/api/admin/change-requests/${requestId}/state`, {
      method: "POST",
      headers: authHeaders(token),
      body: JSON.stringify({ state }),
    });
    const data = await res.json();

    if (!res.ok) {
      setFeedback(data.error || "State update failed");
      return;
    }

    setActiveMenuId(null);
    setFeedback(`Request moved to ${state}.`);
    await loadAdminData();

    if (selectedRequestId === requestId) {
      await loadRequestDetail(requestId);
    }
  }

  async function addComment() {
    if (!selectedRequestId || !commentBody.trim()) return;

    const res = await fetch(`/api/admin/change-requests/${selectedRequestId}/comments`, {
      method: "POST",
      headers: authHeaders(token),
      body: JSON.stringify({ body: commentBody.trim(), authorType: "admin" }),
    });
    const data = await res.json();

    if (!res.ok) {
      setFeedback(data.error || "Comment failed");
      return;
    }

    setCommentBody("");
    setFeedback("Comment added.");
    await loadAdminData();
    await loadRequestDetail(selectedRequestId);
  }

  function prefillTemplateRequest(templateId: string) {
    const prettyTemplate = formatSelectionLabel(templateId);
    const suggested = `Template direction: ${prettyTemplate}\n\nWhat should change:\n- \n\nWhat should stay the same:\n- `;
    setSelectedTemplate(templateId);
    setTemplateRequestNote((current) => current.trim() ? current : suggested);
    setFeedback(`${prettyTemplate} template idea added to the request draft.`);
  }

  function prefillPaletteRequest(paletteId: string) {
    const prettyPalette = formatSelectionLabel(paletteId);
    const suggested = `Palette direction: ${prettyPalette}\n\nVisual intent:\n- \n\nWhat should stay the same:\n- `;
    setSelectedPalette(paletteId);
    setTemplateRequestNote((current) => current.trim() ? `${current.trim()}\n\n${suggested}` : suggested);
    setFeedback(`${prettyPalette} palette idea added to the request draft.`);
  }

  async function createGeneralChangeRequest() {
    const note = templateRequestNote.trim();
    if (!note) {
      setFeedback("Add some request details first.");
      return;
    }

    const prettyTemplate = formatSelectionLabel(selectedTemplate);
    const prettyPalette = formatSelectionLabel(selectedPalette);
    const mentionsTemplate = note.toLowerCase().includes("template");
    const mentionsPalette = note.toLowerCase().includes("palette");
    const title = mentionsTemplate
      ? `Review ${prettyTemplate} template direction`
      : mentionsPalette
        ? `Review ${prettyPalette} palette direction`
      : "Portfolio content or design change request";

    const res = await fetch("/api/admin/change-requests", {
      method: "POST",
      headers: authHeaders(token),
      body: JSON.stringify({
        requestType: "general_change",
        title,
        message: note,
      }),
    });
    const data = await res.json();

    if (!res.ok) {
      setFeedback(data.error || "Change request failed");
      return;
    }

    setTemplateRequestNote("");
    setFeedback("Change request created.");
    await loadAdminData();
    if (data.requestId) {
      await loadRequestDetail(data.requestId);
    }
  }

  async function saveConfig() {
    try {
      const parsed = JSON.parse(configText) as Record<string, unknown>;
      const res = await fetch("/api/admin/portfolio-config", {
        method: "POST",
        headers: authHeaders(token),
        body: JSON.stringify({ config: parsed }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to save config");
      }

      setFeedback("Advanced config saved.");
      await loadAdminData();
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "Save failed");
    }
  }

  async function uploadAsset() {
    if (!assetFiles.length) {
      setFeedback("Choose at least one file to upload.");
      return;
    }

    const formData = new FormData();
    for (const file of assetFiles) {
      formData.append("file", file);
    }
    formData.append("label", assetLabel);
    formData.append("tags", assetTags);
    formData.append("notes", assetNotes);

    const res = await fetch("/api/admin/assets/upload", {
      method: "POST",
      headers: { "x-admin-token": token },
      body: formData,
    });
    const data = await res.json();

    if (!res.ok) {
      setFeedback(data.error || "Asset upload failed");
      return;
    }

    setAssetFiles([]);
    setAssetLabel("");
    setAssetTags("");
    setAssetNotes("");
    const input = document.getElementById("asset-file-input") as HTMLInputElement | null;
    if (input) input.value = "";
    setFeedback("Asset uploaded.");
    await loadAssets();
  }

  async function assignAssetToSlot(slot: "hero" | "avatar" | "about" | "logo", asset: AssetItem) {
    try {
      const res = await fetch("/api/portfolio-config");
      const data = (await res.json()) as { config?: PortfolioConfig };
      const config = data.config || {};

      if (!config.hero) config.hero = {};
      if (!config.profile) config.profile = {};
      if (!config.about) config.about = {};
      if (!config.brand) config.brand = {};

      const imageValue = {
        url: asset.public_url,
        alt: asset.label || asset.original_name,
      };

      if (slot === "hero") config.hero.image = imageValue;
      if (slot === "avatar") config.profile.avatar = imageValue;
      if (slot === "about") config.about.image = imageValue;
      if (slot === "logo") config.brand.logo = imageValue;

      const saveRes = await fetch("/api/admin/portfolio-config", {
        method: "POST",
        headers: authHeaders(token),
        body: JSON.stringify({ config }),
      });
      const saveData = await saveRes.json();

      if (!saveRes.ok) {
        throw new Error(saveData.error || "Failed to assign asset");
      }

      setFeedback(`Assigned ${asset.label || asset.original_name} to ${slot} image.`);
      await loadCurrentTemplate();
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "Failed to assign asset");
    }
  }

  function startEditingAsset(asset: AssetItem) {
    setEditingAssetId(asset.id);
    setEditingAssetLabel(asset.label || "");
    setEditingAssetTags(asset.tags || "");
    setEditingAssetNotes(asset.notes || "");
  }

  function referenceAssetInRequest(asset: AssetItem) {
    const reference = [
      "Referenced asset:",
      `- asset_id: ${asset.id}`,
      `- label: ${asset.label || asset.original_name}`,
      `- tags: ${asset.tags || ""}`,
      `- url: ${asset.public_url}`,
      asset.notes ? `- notes: ${asset.notes}` : "",
    ].filter(Boolean).join("\n");

    setTemplateRequestNote((current) => {
      if (current.includes(`asset_id: ${asset.id}`)) return current;
      return current.trim() ? `${current.trim()}\n\n${reference}` : reference;
    });
    setActiveTab("requests");
    setFeedback(`Added asset reference for ${asset.label || asset.original_name} to the request draft.`);
  }

  async function saveAssetMetadata(assetId: number) {
    const res = await fetch(`/api/admin/assets/${assetId}`, {
      method: "POST",
      headers: authHeaders(token),
      body: JSON.stringify({
        label: editingAssetLabel,
        tags: editingAssetTags,
        notes: editingAssetNotes,
      }),
    });
    const data = await res.json();

    if (!res.ok) {
      setFeedback(data.error || "Asset update failed");
      return;
    }

    setEditingAssetId(null);
    setFeedback("Asset metadata updated.");
    await loadAssets();
  }

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f5f2eb_0%,#faf9f6_35%,#ffffff_100%)]">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-8 md:px-10 lg:px-12">
        <header className="flex flex-col gap-4 rounded-[2rem] border border-black/10 bg-white/85 px-6 py-6 shadow-sm backdrop-blur sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500">Portfolio admin</p>
            <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl">Change request board</h1>
            <p className="max-w-2xl text-sm leading-6 text-neutral-600">
              Requests drive the site. Common actions can create canned requests, and the request list acts as the operational queue.
            </p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-neutral-950 px-4 py-3 text-sm text-white">
            Current template: <span className="font-semibold">{formatSelectionLabel(currentTemplate)}</span>
            <br />
            Current palette: <span className="font-semibold">{formatSelectionLabel(currentPalette)}</span>
          </div>
        </header>

        {!isAuthenticated ? (
          <Card className="mx-auto w-full max-w-md border-black/10 bg-white/90 shadow-sm">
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
              {loginError ? <p className="text-sm text-red-600">{loginError}</p> : null}
              {loginOk ? <p className="text-sm text-green-700">{loginOk}</p> : null}
              {feedback ? <p className="text-sm text-neutral-600">{feedback}</p> : null}
            </CardContent>
          </Card>
        ) : (
          <>
            <Card className="overflow-visible border-black/10 bg-white/90 shadow-sm">
              <CardHeader>
                <CardTitle>Quick actions</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
                <div className="space-y-5">
                  <div>
                    <p className="text-sm font-medium text-neutral-900">Templates</p>
                    <p className="mt-1 text-sm leading-6 text-neutral-600">
                      Choose a layout direction and create a tracked request instead of changing the site directly.
                    </p>
                    <div className="mt-3 grid gap-3 md:grid-cols-2">
                      {templateOptions.map((template) => (
                        <button
                          key={template.id}
                          type="button"
                          onClick={() => prefillTemplateRequest(template.id)}
                          className={`rounded-2xl border p-4 text-left transition ${
                            selectedTemplate === template.id
                              ? "border-neutral-950 bg-neutral-950 text-white"
                              : "border-black/10 bg-neutral-50 text-neutral-900 hover:bg-neutral-100"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-medium">{template.label}</span>
                            {currentTemplate === template.id ? (
                              <span className="rounded-full border border-emerald-500/30 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-emerald-600">
                                current
                              </span>
                            ) : null}
                          </div>
                          <p className={`mt-2 text-sm leading-6 ${selectedTemplate === template.id ? "text-neutral-200" : "text-neutral-600"}`}>
                            {template.description}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-neutral-900">Palettes</p>
                    <p className="mt-1 text-sm leading-6 text-neutral-600">
                      Use curated color systems so a palette change stays legible for the agent and predictable for the site.
                    </p>
                    <div className="mt-3 grid gap-3 md:grid-cols-2">
                      {paletteOptions.map((palette) => (
                        <button
                          key={palette.id}
                          type="button"
                          onClick={() => prefillPaletteRequest(palette.id)}
                          className={`rounded-2xl border p-4 text-left transition ${
                            selectedPalette === palette.id
                              ? "border-neutral-950 bg-neutral-950 text-white"
                              : "border-black/10 bg-neutral-50 text-neutral-900 hover:bg-neutral-100"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-medium">{palette.label}</span>
                            {currentPalette === palette.id ? (
                              <span className="rounded-full border border-emerald-500/30 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-emerald-600">
                                current
                              </span>
                            ) : null}
                          </div>
                          <div className="mt-3 flex gap-2">
                            {palette.swatches.map((swatch) => (
                              <span
                                key={`${palette.id}-${swatch}`}
                                className="h-4 w-4 rounded-full border border-black/10"
                                style={{ backgroundColor: swatch }}
                              />
                            ))}
                          </div>
                          <p className={`mt-3 text-sm leading-6 ${selectedPalette === palette.id ? "text-neutral-200" : "text-neutral-600"}`}>
                            {palette.description}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-black/10 bg-neutral-50 p-4">
                  <p className="text-sm font-medium text-neutral-900">Create a general change request</p>
                  <p className="mt-1 text-sm leading-6 text-neutral-600">
                    Use this for any site change. Clicking a template card above just pre-fills this draft with a starting point.
                  </p>
                  <Textarea
                    value={templateRequestNote}
                    onChange={(event) => setTemplateRequestNote(event.target.value)}
                    className="mt-4 min-h-32"
                    placeholder="Describe the change you want: copy updates, layout ideas, template direction, sections to add, what should stay the same, and anything your agent should handle."
                  />
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Button type="button" onClick={createGeneralChangeRequest}>Create request</Button>
                    <Button type="button" variant="outline" onClick={() => void loadAdminData()}>Refresh</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-black/10 bg-white/90 shadow-sm">
              <CardHeader className="gap-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant={activeTab === "requests" ? "default" : "outline"}
                      onClick={() => setActiveTab("requests")}
                    >
                      Requests
                    </Button>
                    <Button
                      type="button"
                      variant={activeTab === "inquiries" ? "default" : "outline"}
                      onClick={() => setActiveTab("inquiries")}
                    >
                      Inquiries
                    </Button>
                    <Button
                      type="button"
                      variant={activeTab === "assets" ? "default" : "outline"}
                      onClick={() => setActiveTab("assets")}
                    >
                      Assets
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeTab === "requests"
                      ? (["all", "pending", "opened", "closed"] as const).map((state) => (
                          <Button
                            key={state}
                            type="button"
                            variant={statusFilter === state ? "default" : "outline"}
                            onClick={() => setStatusFilter(state)}
                          >
                            {state}
                          </Button>
                        ))
                      : null}
                  </div>
                </div>
                <div className="relative max-w-md">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <Input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="pl-9"
                    placeholder={activeTab === "requests" ? "Filter requests..." : activeTab === "inquiries" ? "Filter inquiries..." : "Filter assets by label, tags, notes..."}
                  />
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-visible rounded-2xl border border-black/10">
                  {activeTab === "requests" ? (
                    <div className="hidden grid-cols-[minmax(0,1.4fr)_160px_120px_56px] gap-4 border-b border-black/10 bg-neutral-50 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 md:grid">
                      <span>Request</span>
                      <span>Type</span>
                      <span>Status</span>
                      <span />
                    </div>
                  ) : activeTab === "inquiries" ? (
                    <div className="hidden grid-cols-[minmax(0,1.4fr)_220px] gap-4 border-b border-black/10 bg-neutral-50 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 md:grid">
                      <span>Inquiry</span>
                      <span>Submitted</span>
                    </div>
                  ) : (
                    <div className="hidden grid-cols-[120px_minmax(0,1fr)_180px] gap-4 border-b border-black/10 bg-neutral-50 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 md:grid">
                      <span>Preview</span>
                      <span>Asset</span>
                      <span>Added</span>
                    </div>
                  )}

                  <div className="divide-y divide-black/10">
                    {loading ? <div className="px-5 py-6 text-sm text-neutral-600">Loading…</div> : null}
                    {activeTab === "requests" ? (
                      <>
                        {!filteredRequests.length && !loading ? (
                          <div className="px-5 py-6 text-sm text-neutral-600">No requests match the current filters.</div>
                        ) : null}

                        {filteredRequests.map((request) => (
                          <div
                            key={request.id}
                            className="grid gap-4 px-5 py-4 md:grid-cols-[minmax(0,1.4fr)_160px_120px_56px] md:items-center"
                          >
                            <button
                              type="button"
                              onClick={() => void loadRequestDetail(request.id)}
                              className="min-w-0 text-left"
                            >
                              <div className="flex items-start gap-3">
                                <div className={`mt-0.5 rounded-full border p-1 ${stateClasses(request.state)}`}>
                                  {stateIcon(request.state)}
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate font-medium text-neutral-950">
                                    {request.title || "Untitled request"}
                                  </p>
                                  <p className="mt-1 text-sm text-neutral-500">
                                    {request.email || "No email"} • {formatDate(request.created_at)}
                                  </p>
                                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-neutral-600">
                                    {request.latest_comment || request.message || "No details yet."}
                                  </p>
                                </div>
                              </div>
                            </button>

                            <div className="text-sm text-neutral-600">{request.request_type}</div>

                            <div>
                              <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] ${stateClasses(request.state)}`}>
                                {stateIcon(request.state)}
                                {request.state}
                              </span>
                            </div>

                            <div className="relative">
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-sm"
                                onClick={(event) => {
                                  const nextId = activeMenuId === request.id ? null : request.id;
                                  if (nextId === null) {
                                    setActiveMenuId(null);
                                    setMenuPosition(null);
                                    return;
                                  }

                                  const rect = event.currentTarget.getBoundingClientRect();
                                  const menuWidth = 176;
                                  const left = Math.min(
                                    rect.right - menuWidth,
                                    window.innerWidth - menuWidth - 16,
                                  );
                                  const top = Math.min(rect.bottom + 8, window.innerHeight - 220);

                                  setActiveMenuId(request.id);
                                  setMenuPosition({
                                    top: Math.max(16, top),
                                    left: Math.max(16, left),
                                  });
                                }}
                                aria-label="Request actions"
                              >
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </>
                    ) : activeTab === "inquiries" ? (
                      <>
                        {!filteredInquiries.length && !loading ? (
                          <div className="px-5 py-6 text-sm text-neutral-600">No inquiries match the current filter.</div>
                        ) : null}

                        {filteredInquiries.map((inquiry) => (
                          <button
                            key={inquiry.id}
                            type="button"
                            onClick={() => setSelectedInquiry(inquiry)}
                            className="grid w-full gap-4 px-5 py-4 text-left transition hover:bg-neutral-50 md:grid-cols-[minmax(0,1.4fr)_220px] md:items-center"
                          >
                            <div className="min-w-0">
                              <p className="truncate font-medium text-neutral-950">
                                {inquiry.name || inquiry.email}
                              </p>
                              <p className="mt-1 text-sm text-neutral-500">{inquiry.email}</p>
                              <p className="mt-2 line-clamp-2 text-sm leading-6 text-neutral-600">
                                {inquiry.notes || "No inquiry details provided."}
                              </p>
                            </div>
                            <div className="text-sm text-neutral-500">{formatDate(inquiry.created_at)}</div>
                          </button>
                        ))}
                      </>
                    ) : (
                      <>
                        <div className="border-b border-black/10 bg-neutral-50/50 px-5 py-5">
                          <div className="grid gap-3 md:grid-cols-[1fr_1fr]">
                            <Input value={assetLabel} onChange={(event) => setAssetLabel(event.target.value)} placeholder="Asset label" />
                            <Input value={assetTags} onChange={(event) => setAssetTags(event.target.value)} placeholder="Tags (comma separated)" />
                          </div>
                          <Textarea value={assetNotes} onChange={(event) => setAssetNotes(event.target.value)} className="mt-3 min-h-24" placeholder="Notes, usage ideas, request context, alt text, etc." />
                          <div className="mt-3 flex flex-wrap items-center gap-3">
                                <Input
                              id="asset-file-input"
                              type="file"
                              multiple
                              onChange={(event) => setAssetFiles(event.target.files ? Array.from(event.target.files) : [])}
                              className="max-w-sm"
                                />
                                <Button type="button" onClick={uploadAsset}>Upload asset(s)</Button>
                          </div>
                        </div>
                        {!assets.filter((asset) => {
                          const haystack = [asset.label || '', asset.tags || '', asset.notes || '', asset.original_name || ''].join(' ').toLowerCase();
                          return query.trim() ? haystack.includes(query.trim().toLowerCase()) : true;
                        }).length && !loading ? (
                          <div className="px-5 py-6 text-sm text-neutral-600">No assets match the current filter.</div>
                        ) : null}
                        {assets.filter((asset) => {
                          const haystack = [asset.label || '', asset.tags || '', asset.notes || '', asset.original_name || ''].join(' ').toLowerCase();
                          return query.trim() ? haystack.includes(query.trim().toLowerCase()) : true;
                        }).map((asset) => (
                          <div key={asset.id} className="grid gap-4 px-5 py-4 md:grid-cols-[120px_minmax(0,1fr)_180px] md:items-start">
                            <div className="overflow-hidden rounded-xl border border-black/10 bg-white">
                              <img src={asset.public_url} alt={asset.label || asset.original_name} className="h-24 w-full object-cover" />
                            </div>
                            <div className="min-w-0">
                              {editingAssetId === asset.id ? (
                                <div className="space-y-3">
                                  <Input value={editingAssetLabel} onChange={(event) => setEditingAssetLabel(event.target.value)} placeholder="Asset label" />
                                  <Input value={editingAssetTags} onChange={(event) => setEditingAssetTags(event.target.value)} placeholder="Tags (comma separated)" />
                                  <Textarea value={editingAssetNotes} onChange={(event) => setEditingAssetNotes(event.target.value)} className="min-h-24" placeholder="Notes, usage ideas, alt text, etc." />
                                  <div className="flex flex-wrap gap-2">
                                    <Button type="button" onClick={() => void saveAssetMetadata(asset.id)}>Save metadata</Button>
                                    <Button type="button" variant="outline" onClick={() => setEditingAssetId(null)}>Cancel</Button>
                                  </div>
                                </div>
                              ) : (
                                <>
                                  <p className="truncate font-medium text-neutral-950">{asset.label || asset.original_name}</p>
                                  <p className="mt-1 text-sm text-neutral-500">{asset.original_name}</p>
                                  <p className="mt-2 text-sm leading-6 text-neutral-600">{asset.tags || 'No tags'}</p>
                                  {asset.notes ? <p className="mt-1 line-clamp-2 text-sm leading-6 text-neutral-500">{asset.notes}</p> : null}
                                  <p className="mt-2 text-xs text-neutral-400">Use this asset in future change requests by referencing its label/tags.</p>
                                  <div className="mt-3 flex flex-wrap gap-2">
                                    <Button type="button" onClick={() => referenceAssetInRequest(asset)}>Reference in request</Button>
                                    <Button type="button" variant="outline" onClick={() => assignAssetToSlot("hero", asset)}>Use for hero</Button>
                                    <Button type="button" variant="outline" onClick={() => assignAssetToSlot("avatar", asset)}>Use as avatar</Button>
                                    <Button type="button" variant="outline" onClick={() => assignAssetToSlot("about", asset)}>Use for about</Button>
                                    <Button type="button" variant="outline" onClick={() => assignAssetToSlot("logo", asset)}>Use as logo</Button>
                                    <Button type="button" variant="outline" onClick={() => startEditingAsset(asset)}>Edit metadata</Button>
                                    <a href={asset.public_url} target="_blank" rel="noreferrer" className="inline-flex h-9 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-white px-3 text-sm font-medium transition hover:bg-neutral-50">Open asset</a>
                                  </div>
                                </>
                              )}
                            </div>
                            <div className="text-sm text-neutral-500">{formatDate(asset.created_at)}</div>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-black/10 bg-white/80 shadow-sm">
              <CardHeader>
                <button
                  type="button"
                  onClick={() => setShowAdvancedConfig((value) => !value)}
                  className="flex w-full items-center justify-between text-left"
                >
                  <div>
                    <CardTitle>Advanced config</CardTitle>
                    <p className="mt-1 text-sm font-normal text-neutral-600">
                      Hidden by default. Only use this when the request workflow is not enough.
                    </p>
                  </div>
                  <span className="text-sm text-neutral-500">{showAdvancedConfig ? "Hide" : "Show"}</span>
                </button>
              </CardHeader>
              {showAdvancedConfig ? (
                <CardContent className="space-y-4">
                  <Textarea
                    value={configText}
                    onChange={(event) => setConfigText(event.target.value)}
                    className="min-h-[20rem] font-mono text-xs"
                  />
                  <div className="flex flex-wrap gap-3">
                    <Button type="button" onClick={saveConfig}>Save config</Button>
                    <Button type="button" variant="outline" onClick={() => void loadCurrentTemplate()}>Reload config</Button>
                  </div>
                </CardContent>
              ) : null}
            </Card>

            {feedback ? <p className="text-sm text-neutral-600">{feedback}</p> : null}
          </>
        )}
      </section>

      {selectedRequest ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-[2rem] border border-black/10 bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-black/10 px-6 py-5">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                  {selectedRequest.request.request_type}
                </p>
                <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
                  {selectedRequest.request.title || "Untitled request"}
                </h2>
                <p className="text-sm text-neutral-600">
                  {selectedRequest.request.email || "No email"} • {formatDate(selectedRequest.request.created_at)}
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => {
                  setSelectedRequest(null);
                  setSelectedRequestId(null);
                }}
                aria-label="Close details"
              >
                <XCircle className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-6 px-6 py-6">
              <div className="grid gap-3 rounded-2xl border border-black/10 bg-neutral-50 p-4 md:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-neutral-500">State</p>
                  <p className="mt-1 font-medium capitalize text-neutral-900">{selectedRequest.request.state}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-neutral-500">Comments</p>
                  <p className="mt-1 font-medium text-neutral-900">{selectedRequest.comments.length}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-neutral-500">Image</p>
                  <p className="mt-1 font-medium text-neutral-900">
                    {selectedRequest.request.image_path ? "Attached" : "None"}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.18em] text-neutral-500">Original request</p>
                <div className="rounded-2xl border border-black/10 bg-neutral-50 p-4 text-sm leading-7 text-neutral-700">
                  {selectedRequest.request.message || "No request body provided."}
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.18em] text-neutral-500">Status comments</p>
                <div className="space-y-3">
                  {selectedRequest.comments.map((comment) => (
                    <div key={comment.id} className="rounded-2xl border border-black/10 bg-neutral-50 p-4">
                      <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.18em] text-neutral-500">
                        <span>{comment.author_type}</span>
                        <span>{formatDate(comment.created_at)}</span>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-neutral-700">{comment.body}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Textarea
                  value={commentBody}
                  onChange={(event) => setCommentBody(event.target.value)}
                  className="min-h-28"
                  placeholder="Add a status update for the agent or operator."
                />
                <div className="flex flex-wrap gap-3">
                  <Button type="button" onClick={addComment}>Add comment</Button>
                  <Button type="button" variant="outline" onClick={() => void updateRequestState(selectedRequest.request.id, "opened")}>Mark opened</Button>
                  <Button type="button" variant="outline" onClick={() => void updateRequestState(selectedRequest.request.id, "pending")}>Mark pending</Button>
                  <Button type="button" variant="outline" onClick={() => void updateRequestState(selectedRequest.request.id, "closed")}>Mark closed</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {selectedInquiry ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-auto rounded-[2rem] border border-black/10 bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-black/10 px-6 py-5">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">Inquiry</p>
                <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
                  {selectedInquiry.name || selectedInquiry.email}
                </h2>
                <p className="text-sm text-neutral-600">
                  {selectedInquiry.email} • {formatDate(selectedInquiry.created_at)}
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => setSelectedInquiry(null)}
                aria-label="Close inquiry details"
              >
                <XCircle className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-4 px-6 py-6">
              <div className="rounded-2xl border border-black/10 bg-neutral-50 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-neutral-500">Inquiry details</p>
                <p className="mt-3 text-sm leading-7 text-neutral-700">
                  {selectedInquiry.notes || "No inquiry details provided."}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {activeMenuId !== null && menuPosition ? (
        <>
          <button
            type="button"
            aria-label="Close request menu"
            className="fixed inset-0 z-40 cursor-default bg-transparent"
            onClick={() => {
              setActiveMenuId(null);
              setMenuPosition(null);
            }}
          />
          <div
            className="fixed z-[60] w-44 rounded-2xl border border-black/10 bg-white p-2 shadow-xl"
            style={{ top: menuPosition.top, left: menuPosition.left }}
          >
            <button
              type="button"
              onClick={() => {
                void loadRequestDetail(activeMenuId);
                setActiveMenuId(null);
                setMenuPosition(null);
              }}
              className="w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-neutral-100"
            >
              View details
            </button>
            <button
              type="button"
              onClick={() => void updateRequestState(activeMenuId, "pending")}
              className="w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-neutral-100"
            >
              Mark pending
            </button>
            <button
              type="button"
              onClick={() => void updateRequestState(activeMenuId, "opened")}
              className="w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-neutral-100"
            >
              Mark opened
            </button>
            <button
              type="button"
              onClick={() => void updateRequestState(activeMenuId, "closed")}
              className="w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-neutral-100"
            >
              Mark closed
            </button>
          </div>
        </>
      ) : null}
    </main>
  );
}
