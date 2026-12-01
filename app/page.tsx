import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const HERO_VIDEO_EMBED_URL =
  "https://www.youtube.com/embed/w9jqJZjC0-c?rel=0";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-[#0F2537] text-white py-14 md:py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-semibold px-3.5 py-1.5 rounded-full">
              Kongju National University • Dept. of Business Administration
            </span>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              Shaping Future Global Business Leaders
            </h1>

            <p className="text-slate-300 text-base md:text-lg leading-relaxed">
              Your central student portal for curriculum roadmaps, faculty
              research, internship resources, and real-time department
              updates.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/tracks"
                className="bg-amber-400 hover:bg-amber-300 text-[#0F2537] font-bold text-sm px-6 py-3 rounded-xl transition"
              >
                Explore Major Tracks
              </Link>
              <Link
                href="/resources"
                className="border border-white/25 hover:bg-white/10 text-white font-semibold text-sm px-6 py-3 rounded-xl transition"
              >
                Student Resources
              </Link>
            </div>
          </div>

          {/* Yellow-Bordered Video Box */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border-2 border-amber-400 bg-[#091824] p-2.5 shadow-xl">
              <div className="aspect-video w-full overflow-hidden rounded-2xl">
                <iframe
                  src={HERO_VIDEO_EMBED_URL}
                  title="KNU Business Administration Featured Video"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-6xl w-full mx-auto px-6 py-10 flex-1 space-y-8">
        <section className="bg-white rounded-2xl border border-slate-200 border-l-4 border-l-amber-400 shadow-sm p-6 space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
            📌 IMPORTANT DEPARTMENT NOTATIONS
          </p>
          <p className="text-sm text-slate-700">
            <strong className="text-slate-900">Course Registration:</strong>{" "}
            Check updated prerequisite rules under the <em>Major</em> tab
            before enrollment.
          </p>
          <p className="text-sm text-slate-700">
            <strong className="text-slate-900">
              Graduation Requirements:
            </strong>{" "}
            Updated TOEIC &amp; volunteer hour guidelines are available in{" "}
            <em>Resources</em>.
          </p>
        </section>

        <Footer />
      </main>
    </div>
  );
}