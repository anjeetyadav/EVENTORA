"use server";

import { randomUUID } from "node:crypto";
import { createClient } from "@/lib/supabase/server";
import type { AuthFormState } from "@/lib/auth/form-state";

function getStringField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
    value,
  );
}

function isValidEmail(value: string) {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function normalizeIndianPhone(value: string) {
  const compact = value.replace(/[\s()-]/g, "");
  const digits = compact.startsWith("+")
    ? compact.slice(1)
    : compact;
  const nationalNumber =
    digits.length === 10
      ? digits
      : digits.startsWith("91") && digits.length === 12
        ? digits.slice(2)
        : "";

  return /^[6-9]\d{9}$/.test(nationalNumber)
    ? `+91${nationalNumber}`
    : null;
}

function createBusinessSlug(businessName: string) {
  const base = businessName
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/g, "");

  return `${base || "vendor"}-${randomUUID().slice(0, 8)}`;
}

function errorState(message: string): AuthFormState {
  return { tone: "error", message };
}

export async function submitVendorApplicationAction(
  _previousState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const businessName = getStringField(formData, "businessName");
  const categoryId = getStringField(formData, "categoryId");
  const description = getStringField(formData, "description");
  const contactEmail = getStringField(formData, "contactEmail").toLowerCase();
  const contactPhone = normalizeIndianPhone(
    getStringField(formData, "contactPhone"),
  );
  const cityId = getStringField(formData, "cityId");
  const locality = getStringField(formData, "locality");
  const address = getStringField(formData, "address");

  if (businessName.length < 2 || businessName.length > 120) {
    return errorState("Business name must be between 2 and 120 characters.");
  }

  if (!isUuid(categoryId)) {
    return errorState("Choose a valid business category.");
  }

  if (description.length < 20 || description.length > 2000) {
    return errorState(
      "Business description must be between 20 and 2,000 characters.",
    );
  }

  if (!isValidEmail(contactEmail)) {
    return errorState("Enter a valid business contact email.");
  }

  if (!contactPhone) {
    return errorState(
      "Enter a valid 10-digit Indian business phone number, optionally with +91.",
    );
  }

  if (!isUuid(cityId)) {
    return errorState("Choose a valid city.");
  }

  if (locality.length < 2 || locality.length > 120) {
    return errorState("Locality must be between 2 and 120 characters.");
  }

  if (address.length < 10 || address.length > 500) {
    return errorState("Business address must be between 10 and 500 characters.");
  }

  try {
    const supabase = await createClient();
    const { data: authData, error: authError } = await supabase.auth.getUser();

    if (authError || !authData.user) {
      return errorState("Please log in before submitting an application.");
    }

    if (!authData.user.email_confirmed_at) {
      return errorState(
        "Confirm your email address before submitting an application.",
      );
    }

    const { data: existingApplication, error: existingError } = await supabase
      .from("vendors")
      .select("id")
      .eq("verification_status", "pending")
      .limit(1)
      .maybeSingle();

    if (existingError) {
      console.error("Could not check for an existing vendor application.", existingError);
      return errorState(
        "We could not check your application status. Please try again.",
      );
    }

    if (existingApplication) {
      return {
        tone: "info",
        message:
          "You already have an application awaiting review. You can check its status from your account.",
      };
    }

    const { data: vendorId, error } = await supabase.rpc(
      "eventora_submit_vendor_application",
      {
        p_business_name: businessName,
        p_slug: createBusinessSlug(businessName),
        p_description: description,
        p_category_id: categoryId,
        p_contact_email: contactEmail,
        p_contact_phone: contactPhone,
        p_city_id: cityId,
        p_locality: locality,
        p_address: address,
      },
    );

    if (error) {
      console.error("Vendor application submission failed.", error);
      if (error.code === "23505") {
        return {
          tone: "info",
          message:
            "An application for this account is already being submitted. Check your account before trying again.",
        };
      }

      if (error.code === "22023") {
        return errorState(
          "The selected category or city is no longer available, or some details are invalid. Review the form and try again.",
        );
      }

      return errorState(
        "We could not submit your application right now. Please try again later.",
      );
    }

    if (typeof vendorId !== "string" || !isUuid(vendorId)) {
      console.error("Vendor application RPC returned no valid vendor ID.");
      return errorState(
        "We could not confirm your application. Please check your account before trying again.",
      );
    }

    return {
      tone: "success",
      message:
        "Your vendor application has been submitted and is pending review. You can check its status from your account.",
    };
  } catch (error) {
    console.error("Vendor application submission could not reach Supabase.", error);
    return errorState(
      "Application submission is temporarily unavailable. Please try again later.",
    );
  }
}
