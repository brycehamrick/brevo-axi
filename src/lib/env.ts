import { AxiError } from "axi-sdk-js";

export const DEFAULT_API_URL = "https://api.brevo.com/v3";

export interface BrevoConfig {
  /** v3 API key sent as the `api-key` header. */
  apiKey?: string;
  /** Fixed Brevo v3 REST base URL. */
  apiUrl: string;
}

/** Redact anything that looks like a Brevo credential from error text. */
export function redact(text: string, secret?: string): string {
  let out = text.replace(/\bxkeysib-[A-Za-z0-9_-]{8,}\b/g, "***");
  out = out.replace(/\bBearer\s+([A-Za-z0-9._~+/=-]{20,})\b/g, "Bearer ***");
  out = out.replace(/\bapi-key['"]?\s*[:=]\s*['"]?([A-Za-z0-9._~+/=-]{20,})/gi, "api-key: ***");
  if (secret && secret.length >= 4) {
    out = out.split(secret).join("***");
  }
  return out;
}

export function resolveConfig(env: NodeJS.ProcessEnv = process.env): BrevoConfig {
  const apiKey = env["BREVO_API_KEY"]?.trim() || undefined;
  if (apiKey !== undefined && apiKey.length === 0) {
    throw new AxiError(
      "BREVO_API_KEY is set but empty",
      "VALIDATION_ERROR",
      ["Export a real v3 API key (xkeysib-...) from Brevo > SMTP & API > API Keys"],
    );
  }
  return { apiKey, apiUrl: DEFAULT_API_URL };
}
