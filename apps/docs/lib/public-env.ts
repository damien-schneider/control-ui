import { siteConfig } from "@/lib/site-config";

const defaultRegistryUrl = siteConfig.url.origin;

const configuredRegistryUrl = process.env.NEXT_PUBLIC_REGISTRY_URL?.trim();
const configuredHostname = configuredRegistryUrl ? new URL(configuredRegistryUrl).hostname : undefined;
const configuredIsLocal = configuredHostname === "localhost" || configuredHostname === "127.0.0.1";
const registryUrl =
  process.env.NODE_ENV === "production" && configuredIsLocal ? defaultRegistryUrl : configuredRegistryUrl || defaultRegistryUrl;

// Browser code imports these values instead of `env`, which validates the same values with zod while the site builds.
export const publicEnv = {
  NEXT_PUBLIC_REGISTRY_URL: registryUrl.replace(/\/$/, ""),
  NEXT_PUBLIC_REFLET_PUBLIC_KEY: process.env.NEXT_PUBLIC_REFLET_PUBLIC_KEY || undefined,
};
