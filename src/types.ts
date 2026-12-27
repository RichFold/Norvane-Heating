import type { OAuthHelpers } from "@cloudflare/workers-oauth-provider";

export interface Env {
  ASSETS: Fetcher;
  OAUTH_KV: KVNamespace;
  OAUTH_PROVIDER: OAuthHelpers;
  TOOL_LOG: DurableObjectNamespace<import("./analytics").ToolLog>;
  RATE_GUARD: DurableObjectNamespace<import("./limits").RateGuard>;
  /** Optional. Without it the Worker generates a signing secret and keeps it in KV. */
  COOKIE_SECRET?: string;
  PUBLIC_URL: string;
  WEBMCP_OT_TOKEN?: string;
  GTM_ID?: string;
}

/** What is stored with an OAuth grant and with a portal session. */
export interface EngineerProps {
  regNumber: string;
  name: string;
}

export const NOTICE = "Fictional demo data. Not for real gas work.";
export const ENGINEER_POINTER =
  "Registered engineers can get the full diagnostic through the Norvane engineer connector or portal.";
