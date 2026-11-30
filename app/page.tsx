import Navbar from "@/components/Navbar";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      {/* Hero Section with Video & Welcome Message */}
      <section className="bg-[#0F2537] text-white py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-amber-500/20 text-amber-300 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              Kongju National University • Dept. of Business Administration
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
              Shaping Future Global Business Leaders
            </h1>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              Your central student portal for curriculum roadmaps, faculty research,
              internship resources, and real-time department updates.
            </p>
            <div className="flex gap-4">
              <a
                href="/major"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-3 rounded-lg transition"
              >
                Explore Major Tracks
              </a>
              <a
                href="/resources"
                className="border border-slate-500 hover:border-white px-6 py-3 rounded-lg font-medium transition"
              >
                Student Resources
              </a>
            </div>
          </div>

          {/* Embedded Welcome / Campus Video */}
          <div className="aspect-video rounded-xl overflow-hidden shadow-2xl border border-slate-700 bg-black">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
              title="KNU Business Department Welcome"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Important Notations / Notice Board */}
      <section className="max-w-7xl mx-auto py-12 px-6">
        <div className="bg-white border-l-4 border-amber-500 p-6 rounded-r-xl shadow-sm">
          <h2 className="text-sm font-bold uppercase tracking-wider text-amber-600 mb-2">
            📌 Important Department Notations
          </h2>
          <ul className="space-y-2 text-slate-700 text-sm">
            <li>
              • <strong>Course Registration:</strong> Check updated prerequisite rules under the{" "}
              <em>Major</em> tab before enrollment.
            </li>
            <li>
              • <strong>Graduation Requirements:</strong> Updated TOEIC & volunteer hour
              guidelines are available in <em>Resources</em>.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}