"use client";

import React, { createContext, useContext, useMemo } from "react";

export function isNativeAppOrigin(): boolean {
  if (typeof window === "undefined") return false;
  const proto = window.location.protocol;
  const host = window.location.hostname;
  return (
    proto === "capacitor:" ||
    proto === "tauri:" ||
    host === "tauri.localhost" ||
    Boolean((window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.()) ||
    Boolean((window as unknown as { __TAURI_INTERNALS__?: unknown }).__TAURI_INTERNALS__)
  );
}

export function getDefaultApiBaseUrl(): string {
  const envUrl =
    typeof import.meta !== "undefined" &&
    (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_API_BASE_URL;
  return normalizeApiBaseUrl(envUrl || "");
}

export function normalizeApiBaseUrl(baseUrl?: string): string {
  if (!baseUrl) return "";
  return baseUrl.trim().replace(/\/+$/, "");
}

export function resolveApiUrl(path: string, apiBaseUrl = ""): string {
  const cleanBase = normalizeApiBaseUrl(apiBaseUrl) || getDefaultApiBaseUrl();
  if (!cleanBase) return path;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}

interface ApiConfigContextValue {
  apiBaseUrl: string;
  apiUrl: (path: string) => string;
}

const ApiConfigContext = createContext<ApiConfigContextValue>({
  apiBaseUrl: getDefaultApiBaseUrl(),
  apiUrl: (path: string) => resolveApiUrl(path)
});

export const ApiConfigProvider: React.FC<{
  apiBaseUrl?: string;
  children: React.ReactNode;
}> = ({ apiBaseUrl = "", children }) => {
  const normalized = normalizeApiBaseUrl(apiBaseUrl) || getDefaultApiBaseUrl();

  const value = useMemo<ApiConfigContextValue>(
    () => ({
      apiBaseUrl: normalized,
      apiUrl: (path: string) => resolveApiUrl(path, normalized)
    }),
    [normalized]
  );

  return (
    <ApiConfigContext.Provider value={value}>
      {children}
    </ApiConfigContext.Provider>
  );
};

export function useApiConfig(): ApiConfigContextValue {
  return useContext(ApiConfigContext);
}
