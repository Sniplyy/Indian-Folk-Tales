"use client";

import { useState } from "react";
import Link from "next/link";
import { Lock, Unlock, ShieldCheck } from "lucide-react";

interface PrivatePitchGateProps {
  slug: string;
  title: string;
  isAuthenticated: boolean;
}

export function PrivatePitchGate({
  slug,
  title,
  isAuthenticated,
}: PrivatePitchGateProps) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dossier, setDossier] = useState<{
    slateCode: string;
    productionNotes: string;
    collaborationNeeds: string | null;
    contactDesk: string;
    locationPlan: string;
    deliverables: string;
  } | null>(null);

  async function handleUnlock(e?: React.FormEvent) {
    e?.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/development/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, code }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to unlock confidential pitch materials.");
      } else {
        setDossier(data.dossier);
      }
    } catch {
      setError("Network error while verifying credentials.");
    } finally {
      setLoading(false);
    }
  }

  if (dossier) {
    return (
      <div className="rounded-[24px] border border-[#7e9a62]/50 bg-[#141a12] p-6 sm:p-8">
        <div className="flex items-center gap-2 text-[13px] font-semibold text-[#9db57d]">
          <Unlock className="h-4 w-4" />
          <span>Confidential Dossier Unlocked · {dossier.slateCode}</span>
        </div>
        <h3 className="apple-title mt-3 text-white">
          Producer &amp; Investor Materials: {title}
        </h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-white/75">
          {dossier.productionNotes}
        </p>
        <dl className="mt-6 grid gap-4 border-t border-white/[0.1] pt-5 sm:grid-cols-2">
          <div>
            <dt className="text-[12px] font-medium text-white/50">
              Collaboration Requirement
            </dt>
            <dd className="mt-1 text-[14px] text-white">
              {dossier.collaborationNeeds || "Open to co-production & financing"}
            </dd>
          </div>
          <div>
            <dt className="text-[12px] font-medium text-white/50">
              Location &amp; Unit Plan
            </dt>
            <dd className="mt-1 text-[14px] text-white">{dossier.locationPlan}</dd>
          </div>
          <div>
            <dt className="text-[12px] font-medium text-white/50">Deliverables</dt>
            <dd className="mt-1 text-[14px] text-white">{dossier.deliverables}</dd>
          </div>
          <div>
            <dt className="text-[12px] font-medium text-white/50">
              Direct Producer Desk
            </dt>
            <dd className="mt-1 text-[14px] text-white">{dossier.contactDesk}</dd>
          </div>
        </dl>
      </div>
    );
  }

  return (
    <div className="glass-surface rounded-[24px] p-6 sm:p-8">
      <div className="flex items-center gap-2 text-[13px] font-semibold text-[#e05a36]">
        <Lock className="h-4 w-4" />
        <span>Protected Pitch Deck &amp; Financing Dossier</span>
      </div>
      <p className="mt-2.5 text-[15px] leading-relaxed text-white/70">
        Confidential scripts, budgets, and pitch decks are access-protected.
        Enter a producer access code or sign in via the Studio Desk to unlock{" "}
        <strong className="text-white">{title}</strong>.
      </p>

      {isAuthenticated ? (
        <div className="mt-5">
          <button
            type="button"
            onClick={() => handleUnlock()}
            disabled={loading}
            className="pressable inline-flex items-center gap-2 rounded-full bg-[#7e9a62] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#6a8450]"
          >
            <ShieldCheck className="h-4 w-4" />
            {loading ? "Verifying Session..." : "Unlock With Producer Session"}
          </button>
        </div>
      ) : (
        <form onSubmit={handleUnlock} className="mt-5 flex flex-col gap-3 sm:flex-row">
          <input
            type="password"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Access code (e.g. IFT2026)"
            className="flex-1 rounded-full border border-white/[0.14] bg-black/40 px-5 py-3 text-[14px] text-white placeholder:text-white/40 focus:border-[#e05a36] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="pressable rounded-full bg-[#e05a36] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#c94b29]"
          >
            {loading ? "Checking..." : "Unlock Dossier"}
          </button>
        </form>
      )}

      {error && <p className="mt-3 text-[13px] text-[#e05a36]">{error}</p>}

      <div className="mt-5 flex flex-wrap gap-5 border-t border-white/[0.08] pt-4 text-[13px] font-medium text-white/60">
        <Link
          href="/contact?category=Investment%20%2F%20Co-Production"
          className="text-white hover:text-[#e05a36]"
        >
          Request Access Code →
        </Link>
        <Link href="/auth/sign-in" className="hover:text-white">
          Producer Sign In
        </Link>
      </div>
    </div>
  );
}
