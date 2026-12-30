export const MAX_WHAT_TO_BUILD = 300;
export const MAX_EMAIL_LENGTH = 254;
export const PUBLIC_SUBMISSION_ERROR = "Submission failed. Please try again.";
export const CANONICAL_ORIGIN = "https://ai-integ.com";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PRODUCTION_HOSTS = new Set(["ai-integ.com", "www.ai-integ.com", "asimov-ai.org"]);
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1"]);

export type IntakePayload = {
  full_name?: unknown;
  organisation?: unknown;
  email?: unknown;
  sector?: unknown;
  what_to_build?: unknown;
  concern?: unknown;
  fax_number?: unknown;
  referral_source?: unknown;
  skool_tier?: unknown;
  priority_callback?: unknown;
};

export type ValidIntake = {
  full_name: string;
  organisation: string;
  email: string;
  sector: string;
  what_to_build: string;
  priority_callback: boolean;
  referral_source: string;
  skool_tier: string;
};

export type ValidationResult = { ok: true; value: ValidIntake } | { ok: false; error: string };

export function isAllowedMethod(method: string): boolean {
  return method === "POST" || method === "OPTIONS";
}

export function isAllowedOrigin(origin: string): boolean {
  if (!origin) {
    return false;
  }
  try {
    const url = new URL(origin);
    if (url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
      return false;
    }
    if (PRODUCTION_HOSTS.has(url.hostname)) {
      return url.protocol === "https:";
    }
    if (LOCAL_HOSTS.has(url.hostname)) {
      return url.protocol === "http:";
    }
    return false;
  } catch {
    return false;
  }
}

export function getCorsHeaders(req: Request): Record<string, string> {
  const origin = req.headers.get("origin") || "";
  const allowOrigin = isAllowedOrigin(origin) ? origin : CANONICAL_ORIGIN;
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  };
}

export function publicErrorBody(_error: unknown): { success: false; error: string } {
  return { success: false, error: PUBLIC_SUBMISSION_ERROR };
}

export function validateIntakePayload(payload: IntakePayload): ValidationResult {
  const email = payload.email;
  if (typeof email !== "string" || email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return { ok: false, error: "Valid email required" };
  }

  const freeText = String(payload.what_to_build || payload.concern || "");
  if (freeText.length > MAX_WHAT_TO_BUILD) {
    return {
      ok: false,
      error: "Project description too long (300 characters max)",
    };
  }

  return {
    ok: true,
    value: {
      full_name: String(payload.full_name || "Anonymous Prospect"),
      organisation: String(payload.organisation || ""),
      email,
      sector: String(payload.sector || ""),
      what_to_build: freeText || "Not specified",
      priority_callback: Boolean(payload.priority_callback),
      referral_source: String(payload.referral_source || ""),
      skool_tier: String(payload.skool_tier || ""),
    },
  };
}
