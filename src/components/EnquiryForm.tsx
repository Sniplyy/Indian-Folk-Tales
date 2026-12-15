"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

const ENQUIRY_CATEGORIES = [
  "Film Production",
  "Documentary Production",
  "Advertising / Brand Films",
  "Producer / Production Partnership",
  "Investment / Co-Production",
  "OTT / Distribution",
  "Institutional Collaboration",
  "Other",
];

interface EnquiryFormProps {
  defaultCategory?: string;
}

export function EnquiryForm({ defaultCategory }: EnquiryFormProps) {
  const initialCat =
    defaultCategory && ENQUIRY_CATEGORIES.includes(defaultCategory)
      ? defaultCategory
      : ENQUIRY_CATEGORIES[0];

  const [form, setForm] = useState({
    fullName: "",
    organisation: "",
    email: "",
    phone: "",
    category: initialCat,
    projectName: "",
    description: "",
    budgetRange: "",
    timeline: "",
    referenceLink: "",
    website: "",
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Inline validation (§16: validate inline, not only on submit)
  const emailInvalid =
    touched.email && form.email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
  const descTooShort =
    touched.description && form.description.trim().length > 0 && form.description.trim().length < 10;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Please review the highlighted fields and try again.");
      } else {
        setSuccessMsg(
          data.message ||
            "Enquiry submitted successfully. Our Mumbai production desk will respond shortly."
        );
        setForm({
          fullName: "",
          organisation: "",
          email: "",
          phone: "",
          category: initialCat,
          projectName: "",
          description: "",
          budgetRange: "",
          timeline: "",
          referenceLink: "",
          website: "",
        });
        setTouched({});
      }
    } catch {
      setErrorMsg("Network error while submitting your enquiry. Please retry.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "mt-1.5 w-full rounded-2xl border border-white/[0.12] bg-white/[0.05] px-4 py-3 text-[15px] text-white placeholder:text-white/35 transition-colors focus:border-[#e05a36] focus:bg-white/[0.08] focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={(e) => setForm({ ...form, website: e.target.value })}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      {successMsg && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl border border-[#7e9a62]/60 bg-[#7e9a62]/15 p-4 text-[14px] text-white"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#9db57d]" />
          <div>
            <p className="font-semibold text-[#b8d196]">Enquiry Logged</p>
            <p className="mt-0.5 text-white/85">{successMsg}</p>
          </div>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-[#e05a36]/60 bg-[#e05a36]/15 p-4 text-[14px] text-white"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#e05a36]" />
          <p>{errorMsg}</p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-[13px] font-medium text-white/80">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-[13px] font-medium text-white/80">
            Organisation / Company *
          </label>
          <input
            type="text"
            required
            value={form.organisation}
            onChange={(e) => setForm({ ...form, organisation: e.target.value })}
            placeholder="Production house, brand, or institution"
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-[13px] font-medium text-white/80">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={form.email}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@company.com"
            className={`${inputClass} ${emailInvalid ? "border-[#e05a36]" : ""}`}
          />
          {emailInvalid && (
            <p className="mt-1 text-[12px] text-[#e05a36]">
              Please enter a valid email address.
            </p>
          )}
        </div>

        <div>
          <label className="block text-[13px] font-medium text-white/80">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98XXX XXXXX"
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-[13px] font-medium text-white/80">
            Enquiry Category *
          </label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className={inputClass}
          >
            {ENQUIRY_CATEGORIES.map((cat) => (
              <option key={cat} value={cat} className="bg-[#141416] text-white">
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[13px] font-medium text-white/80">
            Project or Campaign Name *
          </label>
          <input
            type="text"
            required
            value={form.projectName}
            onChange={(e) => setForm({ ...form, projectName: e.target.value })}
            placeholder="Working title or campaign name"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className="block text-[13px] font-medium text-white/80">
          Brief Description *
        </label>
        <textarea
          required
          rows={4}
          value={form.description}
          onBlur={() => setTouched((t) => ({ ...t, description: true }))}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Tell us about your film, documentary, commercial brief, or partnership..."
          className={`${inputClass} ${descTooShort ? "border-[#e05a36]" : ""}`}
        />
        {descTooShort && (
          <p className="mt-1 text-[12px] text-[#e05a36]">
            Please include at least 10 characters so our producers can evaluate your brief.
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label className="block text-[13px] font-medium text-white/55">
            Budget Range (Optional)
          </label>
          <input
            type="text"
            value={form.budgetRange}
            onChange={(e) => setForm({ ...form, budgetRange: e.target.value })}
            placeholder="e.g. ₹10L – ₹25L"
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-[13px] font-medium text-white/55">
            Expected Timeline
          </label>
          <input
            type="text"
            value={form.timeline}
            onChange={(e) => setForm({ ...form, timeline: e.target.value })}
            placeholder="e.g. Q3 2026"
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-[13px] font-medium text-white/55">
            Reference Link
          </label>
          <input
            type="url"
            value={form.referenceLink}
            onChange={(e) => setForm({ ...form, referenceLink: e.target.value })}
            placeholder="https://..."
            className={inputClass}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="pressable inline-flex items-center gap-2 rounded-full bg-[#e05a36] px-7 py-3.5 text-[15px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] hover:bg-[#c94b29] disabled:opacity-50"
      >
        {submitting ? "Sending to Production Desk..." : "Send Business Enquiry"}
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
