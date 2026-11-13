"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import {
  signInAction,
  signUpAction,
} from "@/app/(auth)/actions";
import {
  initialAuthFormState,
  type AuthFormState,
} from "@/lib/auth/form-state";

type AuthMode = "login" | "signup";

function PasswordField({
  autoComplete,
  id,
  label,
  minLength,
  name,
}: {
  autoComplete: string;
  id: string;
  label: string;
  minLength?: number;
  name: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <label
      className="block text-xs font-medium text-[var(--ink)]"
      htmlFor={id}
    >
      {label}
      <span className="relative mt-2 block">
        <input
          autoComplete={autoComplete}
          className="focus-ring min-h-11 w-full rounded-lg border border-[var(--line)] bg-white px-3 pr-16 text-sm text-[var(--ink)] placeholder:text-[#a3988f]"
          id={id}
          maxLength={128}
          minLength={minLength}
          name={name}
          required
          type={visible ? "text" : "password"}
        />
        <button
          aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`}
          aria-pressed={visible}
          className="focus-ring absolute inset-y-0 right-3 my-auto h-fit rounded-sm text-xs font-medium text-[var(--terracotta)]"
          onClick={() => setVisible((current) => !current)}
          type="button"
        >
          {visible ? "Hide" : "Show"}
        </button>
      </span>
    </label>
  );
}

function Brand() {
  return (
    <Link
      aria-label="EVENTORA home"
      className="inline-flex items-center gap-2.5 rounded-sm text-white focus-ring"
      href="/"
    >
      <span className="flex size-9 items-center justify-center rounded-full border border-white/60 text-[#e1c4ad]">
        <svg
          aria-hidden="true"
          className="size-[18px]"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
          viewBox="0 0 24 24"
        >
          <path d="m12 3 1.7 6.3L20 11l-6.3 1.7L12 19l-1.7-6.3L4 11l6.3-1.7L12 3Z" />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block text-[15px] font-semibold tracking-[0.18em]">
          EVENTORA
        </span>
        <span className="mt-1.5 block text-[9px] tracking-[0.17em] text-white/55">
          DISCOVER. COMPARE. CELEBRATE.
        </span>
      </span>
    </Link>
  );
}

export default function AuthForm({
  initialState = initialAuthFormState,
  mode,
  redirectTo = "/account",
}: {
  initialState?: AuthFormState;
  mode: AuthMode;
  redirectTo?: string;
}) {
  const action = mode === "signup" ? signUpAction : signInAction;
  const [state, formAction, isPending] = useActionState(action, initialState);
  const isSignup = mode === "signup";

  return (
    <main className="min-h-screen bg-[var(--background)] px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto grid max-w-[1080px] overflow-hidden rounded-[26px] border border-[var(--line)] bg-[var(--paper)] shadow-[0_24px_70px_rgba(61,43,34,0.10)] lg:min-h-[650px] lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="flex flex-col justify-between bg-[#2e2723] p-6 text-white sm:p-10 lg:p-12">
          <Brand />
          <div className="mt-10 max-w-md pb-2">
            <p className="text-[9px] font-semibold tracking-[0.2em] text-[#d6ab8e]">
              A THOUGHTFUL START TO SOMETHING WONDERFUL
            </p>
            <h1 className="serif mt-4 text-4xl leading-[1.08] sm:text-5xl">
              Make room for{" "}
              <span className="text-[#e7c7b9]">your kind of wonderful.</span>
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
              Find the people and places that make your celebration feel like
              you.
            </p>
          </div>
          <p className="mt-8 text-[9px] font-medium tracking-[0.17em] text-white/45">
            DISCOVER. COMPARE. CELEBRATE.
          </p>
        </aside>

        <section className="flex items-center justify-center px-5 py-9 sm:px-10 sm:py-12 lg:px-14">
          <div className="w-full max-w-[430px]">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[var(--terracotta)]">
              {isSignup ? "CREATE YOUR ACCOUNT" : "WELCOME BACK"}
            </p>
            <h2 className="serif mt-3 text-4xl text-[var(--ink)]">
              {isSignup ? "Join EVENTORA." : "Good to see you."}
            </h2>
            <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
              {isSignup
                ? "A few details, then you can start planning."
                : "Sign in to pick up where your plans left off."}
            </p>

            {state.message ? (
              <p
                aria-live={state.tone === "error" ? "assertive" : "polite"}
                className={`mt-5 rounded-xl border px-4 py-3 text-sm leading-6 ${
                  state.tone === "error"
                    ? "border-[#e4c4b8] bg-[#fff1ec] text-[#8b3e2d]"
                    : state.tone === "success"
                      ? "border-[#c9d8c6] bg-[#eff5ed] text-[#405d3e]"
                      : "border-[#e1cfc1] bg-[#f7f0e9] text-[#6f503e]"
                }`}
                role={state.tone === "error" ? "alert" : "status"}
              >
                {state.message}
              </p>
            ) : null}

            <form action={formAction} className="mt-7 grid gap-4">
              {isSignup ? (
                <label
                  className="block text-xs font-medium text-[var(--ink)]"
                  htmlFor="fullName"
                >
                  Full name
                  <input
                    autoComplete="name"
                    className="focus-ring mt-2 min-h-11 w-full rounded-lg border border-[var(--line)] bg-white px-3 text-sm text-[var(--ink)] placeholder:text-[#a3988f]"
                    id="fullName"
                    maxLength={100}
                    minLength={2}
                    name="fullName"
                    placeholder="Your full name"
                    required
                  />
                </label>
              ) : null}

              <label
                className="block text-xs font-medium text-[var(--ink)]"
                htmlFor="email"
              >
                Email address
                <input
                  autoComplete="email"
                  className="focus-ring mt-2 min-h-11 w-full rounded-lg border border-[var(--line)] bg-white px-3 text-sm text-[var(--ink)] placeholder:text-[#a3988f]"
                  id="email"
                  maxLength={254}
                  name="email"
                  placeholder="you@example.com"
                  required
                  type="email"
                />
              </label>

              <PasswordField
                autoComplete={isSignup ? "new-password" : "current-password"}
                id="password"
                label="Password"
                minLength={isSignup ? 8 : undefined}
                name="password"
              />

              {isSignup ? (
                <PasswordField
                  autoComplete="new-password"
                  id="confirmPassword"
                  label="Confirm password"
                  minLength={8}
                  name="confirmPassword"
                />
              ) : (
                <div className="flex justify-end">
                  <Link
                    className="focus-ring rounded-sm text-xs font-medium text-[var(--terracotta)] transition-colors hover:text-[#723927]"
                    href="/login?notice=password-reset"
                  >
                    Forgot password?
                  </Link>
                </div>
              )}

              <input name="redirectTo" type="hidden" value={redirectTo} />

              <button
                className="focus-ring mt-2 inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--terracotta)] px-5 text-sm font-medium text-white transition-colors hover:bg-[#843c2b] disabled:cursor-not-allowed disabled:opacity-65"
                disabled={isPending}
                type="submit"
              >
                {isPending
                  ? isSignup
                    ? "Creating your account..."
                    : "Signing in..."
                  : isSignup
                    ? "Create account"
                    : "Log in"}
              </button>
            </form>

            <p className="mt-6 text-center text-xs leading-6 text-[var(--muted)]">
              {isSignup ? "Already have an account?" : "New to EVENTORA?"}{" "}
              <Link
                className="focus-ring rounded-sm font-semibold text-[var(--terracotta)] hover:text-[#723927]"
                href={isSignup ? "/login" : "/signup"}
              >
                {isSignup ? "Log in" : "Sign up"}
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
