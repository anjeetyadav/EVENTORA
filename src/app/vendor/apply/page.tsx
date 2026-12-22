import Link from "next/link";
import { redirect } from "next/navigation";
import VendorApplicationForm from "@/components/vendor-application-form";
import { createClient } from "@/lib/supabase/server";

type CategoryOption = {
  id: string;
  name: string;
};

type CityOption = {
  id: string;
  name: string;
  state: string;
};

function PageMessage({
  message,
  title,
}: {
  message: string;
  title: string;
}) {
  return (
    <section className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-6 sm:p-9">
      <p className="text-[10px] font-semibold tracking-[0.2em] text-[var(--terracotta)]">
        VENDOR REGISTRATION
      </p>
      <h1 className="serif mt-3 text-3xl text-[var(--ink)]">{title}</h1>
      <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{message}</p>
      <Link
        className="focus-ring mt-6 inline-flex min-h-10 items-center rounded-full border border-[var(--line)] px-4 text-xs font-medium text-[var(--ink)] hover:bg-[#f4efe8]"
        href="/account"
      >
        Back to your account
      </Link>
    </section>
  );
}

export default async function VendorApplyPage() {
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError?.name !== "AuthSessionMissingError" && authError) {
    console.error("Could not verify access to vendor registration.", authError);
  }

  if (!authData.user) {
    redirect("/login?next=%2Fvendor%2Fapply");
  }

  if (!authData.user.email_confirmed_at) {
    redirect("/login?next=%2Fvendor%2Fapply&notice=confirm-email");
  }

  const [categoryResult, cityResult, pendingResult] = await Promise.all([
    supabase
      .from("categories")
      .select("id, name")
      .eq("is_active", true)
      .order("name"),
    supabase
      .from("cities")
      .select("id, name, state")
      .eq("is_active", true)
      .order("name"),
    supabase
      .from("vendors")
      .select("business_name")
      .eq("verification_status", "pending")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);

  if (categoryResult.error || cityResult.error || pendingResult.error) {
    console.error("Could not load vendor application options.", {
      categories: categoryResult.error,
      cities: cityResult.error,
      existingApplication: pendingResult.error,
    });

    return (
      <main className="min-h-screen bg-[var(--background)] px-4 py-8 sm:px-8 sm:py-12">
        <div className="mx-auto max-w-[820px]">
          <PageMessage
            title="Registration is temporarily unavailable."
            message="We could not load the application details right now. Please try again later."
          />
        </div>
      </main>
    );
  }

  const categories = (categoryResult.data ?? []) as CategoryOption[];
  const cities = (cityResult.data ?? []) as CityOption[];
  const pendingApplication = pendingResult.data;

  return (
    <main className="min-h-screen bg-[var(--background)] px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-[960px]">
        <Link
          className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.14em] text-[var(--ink)] focus-ring"
          href="/"
        >
          MOMENTA
        </Link>

        <header className="my-8 max-w-2xl sm:my-10">
          <p className="text-[10px] font-semibold tracking-[0.2em] text-[var(--terracotta)]">
            FOR EVENT PROFESSIONALS
          </p>
          <h1 className="serif mt-3 text-4xl leading-tight text-[var(--ink)] sm:text-5xl">
            Bring your business to MOMENTA.
          </h1>
          <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
            Share a few details about your business. Applications are reviewed
            before vendor listings can be published.
          </p>
        </header>

        {pendingApplication ? (
          <PageMessage
            title="Your application is under review."
            message={`${pendingApplication.business_name} has a pending application. You can follow its status from your account.`}
          />
        ) : categories.length === 0 || cities.length === 0 ? (
          <PageMessage
            title="Registration is not available yet."
            message={
              categories.length === 0
                ? "There are no active business categories available right now."
                : "There are no active cities available right now."
            }
          />
        ) : (
          <VendorApplicationForm
            categories={categories}
            cities={cities.map((city) => ({
              id: city.id,
              name: city.name,
              detail: city.state,
            }))}
          />
        )}
      </div>
    </main>
  );
}
