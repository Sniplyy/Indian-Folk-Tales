"use client";

import { useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth/client";
import { ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";

interface AuthScreenProps {
  mode: string;
}

export function AuthScreen({ mode }: AuthScreenProps) {
  const isSignUp = mode === "sign-up";
  const isReset = mode === "reset-password" || mode === "forgot-password";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setInfo(null);

    try {
      if (isReset) {
        setInfo(
          "If an account exists for that email, Managed Neon Auth will send password reset instructions."
        );
        setLoading(false);
        return;
      }

      if (isSignUp) {
        const res = await authClient.signUp.email({
          email,
          password,
          name: name.trim() || "Producer",
        });
        if (res.error) {
          setError(res.error.message || "Could not create account.");
          setLoading(false);
          return;
        }
        window.location.assign("/studio");
        return;
      }

      const res = await authClient.signIn.email({
        email,
        password,
      });
      if (res.error) {
        setError(res.error.message || "Invalid email or password.");
        setLoading(false);
        return;
      }
      window.location.assign("/studio");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication error.");
      setLoading(false);
    }
  }

  const inputClass =
    "mt-1.5 w-full rounded-2xl border border-white/[0.12] bg-white/[0.06] px-4 py-3 text-[15px] text-white placeholder:text-white/35 focus:border-[#e05a36] focus:bg-white/[0.09] focus:outline-none";

  return (
    <div className="glass-surface mx-auto w-full max-w-md rounded-[32px] p-8 sm:p-10">
      <p className="apple-caption text-[#e05a36]">Studio Portal · Neon Auth</p>
      <h1 className="apple-headline mt-2 text-white">
        {isSignUp
          ? "Create Producer Account"
          : isReset
            ? "Reset Password"
            : "Studio Desk Sign In"}
      </h1>
      <p className="mt-2 text-[14px] leading-relaxed text-white/60">
        {isSignUp
          ? "Register to access the Indian Folk Talkies CMS, live enquiry desk, and protected pitch materials."
          : isReset
            ? "Enter your registered email to request a password reset."
            : "Sign in to manage films, live enquiries, journal articles, and protected development dossiers."}
      </p>

      {error && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#e05a36]/50 bg-[#e05a36]/15 p-3.5 text-[13px] text-white"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#e05a36]" />
          <span>{error}</span>
        </div>
      )}

      {info && (
        <div
          role="status"
          className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#7e9a62]/50 bg-[#7e9a62]/15 p-3.5 text-[13px] text-white"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9db57d]" />
          <span>{info}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {isSignUp && (
          <div>
            <label className="block text-[13px] font-medium text-white/80">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Shailesh Yadav"
              className={inputClass}
            />
          </div>
        )}

        <div>
          <label className="block text-[13px] font-medium text-white/80">
            Email Address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="producer@indianfolktalkies.com"
            className={inputClass}
          />
        </div>

        {!isReset && (
          <div>
            <label className="block text-[13px] font-medium text-white/80">
              Password
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className={inputClass}
            />
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="pressable mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#e05a36] px-6 py-3.5 text-[15px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] hover:bg-[#c94b29] disabled:opacity-50"
        >
          {loading
            ? "Authenticating..."
            : isSignUp
              ? "Create Account"
              : isReset
                ? "Send Reset Link"
                : "Sign In"}
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-5 text-[13px] font-medium text-white/60">
        {isSignUp ? (
          <Link href="/auth/sign-in" className="text-white hover:text-[#e05a36]">
            Already have an account? Sign In
          </Link>
        ) : (
          <>
            <Link href="/auth/sign-up" className="text-white hover:text-[#e05a36]">
              Create Account
            </Link>
            <Link href="/auth/reset-password" className="hover:text-white">
              Reset Password
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
