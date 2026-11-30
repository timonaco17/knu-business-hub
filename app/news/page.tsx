"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import type { StudentNewsItem } from "@/app/api/student-news/route";

const OFFICIAL_STUDENT_NEWS_URL =
  "https://www.kongju.ac.kr/KNU/16909/subview.do";

export default function NewsPage() {
  const [items, setItems] = useState<StudentNewsItem[]>([]);
  const [fetchedAt, setFetchedAt] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [query, setQuery] = useState<string>("");

  const loadLiveNews = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/student-news", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok || !Array.isArray(data.items)) {
        throw new Error(data.error || "Failed to load KNU 학생소식.");
      }
      setItems(data.items);
      setFetchedAt(data.fetchedAt ?? new Date().toISOString());
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not sync live notices from Kongju National University."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLiveNews();
  }, [loadLiveNews]);

  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(trimmed) ||
        item.author.toLowerCase().includes(trimmed) ||
        item.date.toLowerCase().includes(trimmed)
    );
  }, [items, query]);

  const formattedSyncTime = useMemo(() => {
    if (!fetchedAt) return "";
    const parsed = new Date(fetchedAt);
    if (Number.isNaN(parsed.getTime())) return "";
    return parsed.toLocaleString("ko-KR", {
      timeZone: "Asia/Seoul",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  }, [fetchedAt]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="max-w-6xl w-full mx-auto px-6 py-10 flex-1 space-y-6">
        <section className="bg-[#0F2537] text-white rounded-2xl p-6 md:p-8 shadow-md">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-block bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                Live Sync • 국립공주대학교 학생소식
              </span>
              <h1 className="text-3xl md:text-4xl font-bold">
                KNU Student News (학생소식)
              </h1>
              <p className="text-slate-200 text-sm">
                Pulled live from the official Kongju National University Student
                News board so updates match the university site.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={loadLiveNews}
                disabled={loading}
                className="bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-[#0F2537] font-bold text-sm px-4 py-2.5 rounded-xl transition"
              >
                {loading ? "Syncing..." : "Refresh Live Feed"}
              </button>
              <a
                href={OFFICIAL_STUDENT_NEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-4 py-2.5 rounded-xl transition"
              >
                Open Official 학생소식 ↗
              </a>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
            <span>
              Source:{" "}
              <a
                href={OFFICIAL_STUDENT_NEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-amber-300"
              >
                kongju.ac.kr/KNU/16909/subview.do
              </a>
            </span>
            <span>
              {formattedSyncTime
                ? `Last synced (KST): ${formattedSyncTime}` : "Syncing with official board..."} </span> </div> </section>  <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4"> <div className="flex flex-wrap items-center justify-between gap-3"> <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search notices by title, department, or date..." className="w-full sm:w-80 px-4 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-[#003876]" /> <span className="text-xs font-semibold text-slate-500"> Showing {filteredItems.length} of {items.length} posts </span> </div>  {loading && items.length === 0 ? ( <div className="py-12 text-center text-sm text-slate-500"> Loading live posts from 공주대학교 학생소식... </div> ) : error ? ( <div className="rounded-xl border border-amber-300 bg-amber-50 p-6 text-center space-y-3"> <p className="text-sm font-semibold text-amber-950"> Could not load live notices automatically ({error}). </p> <div className="flex justify-center gap-3"> <button type="button" onClick={loadLiveNews} className="bg-[#003876] text-white text-xs font-bold px-4 py-2 rounded-lg" > Try Again </button> <a href={OFFICIAL_STUDENT_NEWS_URL} target="_blank" rel="noopener noreferrer" className="bg-white border border-slate-300 text-slate-800 text-xs font-bold px-4 py-2 rounded-lg" > View on KNU Website ↗ </a> </div> </div> ) : filteredItems.length === 0 ? ( <div className="py-10 text-center text-sm text-slate-500"> No matching 학생소식 posts found. </div> ) : ( <div className="overflow-x-auto"> <table className="w-full text-sm text-left border-collapse"> <thead> <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500"> <th className="py-3 px-3 w-20">No.</th> <th className="py-3 px-3">Title (제목)</th> <th className="py-3 px-3 w-40">Author</th> <th className="py-3 px-3 w-28">Date</th> <th className="py-3 px-3 w-20 text-right">Views</th> </tr> </thead> <tbody className="divide-y divide-slate-100"> {filteredItems.map((item) => ( <tr key={item.id} className={`hover:bg-slate-50 transition ${
                        item.pinned ? "bg-amber-50/50" : ""
                      }`}
                    >
                      <td className="py-3 px-3 font-semibold text-xs whitespace-nowrap">
                        {item.pinned ? (
                          <span className="inline-block bg-amber-100 text-amber-900 px-2 py-0.5 rounded-md">
                            {item.number}
                          </span>
                        ) : (
                          <span className="text-slate-500">{item.number}</span>
                        )}
                      </td>
                      <td className="py-3 px-3">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-slate-900 hover:text-[#003876] hover:underline"
                        >
                          {item.title}
                        </a>
                        {item.hasAttachment && (
                          <span className="ml-2 inline-block text-[11px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                            첨부
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                        {item.author}
                      </td>
                      <td className="py-3 px-3 text-slate-500 whitespace-nowrap">
                        {item.date}
                      </td>
                      <td className="py-3 px-3 text-slate-500 text-right whitespace-nowrap">
                        {item.views}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      <footer className="bg-[#003876] text-white py-6 px-6 text-sm">
        <div className="max-w-7xl mx-auto space-y-1">
          <p>
            32588 충청남도 공주시 공주대학로 56 공주대학교 인문사회과학대학
            301호
          </p>
          <p className="text-slate-200">
            전화: 041-850-8430 / 팩스: 041-850-8429 / 이메일:
            hak218@kongju.ac.kr
          </p>
        </div>
      </footer>
    </div>
  );
}