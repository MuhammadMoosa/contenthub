import { clearToken, getToken } from "@/utils/auth";
import type {
  AnalyticsSummary,
  Article,
  ArticleInput,
  ArticleStatus,
  User,
} from "@/utils/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  auth = true
): Promise<T> {
  const headers = new Headers(options.headers || {});
  if (!headers.has("Content-Type") && options.body) {
    headers.set("Content-Type", "application/json");
  }

  if (auth) {
    const token = getToken();
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    clearToken();
  }

  if (!response.ok) {
    let detail = "Request failed";
    try {
      const data = await response.json();
      detail = data.detail || detail;
    } catch {
      // ignore parse errors
    }
    throw new ApiError(
      typeof detail === "string" ? detail : JSON.stringify(detail),
      response.status
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export const api = {
  register(email: string, password: string) {
    return request<User>(
      "/api/auth/register",
      {
        method: "POST",
        body: JSON.stringify({ email, password }),
      },
      false
    );
  },

  login(email: string, password: string) {
    return request<{ access_token: string; token_type: string }>(
      "/api/auth/login",
      {
        method: "POST",
        body: JSON.stringify({ email, password }),
      },
      false
    );
  },

  me() {
    return request<User>("/api/auth/me");
  },

  getAnalytics() {
    return request<AnalyticsSummary>("/api/analytics/summary");
  },

  listArticles(status?: ArticleStatus) {
    const query = status ? `?status=${status}` : "";
    return request<Article[]>(`/api/articles${query}`);
  },

  createArticle(payload: ArticleInput) {
    return request<Article>("/api/articles", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  updateArticle(id: number, payload: Partial<ArticleInput>) {
    return request<Article>(`/api/articles/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  },

  deleteArticle(id: number) {
    return request<void>(`/api/articles/${id}`, { method: "DELETE" });
  },
};

export { ApiError };
