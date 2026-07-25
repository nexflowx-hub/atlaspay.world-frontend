export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api/v1";

type Envelope<T> = {
  success: boolean;
  data?: T;
  error?: { message: string };
};

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    credentials: "include",
    headers: { "content-type": "application/json", ...init.headers },
  });
  const payload = (await response.json()) as Envelope<T>;
  if (!response.ok || !payload.success || payload.data === undefined) {
    throw new Error(payload.error?.message ?? "Não foi possível concluir o pedido.");
  }
  return payload.data;
}

export const getToken = () =>
  typeof window === "undefined"
    ? null
    : window.localStorage.getItem("atlaspay_access_token");
export const saveToken = (token: string) =>
  window.localStorage.setItem("atlaspay_access_token", token);
export const clearToken = () =>
  window.localStorage.removeItem("atlaspay_access_token");
