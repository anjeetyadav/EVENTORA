import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { connection } from "next/server";
import { signOutAction } from "@/app/(auth)/actions";
import { createClient } from "@/lib/supabase/server";

export default async function AuthNavigation() {
  let user: User | null = null;

  await connection();
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();

    if (error && error.name !== "AuthSessionMissingError") {
      console.error("MOMENTA could not read the homepage auth session.", error);
    } else {
      user = data.user;
    }
  } catch (error) {
    console.error("MOMENTA could not read the homepage auth session.", error);
  }

  if (!user) {
    return (
      <div className="flex items-center gap-3 sm:gap-5">
        <Link
          className="focus-ring hidden rounded-sm text-xs font-medium text-[#61564f] transition-colors hover:text-[var(--terracotta)] sm:inline-flex"
          href="/vendor/apply"
        >
          Become a vendor
        </Link>
        <Link
          className="focus-ring rounded-sm text-xs font-medium text-[#61564f] transition-colors hover:text-[var(--terracotta)]"
          href="/login"
        >
          Login
        </Link>
        <Link
          className="focus-ring inline-flex min-h-10 items-center justify-center rounded-full bg-[var(--terracotta)] px-4 text-xs font-medium text-white transition-colors hover:bg-[#843c2b] sm:px-5"
          href="/signup"
        >
          Sign up
        </Link>
      </div>
    );
  }

  const fullName =
    typeof user.user_metadata.full_name === "string"
      ? user.user_metadata.full_name.trim()
      : "";

  return (
    <div className="flex items-center gap-3 sm:gap-5">
      <Link
        className="focus-ring max-w-36 truncate rounded-sm text-xs font-medium text-[#61564f] transition-colors hover:text-[var(--terracotta)] sm:max-w-52"
        href="/account"
      >
        {fullName ? `Hi, ${fullName}` : "My account"}
      </Link>
      <form action={signOutAction}>
        <button
          className="focus-ring rounded-full border border-[var(--line)] px-4 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[#f4efe8]"
          type="submit"
        >
          Log out
        </button>
      </form>
    </div>
  );
}
