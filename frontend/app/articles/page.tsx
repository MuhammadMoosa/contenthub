"use client";

import { useCallback, useEffect, useState } from "react";

import { ArticleForm } from "@/components/ArticleForm";
import { AuthGuard } from "@/components/AuthGuard";
import { api } from "@/services/api";
import type { Article, ArticleInput, ArticleStatus } from "@/utils/types";

function StatusBadge({ status }: { status: ArticleStatus }) {
  const styles =
    status === "published"
      ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
      : "bg-amber-50 text-amber-700 ring-amber-600/20";

  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${styles}`}>
      {status}
    </span>
  );
}

function ArticlesContent() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [filter, setFilter] = useState<ArticleStatus | "all">("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<Article | null>(null);
  const [creating, setCreating] = useState(false);

  const loadArticles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.listArticles(filter === "all" ? undefined : filter);
      setArticles(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load articles");
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    void loadArticles();
  }, [loadArticles]);

  const handleCreate = async (payload: ArticleInput) => {
    await api.createArticle(payload);
    setCreating(false);
    await loadArticles();
  };

  const handleUpdate = async (payload: ArticleInput) => {
    if (!editing) return;
    await api.updateArticle(editing.id, payload);
    setEditing(null);
    await loadArticles();
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this article?")) return;
    try {
      await api.deleteArticle(id);
      await loadArticles();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete article");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Articles</h1>
          <p className="mt-1 text-sm text-slate-500">Create, edit, and publish your content</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as ArticleStatus | "all")}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="all">All</option>
            <option value="draft">Drafts</option>
            <option value="published">Published</option>
          </select>
          <button
            type="button"
            onClick={() => {
              setEditing(null);
              setCreating(true);
            }}
            className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            New article
          </button>
        </div>
      </div>

      {creating ? (
        <ArticleForm onSubmit={handleCreate} onCancel={() => setCreating(false)} />
      ) : null}

      {editing ? (
        <ArticleForm
          initial={editing}
          onSubmit={handleUpdate}
          onCancel={() => setEditing(null)}
        />
      ) : null}

      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      {loading ? (
        <p className="text-slate-600">Loading articles…</p>
      ) : articles.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
          No articles yet. Create your first one.
        </div>
      ) : (
        <ul className="divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-white">
          {articles.map((article) => (
            <li key={article.id} className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="truncate font-medium text-slate-900">{article.title}</h2>
                  <StatusBadge status={article.status} />
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                  {article.content || "No content"}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Views: {article.view_count} · Updated{" "}
                  {new Date(article.updated_at).toLocaleString()}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCreating(false);
                    setEditing(article);
                  }}
                  className="rounded-md border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(article.id)}
                  className="rounded-md border border-red-200 px-3 py-1.5 text-sm text-red-700 hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function ArticlesPage() {
  return (
    <AuthGuard>
      <ArticlesContent />
    </AuthGuard>
  );
}
