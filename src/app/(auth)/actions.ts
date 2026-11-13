"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { AuthFormState } from "@/lib/auth/form-state";
import { getSafeRedirectPath } from "@/lib/auth/redirect";

function getStringField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function isValidEmail(email: string) {
  return (
    email.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  );
}

async function getEmailRedirectOrigin() {
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const requestOrigin = (await headers()).get("origin");
  const candidate = configuredSiteUrl || requestOrigin;

  if (!candidate) {
    throw new Error("Missing the application origin for the auth callback.");
  }

  const url = new URL(candidate);
  if (
    (url.protocol !== "https:" && url.protocol !== "http:") ||
    url.username ||
    url.password ||
    (process.env.NODE_ENV === "production" && url.protocol !== "https:")
  ) {
    throw new Error("Invalid application origin for the auth callback.");
  }

  return url.origin;
}

export async function signUpAction(
  _previousState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const fullName = getStringField(formData, "fullName").trim();
  const email = getStringField(formData, "email").trim().toLowerCase();
  const password = getStringField(formData, "password");
  const confirmPassword = getStringField(formData, "confirmPassword");

  if (fullName.length < 2 || fullName.length > 100) {
    return {
      tone: "error",
      message: "Enter your full name using 2 to 100 characters.",
    };
  }

  if (!isValidEmail(email)) {
    return { tone: "error", message: "Enter a valid email address." };
  }

  if (password.length < 8 || password.length > 128) {
    return {
      tone: "error",
      message: "Your password must be between 8 and 128 characters.",
    };
  }

  if (password !== confirmPassword) {
    return { tone: "error", message: "Your passwords do not match." };
  }

  let shouldRedirectToAccount = false;

  try {
    const origin = await getEmailRedirectOrigin();
    const emailRedirectTo = new URL("/auth/confirm", origin);
    emailRedirectTo.searchParams.set("next", "/account");

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: emailRedirectTo.toString(),
      },
    });

    if (error) {
      console.error("EVENTORA signup failed.", error);
      return {
        tone: "error",
        message:
          "We could not create your account. Try logging in or use a different email address.",
      };
    }

    shouldRedirectToAccount = Boolean(data.session);
  } catch (error) {
    console.error("EVENTORA signup could not reach Supabase.", error);
    return {
      tone: "error",
      message:
        "Account creation is temporarily unavailable. Please try again later.",
    };
  }

  if (shouldRedirectToAccount) {
    redirect("/account");
  }

  return {
    tone: "success",
    message:
      "Your account was created. Check your email for a confirmation link before logging in.",
  };
}

export async function signInAction(
  _previousState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = getStringField(formData, "email").trim().toLowerCase();
  const password = getStringField(formData, "password");

  if (!isValidEmail(email)) {
    return { tone: "error", message: "Enter a valid email address." };
  }

  if (password.length === 0) {
    return { tone: "error", message: "Enter your password." };
  }

  if (password.length > 128) {
    return {
      tone: "error",
      message: "Your password must be 128 characters or fewer.",
    };
  }

  let redirectPath = getSafeRedirectPath(
    getStringField(formData, "redirectTo"),
  );

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error("EVENTORA login failed.", error);
      return {
        tone: "error",
        message:
          error.code === "email_not_confirmed"
            ? "Please confirm your email address before logging in."
            : "We could not sign you in. Check your email and password, then try again.",
      };
    }

    if (!data.session) {
      return {
        tone: "error",
        message: "We could not start your session. Please try again.",
      };
    }

    redirectPath = getSafeRedirectPath(
      getStringField(formData, "redirectTo"),
    );
  } catch (error) {
    console.error("EVENTORA login could not reach Supabase.", error);
    return {
      tone: "error",
      message: "Login is temporarily unavailable. Please try again later.",
    };
  }

  redirect(redirectPath);
}

export async function signOutAction() {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut({ scope: "local" });

  if (error) {
    console.error("EVENTORA logout failed.", error);
    redirect("/account?error=logout");
  }

  redirect("/");
}
