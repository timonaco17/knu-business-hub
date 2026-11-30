import { NextResponse } from "next/server";

export interface StudentNewsItem {
  id: string;
  number: string;
  title: string;
  author: string;
  date: string;
  views: string;
  hasAttachment: boolean;
  url: string;
  pinned: boolean;
}

const OFFICIAL_BOARD_URL = "https://www.kongju.ac.kr/KNU/16909/subview.do";

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveUrl(href: string | undefined): string {
  if (!href) return OFFICIAL_BOARD_URL;
  const clean = href.replace(/&amp;/gi, "&").trim();
  if (clean.startsWith("http://") || clean.startsWith("https://")) {
    return clean;
  }
  if (clean.startsWith("/")) {
    return `https://www.kongju.ac.kr${clean}`;
  }
  return `https://www.kongju.ac.kr/KNU/16909/${clean}`;
}

function parseStudentNewsHtml(html: string): StudentNewsItem[] {
  const items: StudentNewsItem[] = [];
  const rowMatches = html.match(/<tr[^>]*>[\s\S]*?<\/tr>/gi) ?? [];

  for (const row of rowMatches) {
    const cells = Array.from(
      row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)
    ).map((m) => m[1]);
    if (cells.length < 4) continue;

    const linkMatch = cells[1]?.match(
      /<a[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/i
    );
    const title = linkMatch
      ? stripHtml(linkMatch[2])
      : stripHtml(cells[1] ?? "");
    if (!title || title === "제목") continue;

    const numText = stripHtml(cells[0] ?? "");
    const pinned =
      /공지|중요|★|필독/i.test(numText) ||
      /<img[^>]*notice/i.test(cells[0] ?? "");
    const author = stripHtml(cells[2] ?? "공주대학교");
    const date = stripHtml(cells[3] ?? "");
    const views = cells[4] ? stripHtml(cells[4]) : "-";
    const hasAttachment =
      cells.length > 5 &&
      (/첨부|file|다운/i.test(stripHtml(cells[5] ?? "")) ||
        /<a\b/i.test(cells[5] ?? ""));

    items.push({
      id: `${numText || "post"}-${title.slice(0, 24)}-${date}`,
      number: numText || (pinned ? "공지" : "-"),
      title,
      author,
      date,
      views,
      hasAttachment,
      url: resolveUrl(linkMatch?.[1]),
      pinned,
    });
  }

  return items;
}

export async function GET() {
  try {
    const response = await fetch(OFFICIAL_BOARD_URL, {
      cache: "no-store",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "ko-KR,ko;q=0.9,en-US;q=0.8",
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          items: [],
          fetchedAt: new Date().toISOString(),
          sourceUrl: OFFICIAL_BOARD_URL,
          error: `Official board returned HTTP ${response.status}`,
        },
        { status: 502 }
      );
    }

    const html = await response.text();
    const items = parseStudentNewsHtml(html);

    return NextResponse.json(
      {
        items,
        fetchedAt: new Date().toISOString(),
        sourceUrl: OFFICIAL_BOARD_URL,
      },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unable to reach KNU 학생소식";
    return NextResponse.json(
      {
        items: [],
        fetchedAt: new Date().toISOString(),
        sourceUrl: OFFICIAL_BOARD_URL,
        error: message,
      },
      { status: 502 }
    );
  }
}
