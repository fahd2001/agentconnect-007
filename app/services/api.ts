import { ApplicationSettings } from '@nativescript/core';

const BASE = 'https://api.aiagent007.fun/api/';
const TOKEN_KEY = 'agent007_token';

export type Student = { da: string; name: string; group: string; program: string };
export type LoginResponse = { token: string; student: Student };
export type MeResponse = Student & { code_secret: string };

export function saveToken(token: string) {
  ApplicationSettings.setString(TOKEN_KEY, token);
}

export function getToken(): string | null {
  return ApplicationSettings.getString(TOKEN_KEY, null);
}

export function clearToken() {
  ApplicationSettings.remove(TOKEN_KEY);
}

async function request(path: string, options: RequestInit = {}) {
  const url = BASE + path;
  const token = getToken();
  const headers: any = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(url, { ...options, headers });
  if (!res.ok) {
    if (res.status === 401) {
      clearToken();
      const txt = await res.text();
      const err: any = new Error(txt || res.statusText || 'Unauthorized');
      err.status = 401;
      throw err;
    }
    const txt = await res.text();
    const err: any = new Error(txt || res.statusText || `HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

export async function login(da: string, password: string): Promise<LoginResponse> {
  const res = await fetch(BASE + 'auth/login/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ da, password }),
  });

  if (!res.ok) {
    const txt = await res.text();
    const err: any = new Error(txt || res.statusText || `HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }

  const data = (await res.json()) as LoginResponse;
  if (data.token) saveToken(data.token);
  return data;
}

export async function me(): Promise<MeResponse> {
  const token = getToken();
  if (!token) {
    const err: any = new Error('No token');
    err.status = 401;
    throw err;
  }
  return request('me/');
}

export default { login, me, saveToken, getToken, clearToken };
