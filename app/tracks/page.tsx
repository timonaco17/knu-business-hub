"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

interface TrackItem {
  id: string;
  title: string;
  focus: string;
  roles: string[];
  summary: string;
}

const TRACKS: TrackItem[] = [
  {
    id: "accounting",
    title: "Accounting / Accounting Analytics Specialist Track",
    focus: "Financial reporting, tax compliance, accounting data analysis.",
    roles: [
      "Accountant",
      "Tax Specialist",
      "Financial Auditor",
      "Accounting Data Analyst",
    ],
    summary:
      "Prepares students for corporate accounting, audit, tax compliance, and financial data analytics roles.",
  },
  {
    id: "finance",
    title: "Finance / Securities Analysis Specialist Track",
    focus: "Corporate finance, investment valuation, capital markets.",
    roles: [
      "Financial Analyst",
      "Securities Analyst",
      "Investment Banker",
      "Risk Manager",
    ],
    summary:
      "Focuses on valuation, capital markets, investment analysis, and financial risk management.",
  },
  {
    id: "hr",
    title: "Human Resources & Organization Specialist Track",
    focus:
      "Talent management, organizational behavior, compensation & HR systems.",
    roles: [
      "HR Specialist",
      "Talent Acquisition Lead",
      "Organizational Consultant",
      "Compensation Specialist",
    ],
    summary:
      "Covers organizational behavior, human capital strategy, talent acquisition, and compensation systems.",
  },
  {
    id: "marketing",
    title: "Marketing (PR & Advertising) Specialist Track",
    focus:
      "Brand strategy, public relations, advertising campaigns, consumer insights.",
    roles: [
      "Marketing Specialist",
      "PR Specialist",
      "Brand Manager",
      "Advertising Planner",
    ],
    summary:
      "Builds expertise in brand management, consumer behavior, public relations, and campaign planning.",
  },
  {
    id: "mis",
    title: "MIS Integrated Big Data Analytics Specialist Track",
    focus:
      "Management information systems, big data analytics, BI & decision support.",
    roles: [
      "Data Analyst",
      "BI Specialist",
      "MIS Consultant",
      "Analytics Specialist",
    ],
    summary:
      "Combines business information systems, business intelligence, and data-driven decision support.",
  },
  {
    id: "global-biz",
    title: "Global Biz Specialist Track",
    focus:
      "International business, cross-border trade, global strategy & operations.",
    roles: [
      "Global Business Specialist",
      "International Trade Specialist",
      "Export/Import Coordinator",
      "Global Strategy Analyst",
    ],
    summary:
      "Develops cross-border business, international trade, and global strategy capabilities.",
  },
];

