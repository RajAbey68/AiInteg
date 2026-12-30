import { describe, expect, it } from "vitest";
import {
  MAX_WHAT_TO_BUILD,
  PUBLIC_SUBMISSION_ERROR,
  getCorsHeaders,
  isAllowedMethod,
  isAllowedOrigin,
  publicErrorBody,
  validateIntakePayload,
} from "../../supabase/functions/lead-intake/intake";

const validPayload = {
  full_name: "Jane Smith",
  organisation: "Smith Corp",
  email: "jane@smithcorp.example",
  sector: "Legal",
  what_to_build: "Automate intake",
};

describe("lead-intake description length", () => {
  it("accepts a project description at the schema limit of 300 characters", () => {
    const result = validateIntakePayload({
      ...validPayload,
      what_to_build: "a".repeat(MAX_WHAT_TO_BUILD),
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.what_to_build).toHaveLength(300);
    }
  });

  it("rejects a project description longer than 300 characters instead of truncating it", () => {
    const tooLong = "a".repeat(MAX_WHAT_TO_BUILD + 1);
    const result = validateIntakePayload({
      ...validPayload,
      what_to_build: tooLong,
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toMatch(/300 characters max/i);
    }
  });

  it("does not silently keep only the first 300 characters of an oversized description", () => {
    const tooLong = `${"keep-me-".repeat(40)}TAIL-MUST-NOT-BE-DROPPED`;
    expect(tooLong.length).toBeGreaterThan(300);
    const result = validateIntakePayload({
      ...validPayload,
      what_to_build: tooLong,
    });
    expect(result.ok).toBe(false);
  });
});

describe("lead-intake public errors", () => {
  it("returns a generic client error and never echoes internal exception text", () => {
    const leaked = "Missing Supabase URL or Service Role Key in environment variables.";
    const body = publicErrorBody(new Error(leaked));
    expect(body).toEqual({ success: false, error: PUBLIC_SUBMISSION_ERROR });
    expect(JSON.stringify(body)).not.toContain("Supabase");
    expect(JSON.stringify(body)).not.toContain("Service Role");
    expect(body.error).not.toBe(leaked);
  });

  it("returns the same generic error for database-shaped failures", () => {
    const body = publicErrorBody({ message: "duplicate key value violates unique constraint" });
    expect(body.error).toBe(PUBLIC_SUBMISSION_ERROR);
    expect(body.error).not.toMatch(/duplicate key/i);
  });
});

describe("lead-intake CORS and methods", () => {
  it("allows the production site origins and local development hosts", () => {
    expect(isAllowedOrigin("https://ai-integ.com")).toBe(true);
    expect(isAllowedOrigin("https://www.ai-integ.com")).toBe(true);
    expect(isAllowedOrigin("https://asimov-ai.org")).toBe(true);
    expect(isAllowedOrigin("http://localhost:5173")).toBe(true);
    expect(isAllowedOrigin("http://127.0.0.1:4173")).toBe(true);
  });

  it("rejects prefix-confused localhost origins and unrelated sites", () => {
    expect(isAllowedOrigin("http://localhost:80.evil.example")).toBe(false);
    expect(isAllowedOrigin("http://localhost.evil.example")).toBe(false);
    expect(isAllowedOrigin("https://evil.example")).toBe(false);
    expect(isAllowedOrigin("http://ai-integ.com")).toBe(false);
    expect(isAllowedOrigin("")).toBe(false);
  });

  it("reflects an allowed Origin and falls back to the canonical site otherwise", () => {
    const allowed = getCorsHeaders(
      new Request("https://example.invalid/lead-intake", {
        headers: { origin: "https://www.ai-integ.com" },
      })
    );
    expect(allowed["Access-Control-Allow-Origin"]).toBe("https://www.ai-integ.com");

    const rejected = getCorsHeaders(
      new Request("https://example.invalid/lead-intake", {
        headers: { origin: "http://localhost:80.evil.example" },
      })
    );
    expect(rejected["Access-Control-Allow-Origin"]).toBe("https://ai-integ.com");
  });

  it("allows only POST and OPTIONS", () => {
    expect(isAllowedMethod("POST")).toBe(true);
    expect(isAllowedMethod("OPTIONS")).toBe(true);
    expect(isAllowedMethod("GET")).toBe(false);
    expect(isAllowedMethod("PUT")).toBe(false);
  });
});
