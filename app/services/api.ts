import { ApplicationSettings } from '@nativescript/core';

const BASE = 'https://api.aiagent007.fun/api/';
const TOKEN_KEY = 'agent007_token';
/** Délai maximal d'une requête : sans lui, l'application attendrait indéfiniment un serveur muet. */
const TIMEOUT_MS = 10000;

export type Student = { da: string; name: string; group: string; program: string };
export type LoginResponse = { token: string; student: Student };
export type MeResponse = Student & { code_secret: string };
export type ApiError = Error & { status?: number };

export function saveToken(token: string) {
  ApplicationSettings.setString(TOKEN_KEY, token);
}

export function getToken(): string | null {
  return ApplicationSettings.getString(TOKEN_KEY, null);
}

export function clearToken() {
  ApplicationSettings.remove(TOKEN_KEY);
}

function httpError(status: number | undefined, message: string): ApiError {
  const err: ApiError = new Error(message);
  err.status = status;
  return err;
}

/**
 * Requête commune : délai maximal, jeton Bearer, et effacement du jeton sur 401.
 * Une erreur réseau sort sans `status` : l'interface affiche alors « Pas de connexion Internet ».
 */
async function request<T>(path: string, options: RequestInit = {}, withToken = true): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const headers: Record<string, string> = { 'Content-Type': 'application/json', ...((options.headers as Record<string, string>) || {}) };
  const token = withToken ? getToken() : null;
  if (token) headers['Authorization'] = `Bearer ${token}`;

  try {
    const res = await fetch(BASE + path, { ...options, headers, signal: controller.signal });
    if (!res.ok) {
      if (res.status === 401 && withToken) clearToken();
      throw httpError(res.status, res.statusText || `HTTP ${res.status}`);
    }
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

export async function login(da: string, password: string): Promise<LoginResponse> {
  const data = await request<LoginResponse>('auth/login/', { method: 'POST', body: JSON.stringify({ da, password }) }, false);
  if (data.token) saveToken(data.token);
  return data;
}

export async function me(): Promise<MeResponse> {
  if (!getToken()) throw httpError(401, 'No token');
  return request<MeResponse>('me/');
}

export default { login, me, saveToken, getToken, clearToken };
