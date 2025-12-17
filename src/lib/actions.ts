"use server";

import { headers } from "next/headers";

async function getApiUrl() {
  try {
    const hdrs = await headers();
    const host = hdrs.get("x-forwarded-host") ?? hdrs.get("host");
    const protocol = hdrs.get("x-forwarded-proto") ?? "http";
    if (host) return `${protocol}://${host}`;
  } catch {
    // ignore - no request context
  }

  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
}

async function fetchWithAuth(endpoint: string, options: RequestInit = {}) {
  const apiUrl = await getApiUrl();
  const secret = process.env.API_SECRET;
  const requestHeaders = new Headers(options.headers);
  if (secret) requestHeaders.set("x-api-key", secret);

  return fetch(`${apiUrl}${endpoint}`, {
    ...options,
    headers: requestHeaders,
  });
}

export async function getClicks(): Promise<number> {
  try {
    const res = await fetchWithAuth("/api/clicks");
    const data = await res.json();
    return data.count ?? 0;
  } catch {
    return 0;
  }
}

export async function incrementClicks(): Promise<number> {
  try {
    const res = await fetchWithAuth("/api/clicks", { method: "POST" });
    const data = await res.json();
    return data.count ?? 0;
  } catch {
    return 0;
  }
}

interface Commit {
  repo: string;
  message: string;
  url: string;
}

export async function getCommits(): Promise<Commit[]> {
  try {
    const res = await fetchWithAuth("/api/commits");
    const data = await res.json();
    if (data.error) return [];
    return data;
  } catch {
    return [];
  }
}
