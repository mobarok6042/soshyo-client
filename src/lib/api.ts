import { authClient } from "./auth-client";
import { optimizeImage } from "./optimize-image";

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

// The token lasts 15 minutes. It is kept in memory only and renewed from the login session.
let token: { value: string; expiresAt: number } | null = null;

export const clearToken = () => {
  token = null;
};

async function getToken() {
  if (token && token.expiresAt > Date.now() + 30_000) return token.value;
  const { data, error } = await authClient.token();
  if (error || !data) throw new ApiError(error?.status ?? 401, "Please log in again.");
  const payload = JSON.parse(atob(data.token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
  token = { value: data.token, expiresAt: payload.exp * 1000 };
  return token.value;
}

type Options = { method?: "GET" | "POST" | "PATCH" | "DELETE"; body?: unknown; isPublic?: boolean };

/** Calls the Soshyo API. Sends the login token unless the route is public. */
export async function api<T>(path: string, { method = "GET", body, isPublic }: Options = {}): Promise<T> {
  const headers: Record<string, string> = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (!isPublic) headers.Authorization = `Bearer ${await getToken()}`;

  const response = await fetch(`/api${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (response.status === 204) return undefined as T;
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 401) clearToken();
    throw new ApiError(response.status, data?.message ?? "Something went wrong. Please try again.");
  }
  return data as T;
}

/** Shrinks a photo, sends it to Cloudinary with a signature from our server, and returns its address. */
export async function uploadImage(original: File): Promise<string> {
  const file = await optimizeImage(original);
  const { url, fields } = await api<{ url: string; fields: Record<string, string> }>("/uploads/signature", {
    method: "POST",
  });
  const form = new FormData();
  for (const [key, value] of Object.entries(fields)) form.append(key, value);
  form.append("file", file);
  const response = await fetch(url, { method: "POST", body: form });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.secure_url) throw new Error("The photo could not be uploaded.");
  return data.secure_url;
}

export const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Something went wrong. Please try again.";
