import Link from "next/link";
import { redirect } from "next/navigation";
import { signOutAction } from "@/app/(auth)/actions";
import { createClient } from "@/lib/supabase/server";

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();

  const sessionMissing = error?.name === "AuthSessionMissingError";

  if (error && !sessionMissing) {
    console.error("EVENTORA could not verify the account session.", error);
  }

  if ((error && !sessionMissing) || !data.user) {
    redirect("/login?next=/account");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", data.user.id)
    .maybeSingle();

  if (profileError) {
    console.error("EVENTORA could not load the account profile.", profileError);
  }

  const params = await searchParams;
  const fullName =
    typeof profile?.full_name === "string" ? profile.full_name : null;

  return (
    <main className="min-h-screen bg-[var(--background)] px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-[760px]">
        <Link
          className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.14em] text-[var(--ink)] focus-ring"
          href="/"
        >
          EVENTORA
        </Link>

        <section className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-6 shadow-[0_16px_48px_rgba(61,43,34,0.07)] sm:p-10">
          <p className="text-[10px] font-semibold tracking-[0.2em] text-[var(--terracotta)]">
            YOUR EVENTORA
          </p>
          <h1 className="serif mt-3 text-4xl text-[var(--ink)]">
            Welcome{fullName ? `, ${fullName}` : ""}
          </h1>
          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
            Signed in as {data.user.email}.
          </p>

          {params.message === "verified" ? (
            <p
              className="mt-6 rounded-xl border border-[#c9d8c6] bg-[#eff5ed] px-4 py-3 text-sm text-[#405d3e]"
              role="status"
            >
              Your email address has been confirmed.
            </p>
          ) : null}

          {params.error === "logout" ? (
            <p className="mt-6 rounded-xl border border-[#e4c4b8] bg-[#fff1ec] px-4 py-3 text-sm text-[#8b3e2d]" role="alert">
              We could not sign you out. Please try again.
            </p>
          ) : null}

          {profileError ? (
            <p className="mt-6 text-sm text-[var(--muted)]" role="status">
              Your profile details are temporarily unavailable.
            </p>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              className="focus-ring inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--line)] px-5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[#f4efe8]"
              href="/"
            >
              Back to EVENTORA
            </Link>
            <form action={signOutAction}>
              <button
                className="focus-ring inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--terracotta)] px-5 text-sm font-medium text-white transition-colors hover:bg-[#843c2b]"
                type="submit"
              >
                Log out
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}
