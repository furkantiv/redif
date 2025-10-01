import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE as string;

export async function fetchAPI<T>(path: string, params?: Record<string, any>) {
  const url = new URL(`${API_BASE}${path}`);
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      if (v === undefined || v === null) return;
      url.searchParams.set(k, String(v));
    });
  }
  const { data } = await axios.get(url.toString(), {
    headers: { "Content-Type": "application/json" },
  });
  return data as T;
}
