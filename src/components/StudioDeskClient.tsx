"use client";

import { useCallback, useState } from "react";
import { useLiveQuery } from "@neon/realtime-react";
import type { SealedLiveQuery } from "@neon/realtime/client";
import { Radio, LogOut, Sparkles, Plus, FileText, Server } from "lucide-react";
import type { LiveEnquiryRow } from "@/lib/realtime";
import { authClient } from "@/lib/auth/client";
import type { SlateSummaryResponse } from "@/lib/neon-functions";

interface StudioDeskClientProps {
  user: { id: string; name: string; email: string };
  initialEnquiries: LiveEnquiryRow[];
  sealedQuery: SealedLiveQuery<LiveEnquiryRow>;
  telemetry: SlateSummaryResponse | null;
}

let signedOut = false;

export function StudioDeskClient({
  user,
  initialEnquiries,
  sealedQuery,
  telemetry,
}: StudioDeskClientProps) {
  const [query] = useState(sealedQuery);

  const refreshQuery = useCallback(async () => {
    if (signedOut) {
      throw new Error("Signed out");
    }
    const res = await fetch("/api/realtime/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id }),
    });
    if (res.status === 401) {
      signedOut = true;
      window.location.reload();
      throw new Error("Signed out");
    }
    if (!res.ok) {
      throw new Error(`Could not renew live query (${res.status})`);
    }
    return (await res.json()) as SealedLiveQuery<LiveEnquiryRow>;
  }, [user.id]);

  const { data: liveEnquiries, status: rtStatus } = useLiveQuery(query, {
    refreshQuery,
    initialData: initialEnquiries,
  });

  const enquiriesList = liveEnquiries ?? initialEnquiries;

  const [projTitle, setProjTitle] = useState("");
  const [projCategory, setProjCategory] = useState("Documentary Films");
  const [projFormat, setProjFormat] = useState("Feature Documentary");
  const [projLogline, setProjLogline] = useState("");
  const [projMsg, setProjMsg] = useState<string | null>(null);

  const [artTitle, setArtTitle] = useState("");
  const [artCategory, setArtCategory] = useState("Production Diaries");
  const [artExcerpt, setArtExcerpt] = useState("");
  const [artContent, setArtContent] = useState("");
  const [artMsg, setArtMsg] = useState<string | null>(null);

  const [aiCategory, setAiCategory] = useState("Documentary Film");
  const [aiIdea, setAiIdea] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiOutput, setAiOutput] = useState<{
    mode: string;
    modelUsed?: string;
    brief: string;
    availableCatalogCount: number;
    recoveryUrl?: string | null;
  } | null>(null);

  async function handleSignOut() {
    signedOut = true;
    await authClient.signOut();
    window.location.assign("/");
  }

  async function updateEnquiryStatus(id: number, status: string) {
    await fetch("/api/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
  }

  async function handleAddProject(e: React.FormEvent) {
    e.preventDefault();
    setProjMsg(null);
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: projTitle,
        category: projCategory,
        format: projFormat,
        genre: "Independent Cinema",
        language: "Hindi, English",
        duration: "TBD",
        year: "2026",
        logline: projLogline,
        synopsis: `${projLogline} Produced by Indian Folk Talkies in Mumbai.`,
        director: "Shailesh Yadav",
        status: "In Production",
        isDocumentary: projCategory.toLowerCase().includes("documentary"),
        isDevelopment: false,
        isPrivate: false,
        posterTone: "terracotta",
      }),
    });
    const data = await res.json();
    if (res.ok) {
      setProjMsg(`Published "${data.project.title}" to Films & Projects.`);
      setProjTitle("");
      setProjLogline("");
    } else {
      setProjMsg(data.error || "Failed to publish project.");
    }
  }

  async function handleAddArticle(e: React.FormEvent) {
    e.preventDefault();
    setArtMsg(null);
    const res = await fetch("/api/journal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: artTitle,
        category: artCategory,
        excerpt: artExcerpt,
        content: artContent,
        author: user.name || "Indian Folk Talkies Editorial",
      }),
    });
    const data = await res.json();
    if (res.ok) {
      setArtMsg(`Published "${data.article.title}" to News & Journal.`);
      setArtTitle("");
      setArtExcerpt("");
      setArtContent("");
    } else {
      setArtMsg(data.error || "Failed to publish article.");
    }
  }

  async function handleGenerateBrief(e: React.FormEvent) {
    e.preventDefault();
    setAiLoading(true);
    setAiOutput(null);
    try {
      const res = await fetch("/api/ai-brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category: aiCategory, idea: aiIdea }),
      });
      const data = await res.json();
      if (res.ok) {
        setAiOutput(data);
      }
    } finally {
      setAiLoading(false);
    }
  }

  const fieldClass =
    "w-full rounded-2xl border border-white/[0.12] bg-white/[0.05] px-4 py-2.5 text-[14px] text-white placeholder:text-white/35 focus:border-[#e05a36] focus:outline-none";

  return (
    <div className="mx-auto max-w-[1280px] space-y-8 px-5 py-16 sm:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="apple-caption text-[#e05a36]">
            Studio Desk &amp; CMS · Neon Backend
          </p>
          <h1 className="apple-headline mt-2 text-white">
            Welcome, {user.name || user.email}
          </h1>
          <p className="mt-1 text-[13px] text-white/50">{user.email}</p>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className="pressable inline-flex items-center gap-2 rounded-full bg-white/[0.1] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#e05a36]"
        >
          <LogOut className="h-4 w-4" /> Sign Out
        </button>
      </div>

      {/* Neon Function Telemetry */}
      <div className="glass-surface rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-white/90">
            <Server className="h-4 w-4 text-[#e05a36]" />
            <span>Neon Function Telemetry (studioapi)</span>
          </div>
          <span className="rounded-full bg-[#7e9a62]/20 px-3 py-1 text-[12px] font-medium text-[#b8d196]">
            {telemetry ? `Live · ${telemetry.branch}` : "Offline"}
          </span>
        </div>
        {telemetry && (
          <dl className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            <div>
              <dt className="text-[12px] text-white/50">Projects</dt>
              <dd className="mt-1 text-3xl font-semibold tracking-[-0.02em] text-white">
                {telemetry.slate.totalProjects}
              </dd>
            </div>
            <div>
              <dt className="text-[12px] text-white/50">Documentaries</dt>
              <dd className="mt-1 text-3xl font-semibold tracking-[-0.02em] text-white">
                {telemetry.slate.documentaries}
              </dd>
            </div>
            <div>
              <dt className="text-[12px] text-white/50">In Development</dt>
              <dd className="mt-1 text-3xl font-semibold tracking-[-0.02em] text-[#e05a36]">
                {telemetry.slate.inDevelopment}
              </dd>
            </div>
            <div>
              <dt className="text-[12px] text-white/50">Team</dt>
              <dd className="mt-1 text-3xl font-semibold tracking-[-0.02em] text-white">
                {telemetry.slate.teamMembers}
              </dd>
            </div>
            <div>
              <dt className="text-[12px] text-white/50">Journal</dt>
              <dd className="mt-1 text-3xl font-semibold tracking-[-0.02em] text-white">
                {telemetry.slate.journalArticles}
              </dd>
            </div>
            <div>
              <dt className="text-[12px] text-white/50">Enquiries</dt>
              <dd className="mt-1 text-3xl font-semibold tracking-[-0.02em] text-[#b8d196]">
                {telemetry.slate.totalEnquiries}
              </dd>
            </div>
          </dl>
        )}
      </div>

      {/* Live Realtime Enquiries */}
      <div className="apple-card-dark rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-5">
          <div>
            <div className="flex items-center gap-2 text-[13px] font-semibold text-[#b8d196]">
              <Radio className="h-4 w-4" />
              <span>Neon Realtime · Live Enquiries ({rtStatus})</span>
            </div>
            <h2 className="apple-title mt-1.5 text-white">
              Incoming Production Leads
            </h2>
          </div>
          <span className="rounded-full bg-white/[0.07] px-3.5 py-1 text-[12px] font-medium text-white/65">
            {enquiriesList.length} synced live
          </span>
        </div>

        <div className="mt-4 divide-y divide-white/[0.08]">
          {enquiriesList.map((item) => (
            <div
              key={item.id}
              className="grid gap-4 py-5 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-5">
                <span className="text-[12px] font-semibold text-[#e05a36]">
                  {item.category}
                </span>
                <p className="mt-0.5 text-[18px] font-semibold tracking-[-0.015em] text-white">
                  {item.project_name}
                </p>
                <p className="mt-1 text-[13px] text-white/55">
                  {item.full_name} · {item.organisation} · {item.email}
                </p>
              </div>
              <div className="text-[14px] text-white/75 lg:col-span-5">
                <p>{item.description}</p>
                {(item.budget_range || item.timeline) && (
                  <p className="mt-1 text-[12px] text-white/45">
                    Budget: {item.budget_range || "N/A"} · Timeline:{" "}
                    {item.timeline || "N/A"}
                  </p>
                )}
              </div>
              <div className="lg:col-span-2 lg:text-right">
                <select
                  value={item.status}
                  onChange={(e) => updateEnquiryStatus(item.id, e.target.value)}
                  className="rounded-full border border-white/[0.15] bg-white/[0.07] px-4 py-2 text-[13px] font-medium text-white"
                >
                  <option value="New" className="bg-[#141416]">New</option>
                  <option value="Under Review" className="bg-[#141416]">Under Review</option>
                  <option value="Responded" className="bg-[#141416]">Responded</option>
                  <option value="Archived" className="bg-[#141416]">Archived</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CMS Forms */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="apple-card-dark rounded-[28px] p-7">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-[#e05a36]">
            <Plus className="h-4 w-4" />
            <span>CMS · Add Film or Documentary</span>
          </div>
          <form onSubmit={handleAddProject} className="mt-5 space-y-3.5">
            <input
              type="text"
              required
              value={projTitle}
              onChange={(e) => setProjTitle(e.target.value)}
              placeholder="Project Title"
              className={fieldClass}
            />
            <div className="grid gap-3.5 sm:grid-cols-2">
              <select
                value={projCategory}
                onChange={(e) => setProjCategory(e.target.value)}
                className={fieldClass}
              >
                <option className="bg-[#141416]">Feature Films</option>
                <option className="bg-[#141416]">Short Films</option>
                <option className="bg-[#141416]">Documentary Films</option>
                <option className="bg-[#141416]">Documentary Series</option>
                <option className="bg-[#141416]">Advertising Films</option>
                <option className="bg-[#141416]">Brand Films</option>
              </select>
              <input
                type="text"
                required
                value={projFormat}
                onChange={(e) => setProjFormat(e.target.value)}
                placeholder="Format (e.g. Feature Documentary)"
                className={fieldClass}
              />
            </div>
            <textarea
              required
              rows={3}
              value={projLogline}
              onChange={(e) => setProjLogline(e.target.value)}
              placeholder="Concise one-sentence logline"
              className={fieldClass}
            />
            <button
              type="submit"
              className="pressable rounded-full bg-[#e05a36] px-6 py-2.5 text-[14px] font-medium text-white hover:bg-[#c94b29]"
            >
              Publish to Portfolio
            </button>
            {projMsg && <p className="text-[13px] text-[#b8d196]">{projMsg}</p>}
          </form>
        </div>

        <div className="apple-card-dark rounded-[28px] p-7">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-[#e05a36]">
            <FileText className="h-4 w-4" />
            <span>CMS · Publish Journal Dispatch</span>
          </div>
          <form onSubmit={handleAddArticle} className="mt-5 space-y-3.5">
            <input
              type="text"
              required
              value={artTitle}
              onChange={(e) => setArtTitle(e.target.value)}
              placeholder="Article Headline"
              className={fieldClass}
            />
            <select
              value={artCategory}
              onChange={(e) => setArtCategory(e.target.value)}
              className={fieldClass}
            >
              <option className="bg-[#141416]">Company Updates</option>
              <option className="bg-[#141416]">Film Announcements</option>
              <option className="bg-[#141416]">Documentary Stories</option>
              <option className="bg-[#141416]">Behind the Scenes</option>
              <option className="bg-[#141416]">Production Diaries</option>
              <option className="bg-[#141416]">Cultural Stories</option>
            </select>
            <input
              type="text"
              required
              value={artExcerpt}
              onChange={(e) => setArtExcerpt(e.target.value)}
              placeholder="Short Editorial Excerpt"
              className={fieldClass}
            />
            <textarea
              required
              rows={3}
              value={artContent}
              onChange={(e) => setArtContent(e.target.value)}
              placeholder="Article body..."
              className={fieldClass}
            />
            <button
              type="submit"
              className="pressable rounded-full bg-white px-6 py-2.5 text-[14px] font-medium text-[#181614] hover:bg-[#e05a36] hover:text-white"
            >
              Publish Dispatch
            </button>
            {artMsg && <p className="text-[13px] text-[#b8d196]">{artMsg}</p>}
          </form>
        </div>
      </div>

      {/* Neon AI Gateway Treatment Lab */}
      <div className="glass-surface rounded-[28px] p-7 sm:p-9">
        <div className="flex items-center gap-2 text-[13px] font-semibold text-[#e05a36]">
          <Sparkles className="h-4 w-4" />
          <span>Neon AI Gateway · Production Treatment Assistant</span>
        </div>
        <h2 className="apple-title mt-2 text-white">
          Draft a grounded treatment outline from a raw story seed.
        </h2>
        <form onSubmit={handleGenerateBrief} className="mt-5 grid gap-3.5 lg:grid-cols-12">
          <select
            value={aiCategory}
            onChange={(e) => setAiCategory(e.target.value)}
            className={`${fieldClass} lg:col-span-3`}
          >
            <option className="bg-[#141416]">Documentary Film</option>
            <option className="bg-[#141416]">Independent Feature Film</option>
            <option className="bg-[#141416]">Brand / CSR Film</option>
            <option className="bg-[#141416]">Docuseries</option>
          </select>
          <input
            type="text"
            required
            value={aiIdea}
            onChange={(e) => setAiIdea(e.target.value)}
            placeholder="Describe your documentary, film, or brand concept..."
            className={`${fieldClass} lg:col-span-6`}
          />
          <button
            type="submit"
            disabled={aiLoading}
            className="pressable rounded-full bg-[#e05a36] px-6 py-2.5 text-[14px] font-medium text-white hover:bg-[#c94b29] disabled:opacity-50 lg:col-span-3"
          >
            {aiLoading ? "Drafting..." : "Draft Treatment"}
          </button>
        </form>

        {aiOutput && (
          <div className="mt-5 rounded-2xl border border-white/[0.1] bg-black/50 p-5">
            <p className="text-[12px] font-medium text-white/55">
              Mode: {aiOutput.mode}
              {aiOutput.modelUsed ? ` · Model: ${aiOutput.modelUsed}` : ""} ·
              Catalog Models: {aiOutput.availableCatalogCount}
            </p>
            <pre className="mt-3 whitespace-pre-wrap font-sans text-[14px] leading-relaxed text-white/85">
              {aiOutput.brief}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
