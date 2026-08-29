"use server";

import { createClient } from "@supabase/supabase-js";

// Deliberately permissive — this only needs to catch obviously malformed
// input before it reaches the database, not fully validate per RFC 5322.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const GENERIC_ERROR_MESSAGE = "Something went wrong on our end. Please try again shortly.";

export type WaitlistResult =
  | { status: "success" }
  | { status: "duplicate" }
  | { status: "error"; message: string };

// Server Action — this is the only place SUPABASE_SECRET_KEY is read. It
// never reaches the client bundle: the "use server" directive at the top
// of this file compiles every export here down to a POST reference on the
// client, keeping the implementation (and this key) server-only.
export async function joinWaitlist(formData: FormData): Promise<WaitlistResult> {
  // Honeypot: a field hidden from real visitors via CSS but still present
  // in the DOM for bots that blindly fill every input. Report success
  // without touching the database, so the bot has no signal it was caught.
  const honeypot = formData.get("company");
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return { status: "success" };
  }

  const rawEmail = formData.get("email");
  const email = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";

  if (!EMAIL_PATTERN.test(email)) {
    return { status: "error", message: "Enter a valid email address." };
  }

  // Trimmed defensively — a stray trailing newline or space from a
  // copy-paste into the Vercel dashboard is a common, hard-to-spot way for
  // an otherwise-correct key/URL to fail authentication.
  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY?.trim();

  if (!supabaseUrl || !supabaseSecretKey) {
    console.error("Waitlist: missing required environment variables", {
      hasSupabaseUrl: Boolean(supabaseUrl),
      hasSupabaseSecretKey: Boolean(supabaseSecretKey),
    });
    return { status: "error", message: GENERIC_ERROR_MESSAGE };
  }

  const supabase = createClient(supabaseUrl, supabaseSecretKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    db: { schema: "public" },
  });

  const { data: existing, error: lookupError } = await supabase
    .from("waitlist")
    .select("id")
    .eq("email", email)
    .maybeSingle();

  if (lookupError) {
    console.error("Waitlist: lookup query failed", {
      message: lookupError.message,
      code: lookupError.code,
      details: lookupError.details,
      hint: lookupError.hint,
    });
    return { status: "error", message: GENERIC_ERROR_MESSAGE };
  }

  if (existing) {
    return { status: "duplicate" };
  }

  const { error: insertError } = await supabase
    .from("waitlist")
    .insert({ email, source: "landing-page" });

  if (insertError) {
    // Unique-constraint race: another request inserted this email between
    // our lookup and this insert. Treat it the same as a duplicate.
    if (insertError.code === "23505") {
      return { status: "duplicate" };
    }
    console.error("Waitlist: insert failed", {
      message: insertError.message,
      code: insertError.code,
      details: insertError.details,
      hint: insertError.hint,
    });
    return { status: "error", message: GENERIC_ERROR_MESSAGE };
  }

  return { status: "success" };
}
