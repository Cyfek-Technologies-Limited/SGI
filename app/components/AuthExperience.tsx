"use client";

import Link from "next/link";
import Image from "next/image";
import { type FormEvent, useState } from "react";

type AuthMode = "sign-in" | "create-account" | "forgot-password";

function FieldIcon({ kind }: { kind: "user" | "mail" | "lock" }) {
  if (kind === "mail") return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current stroke-[1.8]"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>;
  if (kind === "user") return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current stroke-[1.8]"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20c.7-3.5 3.2-5.3 7.5-5.3s6.8 1.8 7.5 5.3"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current stroke-[1.8]"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>;
}

export default function AuthExperience({ mode }: { mode: AuthMode }) {
  const [showPassword, setShowPassword] = useState(false);
  const isCreate = mode === "create-account";
  const isForgot = mode === "forgot-password";
  const title = isCreate ? "Create Account" : isForgot ? "Forgot Password?" : "Sign In";
  const subtitle = isCreate
    ? "Create your SGI account to get started"
    : isForgot
      ? "Enter your email address to reset your password"
      : "Welcome back! Please enter your credentials";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => event.preventDefault();

  return (
    <main className="sgi-auth-page min-h-screen bg-[#eeedf3] lg:grid lg:grid-cols-[42%_58%]">
      <section className="relative isolate flex min-h-[260px] flex-col justify-center overflow-hidden bg-gradient-to-br from-[#a477db] via-[#6d35a8] to-[#3d126b] px-8 py-10 text-white sm:px-12 lg:min-h-screen lg:justify-start lg:px-12 lg:py-12">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url('/_QFC_Assets/assets/images/icons/header-pattern.png')] bg-bottom bg-no-repeat opacity-[0.14]" />
        <Link href="/" aria-label="SGI home" className="mb-10 inline-flex w-fit">
          <Image src="/media/sgi-logo.png" alt="SGI — Steady Growth Investments" width={230} height={58} className="h-11 w-auto brightness-0 invert" priority />
        </Link>
        <div className="max-w-[460px] lg:mt-12">
          <p className="text-lg font-medium text-white/85">Welcome to</p>
          <h1 className="mt-2 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">Steady Growth Investments</h1>
          <p className="mt-6 max-w-[390px] text-base leading-relaxed text-white/80">Your gateway to global markets, market insights and resources for exploring investment opportunities.</p>
        </div>
      </section>

      <section className="flex min-h-[640px] items-center justify-center px-5 py-10 sm:px-10 lg:min-h-screen lg:px-12">
        <div className="w-full max-w-[480px] rounded-[14px] bg-white px-7 py-9 shadow-[0_12px_34px_rgba(48,28,76,.08)] sm:px-10 sm:py-11">
          <div className="mb-9 text-center">
            <h2 className="text-[28px] font-bold tracking-tight text-[#521892]">{title}</h2>
            <p className="mt-3 text-[15px] tracking-wide text-[#74758a]">{subtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {isCreate && (
              <label className="block text-[13px] font-medium text-[#171426]">
                Full Name
                <span className="relative mt-2 block">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#ad7cff]"><FieldIcon kind="user" /></span>
                  <input type="text" name="name" autoComplete="name" required placeholder="Enter your full name" className="h-[53px] w-full rounded-lg border border-[#d7c4ef] bg-[#f5f3f8] pl-12 pr-4 text-sm text-[#3b3446] outline-none transition placeholder:text-[#a9a6b6] focus:border-[#7444b3] focus:ring-2 focus:ring-[#7444b3]/15" />
                </span>
              </label>
            )}

            <label className="block text-[13px] font-medium text-[#171426]">
              Email Address
              <span className="relative mt-2 block">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#ad7cff]"><FieldIcon kind="mail" /></span>
                <input type="email" name="email" autoComplete="email" required placeholder="Enter your email address" className="h-[53px] w-full rounded-lg border border-[#d7c4ef] bg-[#f5f3f8] pl-12 pr-4 text-sm text-[#3b3446] outline-none transition placeholder:text-[#a9a6b6] focus:border-[#7444b3] focus:ring-2 focus:ring-[#7444b3]/15" />
              </span>
            </label>

            {!isForgot && <>
              <label className="block text-[13px] font-medium text-[#171426]">
                Password
                <span className="relative mt-2 block">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#ad7cff]"><FieldIcon kind="lock" /></span>
                  <input type={showPassword ? "text" : "password"} name="password" autoComplete={isCreate ? "new-password" : "current-password"} required placeholder="Enter your password" className="h-[53px] w-full rounded-lg border border-[#d7c4ef] bg-[#f5f3f8] pl-12 pr-12 text-sm text-[#3b3446] outline-none transition placeholder:text-[#a9a6b6] focus:border-[#7444b3] focus:ring-2 focus:ring-[#7444b3]/15" />
                  <button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((value) => !value)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8c8b9a] hover:text-[#521892]">
                    {showPassword ? <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-[1.8]" aria-hidden="true"><path d="m3 3 18 18M10.6 10.7a2 2 0 0 0 2.7 2.7"/><path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5.3 0 9 5 9 7a8.6 8.6 0 0 1-2.4 3.7M6.2 6.3C3.9 7.7 3 10.2 3 12c0 2 3.7 7 9 7 1 0 1.9-.2 2.8-.6"/></svg> : <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-[1.8]" aria-hidden="true"><path d="M2.5 12s3.2-6 9.5-6 9.5 6 9.5 6-3.2 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/></svg>}
                  </button>
                </span>
              </label>
              {isCreate && <label className="block text-[13px] font-medium text-[#171426]">Confirm Password<span className="relative mt-2 block"><span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#ad7cff]"><FieldIcon kind="lock" /></span><input type="password" name="confirmPassword" autoComplete="new-password" required placeholder="Confirm your password" className="h-[53px] w-full rounded-lg border border-[#d7c4ef] bg-[#f5f3f8] pl-12 pr-4 text-sm text-[#3b3446] outline-none transition placeholder:text-[#a9a6b6] focus:border-[#7444b3] focus:ring-2 focus:ring-[#7444b3]/15" /></span></label>}
            </>}

            {!isCreate && !isForgot && <div className="-mt-1 flex justify-end"><Link href="/forgot-password" className="text-[13px] font-medium text-[#521892] hover:underline">Forgot Password?</Link></div>}
            <button type="submit" className="h-[52px] w-full rounded-lg bg-[#521892] text-[15px] font-semibold text-white shadow-sm transition hover:bg-[#3d126b] focus:outline-none focus:ring-4 focus:ring-[#521892]/20">
              {isCreate ? "Create Account" : isForgot ? "Send Reset Link" : "Sign In"}
            </button>
          </form>

          <div className="mt-6 flex items-center gap-3 text-xs text-[#a3a1af]"><span className="h-px flex-1 bg-[#d8c8ea]" /><span>or</span><span className="h-px flex-1 bg-[#d8c8ea]" /></div>
          <p className="mt-8 text-center text-sm text-[#74758a]">
            {isCreate ? "Already have an account? " : isForgot ? "Remembered your password? " : "Don't have an account? "}
            <Link href={isCreate || isForgot ? "/sign-in" : "/create-account"} className="font-bold text-[#521892] hover:underline">{isCreate || isForgot ? "Sign In" : "Create account"}</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
