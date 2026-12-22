import AuthForm from "@/components/auth-form";
import type { AuthFormState } from "@/lib/auth/form-state";
import { getSafeRedirectPath } from "@/lib/auth/redirect";

type LoginSearchParams = {
  error?: string;
  message?: string;
  next?: string;
  notice?: string;
};

function getLoginNotice(searchParams: LoginSearchParams): AuthFormState {
  if (searchParams.error === "confirmation") {
    return {
      tone: "error",
      message:
        "That confirmation link is invalid or has expired. Sign up again to request a new email.",
    };
  }

  if (searchParams.error === "session") {
    return {
      tone: "error",
      message: "We could not verify your session. Please log in again.",
    };
  }

  if (searchParams.message === "verified") {
    return {
      tone: "success",
      message: "Your email is confirmed. You can now sign in.",
    };
  }

  if (searchParams.notice === "password-reset") {
    return {
      tone: "info",
      message: "Password reset is not available yet.",
    };
  }

  if (searchParams.notice === "confirm-email") {
    return {
      tone: "info",
      message: "Confirm your email address before applying to become a vendor.",
    };
  }

  return { tone: null, message: "" };
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<LoginSearchParams>;
}) {
  const params = await searchParams;

  return (
    <AuthForm
      initialState={getLoginNotice(params)}
      mode="login"
      redirectTo={getSafeRedirectPath(params.next)}
    />
  );
}