export default function TracksPage() {
  const [selectedId, setSelectedId] = useState<string>(TRACKS[0].id);
  const activeTrack = TRACKS.find((t) => t.id === selectedId) ?? TRACKS[0];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="max-w-7xl w-full mx-auto px-6 py-10 flex-1 space-y-10">
        <header>
          <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
            Kongju National University • Business Administration
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-[#003876] mt-1">
            Business Administration Major Tracks &amp; Careers
          </h1>
          <p className="text-slate-600 mt-2">
            Click any track card below to open its full focus, career
            specialists, and track overview.
          </p>
        </header>

        {/* 6 Clickable Track Cards */}
        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TRACKS.map((track) => {
            const isSelected = track.id === selectedId;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => setSelectedId(track.id)}
                className={`text-left rounded-xl p-5 border transition shadow-sm ${
                  isSelected
                    ? "bg-[#0F2537] text-white border-amber-400 ring-2 ring-amber-400/50"
                    : "bg-white text-slate-900 border-slate-200 hover:border-[#003876]"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-bold text-lg leading-snug">
                    {track.title}
                  </h2>
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded shrink-0 ${
                      isSelected
                        ? "bg-amber-400 text-[#0F2537]"
                        : "bg-slate-100 text-[#003876]"
                    }`}
                  >
                    {isSelected ? "Opened" : "Open"}
                  </span>
                </div>
                <p
                  className={`text-sm mt-3 ${
                    isSelected ? "text-slate-200" : "text-slate-600"
                  }`}
                >
                  <strong className="font-semibold">Focus:</strong>{" "}
                  {track.focus}
                </p>
              </button>
            );
          })}
        </section>

        {/* Opened Track Detail Panel */}
        <section className="bg-white rounded-2xl border-2 border-[#003876] p-6 md:p-8 shadow-sm">
          <div className="border-b border-slate-200 pb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
              Selected Track Details
            </span>
            <h2 className="text-2xl font-bold text-[#0F2537] mt-1">
              {activeTrack.title}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-5">
            <div>
              <h3 className="font-bold text-slate-900">Track Focus</h3>
              <p className="text-slate-700 mt-1 text-sm leading-relaxed">
                {activeTrack.focus}
              </p>
              <p className="text-slate-600 mt-3 text-sm leading-relaxed">
                {activeTrack.summary}
              </p>
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                Specialists &amp; Roles
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-700 list-disc list-inside">
                {activeTrack.roles.map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Track Selection & Operation Guide */}
        <section className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-xl font-bold text-[#003876]">
              Purpose of Introduction
            </h2>
            <p className="text-sm text-slate-700 mt-3 leading-relaxed">
              To increase student satisfaction with the university through
              systematic, individual faculty-student consultations, and
              furthermore, to ensure successful settling into the chosen major
              as the primary goal. By establishing the basic concept of students
              as members of the Business Administration community, it aims to
              enable responsible and proactive college life.
            </p>
            <p className="text-sm text-slate-700 mt-3 leading-relaxed">
              Specifically, by improving the problems of the conventional formal
              academic advisor system, it focuses on forming lifelong mentorship
              relationships through continuous, individual faculty-student
              dialogues, thereby enhancing the university&apos;s image,
              improving enrolled student satisfaction, and building a solid
              community.
            </p>
            <p className="text-sm text-slate-700 mt-3 leading-relaxed">
              More concretely, by encouraging Business Administration students
              to decide on 1st and 2nd choice major tracks (Major
              Specializations) in the 1st semester of their 2nd year, it moves
              away from a generic approach to business studies, helping them
              discover specific areas of interest and assisting in meticulous
              career planning (such as resume writing and self-introduction
              letter drafting).
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-[#003876]">
              Major Track Selection Period
            </h2>
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">
                1. Selection Period
              </h3>
              <p className="text-sm text-slate-700 mt-1">
                The assignment period is held in the 1st semester of the 2nd
                year annually. (Implemented from the 2nd semester of 2015)
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">
                2. Track Capacity
              </h3>
              <p className="text-sm text-slate-700 mt-1">
                Track capacity is determined annually by comprehensively
                considering student demand, capacity, and specialization areas,
                with primary consideration given to student preferences.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">
                3. Track Selection Procedure
              </h3>
              <ol className="text-sm text-slate-700 mt-1 space-y-1 list-decimal list-inside">
                <li>
                  Enrolled students must submit a major track application form
                  to the department within the designated period.
                </li>
                <li>
                  On the application form, students select and submit their 1st
                  and 2nd preference tracks.
                </li>
                <li>
                  Track selection and assignment results are announced and
                  implemented from the 1st semester of the 2nd year. If students
                  wish to change their track after selection, they may do so in
                  consultation with the advising faculty of the respective track.
                </li>
              </ol>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">
                4. Track Assignment Criteria
              </h3>
              <ol className="text-sm text-slate-700 mt-1 space-y-1 list-decimal list-inside">
                <li>
                  Track selection and assignment are in principle carried out
                  according to students&apos; preference ranking.
                </li>
                <li>
                  Students who do not submit track applications are encouraged
                  to choose a track after individual consultation with the
                  department chair.
                </li>
                <li>
                  Students independently set their 1st and 2nd choice tracks and
                  are encouraged to complete at least two tracks if possible.
                </li>
              </ol>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-[#003876]">
              Major Track Operation
            </h2>
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">
                Operation Content
              </h3>
              <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                In this process, students can gain a sense of purpose and lead a
                substantial university life. By gradually acquiring specialized
                major skills, obtaining certifications, and completing field
                internships, students can engage in self-directed college life
                without dropouts.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">
                Career Consultation
              </h3>
              <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                Students write a career plan with the advising faculty of their
                chosen track and receive career counseling in the 1st semester
                of their 2nd year (utilizing the 1-credit required general
                education course &apos;The World of Academics and
                Professions&apos;). From the 2nd semester of the 2nd year,
                career counseling begins with jointly pondering and creating an
                &apos;Employment Preparation Plan&apos; taking into account
                student aptitude and ability. Advising faculty check career
                management, major certifications, computer skills, community
                service, etc., on a 1-to-1 basis.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">
                Individual Roadmap Drafting
              </h3>
              <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                From the 1st semester of the 2nd year, students concretely set
                their personal goals and describe the steps to achieve them.
                (e.g., Constructing an overall college life Roadmap → Course
                selection matching aptitude → Club activities &amp; study group
                selection → Competition participation plan → Selection of
                employment certifications, acquisition methods &amp; preparation
                timeline).
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">
                Career Guidance
              </h3>
              <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                Consultation with track advising faculty &amp; post-graduation
                career counseling (employment, entrepreneurship, graduate
                studies, exams) → Utilizing career center resources → Obtaining
                certifications, exploring educational programs, and counseling →
                Post-graduation career management.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-sm">
                Operational Approach
              </h3>
              <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                Advising faculty of each track conduct individual consultations
                with track students in the 1st semester of the 2nd year. After
                final assignments (1st &amp; 2nd choice applicants), they meet
                with students at least once per semester, serving as mentors for
                clubs, certification acquisition, competitions, and company
                visits. To support this, the Business Administration budget
                prioritizes allocating track activity funding and actively
                supporting faculty participation (e.g., meeting expenses,
                student scholarship funds by track, etc.).
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}