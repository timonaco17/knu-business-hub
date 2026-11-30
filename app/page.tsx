import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-[#0F2537] text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <span className="inline-block bg-amber-500/20 text-amber-300 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              Kongju National University • Dept. of Business Administration
            </span>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Shaping Future Global Business Leaders
            </h1>
            <p className="text-slate-200 mt-4 text-base leading-relaxed">
              Your central student portal for curriculum roadmaps, faculty
              research, internship resources, and real-time department updates.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/tracks"
                className="bg-amber-400 hover:bg-amber-300 text-[#0F2537] font-semibold px-5 py-3 rounded-lg transition"
              >
                Explore Major Tracks
              </Link>
              <Link
                href="/resources"
                className="border border-white/30 hover:bg-white/10 text-white font-medium px-5 py-3 rounded-lg transition"
              >
                Student Resources
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Department Notations */}
      <main className="max-w-7xl w-full mx-auto px-6 py-10 flex-1">
        <div className="bg-white border-l-4 border-amber-400 rounded-xl p-6 shadow-sm">
          <h2 className="text-sm font-bold tracking-wide text-amber-600 uppercase mb-3">
            📌 Important Department Notations
          </h2>
          <ul className="space-y-2 text-sm text-slate-700">
            <li>
              <strong>Course Registration:</strong> Check updated prerequisite
              rules under the <em>Major</em> tab before enrollment.
            </li>
            <li>
              <strong>Graduation Requirements:</strong> Updated TOEIC &amp;
              volunteer hour guidelines are available in <em>Resources</em>.
            </li>
          </ul>
        </div>
      </main>

      {/* Department Footer */}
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