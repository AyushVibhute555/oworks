const RAW_ENQUIRY_ENDPOINT =
  (import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined)?.trim() || "";

/**
 * Resolves the configured HTTPS Google Apps Script webhook URL, or empty string if invalid/unset.
 */
export function getEnquiryEndpoint(): string {
  if (!RAW_ENQUIRY_ENDPOINT) return "";
  try {
    const parsed = new URL(RAW_ENQUIRY_ENDPOINT);
    return parsed.protocol === "https:" ? parsed.toString() : "";
  } catch {
    return "";
  }
}

export interface SheetEnquiryResponse {
  ok: boolean;
  reference?: string;
}

/**
 * Posts validated form data to the Google Apps Script webhook using text/plain to avoid CORS preflight.
 */
export async function submitToGoogleSheet(
  payload: Record<string, string>,
): Promise<SheetEnquiryResponse> {
  const endpoint = getEnquiryEndpoint();
  if (!endpoint) {
    throw new Error("MISSING_ENDPOINT");
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      ...payload,
      website: "",
      pageUrl:
        typeof window !== "undefined"
          ? window.location.origin + window.location.pathname
          : "",
    }),
  });

  if (!res.ok) {
    throw new Error("SUBMISSION_HTTP_ERROR");
  }

  const result = (await res.json()) as { ok?: unknown; reference?: unknown };
  if (!result.ok) {
    throw new Error("SUBMISSION_REJECTED");
  }

  return {
    ok: true,
    reference: typeof result.reference === "string" ? result.reference : undefined,
  };
}
