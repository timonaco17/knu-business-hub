"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

interface CertificationItem {
  name: string;
  type: string;
  issuer: string;
  fee: string;
  schedule: string;
  website: string;
}

interface TrackCertGroup {
  id: string;
  trackTitle: string;
  focus: string;
  certifications: CertificationItem[];
}

interface ScholarshipRow {
  name: string;
  eligibility: string;
  benefit: string;
  howToApply: string;
}

interface IntlScholarshipRow {
  name: string;
  eligibility: string;
  benefit: string;
  office: string;
}

interface OfficeContactRow {
  department: string;
  role: string;
  contact: string;
  webpage: string;
}

interface CurriculumCourse {
  courseName: string;
  y1s1?: number;
  y1s2?: number;
  y2s1?: number;
  y2s2?: number;
  y3s1?: number;
  y3s2?: number;
  y4s1?: number;
  y4s2?: number;
  totalCredits: number;
}

const CERT_GROUPS: TrackCertGroup[] = [
  {
    id: "accounting",
    trackTitle: "1. Accounting / Accounting Analytics Specialist Track",
    focus: "Financial reporting, tax compliance, accounting data analysis.",
    certifications: [
      {
        name: "전산회계 1·2급 / 전산세무 1·2급 (Computerized Accounting & Tax)",
        type: "State-Accredited Private",
        issuer: "Korea Association of Certified Public Tax Accountants (한국세무사회)",
        fee: "~25,000 KRW (plus 5,000 KRW cert. issuance)",
        schedule: "6 times/year (Feb, Apr, Jun, Aug, Oct, Dec)",
        website: "https://license.kacpta.or.kr",
      },
      {
        name: "재경관리사 / 회계관리 1·2급 (Financial & Accounting Manager)",
        type: "State-Accredited Private",
        issuer: "Samil PricewaterhouseCoopers (삼일회계법인)",
        fee: "재경관리사: 70,000 KRW / 회계관리 1급: 50,000 KRW / 회계관리 2급: 30,000 KRW",
        schedule: "8 times/year (Jan, Mar, May, Jun, Jul, Sep, Nov, Dec)",
        website: "https://samilexam.com",
      },
      {
        name: "ERP 정보관리사 (회계/인사/생산/물류) (ERP Information Manager)",
        type: "State-Accredited Private",
        issuer: "Korea Productivity Center (한국생산성본부, KPC)",
        fee: "~23,000–25,000 KRW per module (confirm on portal)",
        schedule: "6 times/year (Jan, Mar, May, Jul, Sep, Nov)",
        website: "https://license.kpc.or.kr",
      },
      {
        name: "공인회계사 (KICPA) / 세무사 (CTA) (Korean CPA / Certified Tax Accountant)",
        type: "National Professional (국가전문자격)",
        issuer: "Financial Supervisory Service (금융감독원) / Q-Net (한국산업인력공단)",
        fee: "KICPA: ~50,000 KRW (1st) / CTA: ~30,000 KRW per stage",
        schedule: "Once/year (1st exam Feb–Apr; 2nd exam Jun–Aug)",
        website: "https://cpa.fss.or.kr",
      },
    ],
  },
  {
    id: "finance",
    trackTitle: "2. Finance / Securities Analysis Specialist Track",
    focus: "Corporate finance, investment valuation, capital markets.",
    certifications: [
      {
        name: "투자자산운용사 (Certified Investment Manager)",
        type: "Industry / Statutory Qualification",
        issuer: "Korea Financial Investment Association (한국금융투자협회, KOFIA)",
        fee: "40,000–50,000 KRW (20,000 KRW with exemptions)",
        schedule: "3–4 times/year (Jan, Apr/May, Jul, Oct)",
        website: "https://license.kofia.or.kr",
      },
      {
        name: "펀드·증권·파생상품 투자권유자문인력 (Fund / Securities / Derivatives Advisor)",
        type: "Industry / Statutory Qualification",
        issuer: "Korea Financial Investment Association (한국금융투자협회, KOFIA)",
        fee: "50,000 KRW per exam",
        schedule: "2–3 times/year per license (Feb/Mar, May/Jun, Nov/Dec)",
        website: "https://license.kofia.or.kr",
      },
      {
        name: "신용분석사 (Certified Credit Analyst)",
        type: "State-Accredited Private",
        issuer: "Korea Banking Institute (한국금융연수원, KBI)",
        fee: "~50,000 KRW (confirm on KBI portal)",
        schedule: "3 times/year (Feb, Jun, Oct)",
        website: "https://www.kbi.or.kr",
      },
      {
        name: "CFA (Chartered Financial Analyst) (Level I, II, III)",
        type: "Global Professional",
        issuer: "CFA Institute",
        fee: "~$940–$1,250 USD per level (+ one-time enrollment fee)",
        schedule: "4 windows/year for Level I (Feb, May, Aug, Nov)",
        website: "https://www.cfainstitute.org",
      },
    ],
  },
  {
    id: "hr",
    trackTitle: "3. Human Resources & Organization Specialist Track",
    focus: "Talent management, organizational behavior, compensation & HR systems.",
    certifications: [
      {
        name: "직업상담사 2급 (Vocational Counselor Level 2)",
        type: "National Technical (국가기술자격)",
        issuer: "HRD Korea (한국산업인력공단 / Q-Net)",
        fee: "Written: 19,400 KRW / Practical: 20,800 KRW",
        schedule: "3 regular rounds/year (Mar, May, Aug written; Apr, Jul, Oct practical)",
        website: "https://www.q-net.or.kr",
      },
      {
        name: "ERP 정보관리사 (인사) (ERP Information Manager - HR)",
        type: "State-Accredited Private",
        issuer: "Korea Productivity Center (한국생산성본부, KPC)",
        fee: "~23,000–25,000 KRW (confirm on portal)",
        schedule: "6 times/year (Jan, Mar, May, Jul, Sep, Nov)",
        website: "https://license.kpc.or.kr",
      },
      {
        name: "공인노무사 (Certified Public Labor Attorney)",
        type: "National Professional (국가전문자격)",
        issuer: "HRD Korea (한국산업인력공단 / Q-Net)",
        fee: "1st: 30,000 KRW / 2nd & 3rd: 45,000 KRW",
        schedule: "Once/year (1st in May, 2nd in Aug, 3rd interview in Nov)",
        website: "https://www.q-net.or.kr/site/nomu",
      },
      {
        name: "경영지도사 (인적자원 관리 분야) (Certified Management Consultant - HR)",
        type: "National Professional (국가전문자격)",
        issuer: "HRD Korea (한국산업인력공단 / Q-Net)",
        fee: "~40,000 KRW per stage (confirm on Q-Net)",
        schedule: "Once/year (1st in Apr, 2nd in Jul)",
        website: "https://www.q-net.or.kr/site/MC",
      },
    ],
  },
  {
    id: "marketing",
    trackTitle: "4. Marketing (PR & Advertising) Specialist Track",
    focus: "Brand strategy, public relations, advertising campaigns, consumer insights.",
    certifications: [
      {
        name: "사회조사분석사 2급 (Social Survey Analyst Level 2)",
        type: "National Technical (국가기술자격)",
        issuer: "HRD Korea (한국산업인력공단 / Q-Net)",
        fee: "Written: 19,400 KRW / Practical: 33,900 KRW",
        schedule: "3 regular rounds/year (Feb, May, Aug written; Apr, Jul, Oct practical)",
        website: "https://www.q-net.or.kr",
      },
      {
        name: "컴퓨터활용능력 1·2급 (Computer Specialist in Spreadsheet & Database)",
        type: "National Technical (국가기술자격)",
        issuer: "Korea Chamber of Commerce and Industry (대한상공회의소, KCCI)",
        fee: "Written: 21,000 KRW / Practical: 25,000 KRW",
        schedule: "Rolling / Year-round (multiple days weekly)",
        website: "https://license.korcham.net",
      },
      {
        name: "경영지도사 (마케팅 분야) (Certified Management Consultant - Marketing)",
        type: "National Professional (국가전문자격)",
        issuer: "HRD Korea (한국산업인력공단 / Q-Net)",
        fee: "~40,000 KRW per stage (confirm on Q-Net)",
        schedule: "Once/year (1st in Apr, 2nd in Jul)",
        website: "https://www.q-net.or.kr/site/MC",
      },
      {
        name: "검색광고 마케터 1급 / SNS 광고 마케터 (Search & Social Ad Marketer)",
        type: "Registered Private (등록민간자격)",
        issuer: "Korea Association for ICT Promotion (한국정보통신진흥협회, KAIT)",
        fee: "~50,000 KRW",
        schedule: "4 times/year (Mar, Jun, Sep, Dec)",
        website: "https://www.ihd.or.kr",
      },
    ],
  },
  {
    id: "mis",
    trackTitle: "5. MIS Integrated Big Data Analytics Specialist Track",
    focus: "Management information systems, big data analytics, BI & decision support.",
    certifications: [
      {
        name: "빅데이터분석기사 (Engineer Big Data Analysis)",
        type: "National Technical (국가기술자격)",
        issuer: "Korea Data Agency (한국데이터산업진흥원, K-Data)",
        fee: "Written: 17,800 KRW / Practical: 40,800 KRW",
        schedule: "2 times/year (Apr & Sep written; Jun & Nov practical)",
        website: "https://www.dataq.or.kr",
      },
      {
        name: "정보처리기사 (Engineer Information Processing)",
        type: "National Technical (국가기술자격)",
        issuer: "HRD Korea (한국산업인력공단 / Q-Net)",
        fee: "Written: 19,400 KRW / Practical: 22,600 KRW",
        schedule: "3 regular rounds/year (Feb, May, Aug written; Apr, Jul, Oct practical)",
        website: "https://www.q-net.or.kr",
      },
      {
        name: "ADsP (데이터분석 준전문가) (Advanced Data Analytics Semi-Professional)",
        type: "State-Accredited Private",
        issuer: "Korea Data Agency (한국데이터산업진흥원, K-Data)",
        fee: "50,000 KRW",
        schedule: "4 times/year (Feb, May, Aug, Oct)",
        website: "https://www.dataq.or.kr",
      },
      {
        name: "SQLD (SQL 개발자) (SQL Developer)",
        type: "State-Accredited Private",
        issuer: "Korea Data Agency (한국데이터산업진흥원, K-Data)",
        fee: "50,000 KRW",
        schedule: "4 times/year (Mar, May, Aug, Nov)",
        website: "https://www.dataq.or.kr",
      },
    ],
  },
  {
    id: "global",
    trackTitle: "6. Global Biz Specialist Track",
    focus: "International business, cross-border trade, global strategy & operations.",
    certifications: [
      {
        name: "물류관리사 (Certified Logistics Manager)",
        type: "National Professional (국가전문자격)",
        issuer: "HRD Korea (한국산업인력공단 / Q-Net)",
        fee: "~20,000 KRW",
        schedule: "Once/year (July)",
        website: "https://www.q-net.or.kr",
      },
      {
        name: "무역영어 1·2·3급 (Business English for Trade)",
        type: "State-Accredited Private",
        issuer: "Korea Chamber of Commerce and Industry (대한상공회의소, KCCI)",
        fee: "~33,000 KRW",
        schedule: "Frequent / Rolling windows (May, Aug, Nov and seasonal dates)",
        website: "https://license.korcham.net",
      },
      {
        name: "국제무역사 1급 (Certified International Trade Specialist)",
        type: "Industry Qualification",
        issuer: "Korea International Trade Association (한국무역협회, KITA)",
        fee: "55,000 KRW",
        schedule: "3 times/year (Mar, Jul, Nov)",
        website: "https://newtradecampus.kita.net",
      },
      {
        name: "원산지관리사 (Certified Origin Specialist)",
        type: "State-Accredited Private",
        issuer: "Korea Institute of Origin Information (국제원산지정보원)",
        fee: "50,000 KRW",
        schedule: "2 times/year (Feb, Aug)",
        website: "https://www.customsacademy.co.kr",
      },
      {
        name: "외환전문역 1·2종 (Certified Foreign Exchange Specialist)",
        type: "Industry Qualification",
        issuer: "Korea Banking Institute (한국금융연수원, KBI)",
        fee: "~30,000–35,000 KRW",
        schedule: "3 times/year (Mar, Jul, Nov)",
        website: "https://www.kbi.or.kr",
      },
    ],
  },
];

const OFFICIAL_CERT_PORTALS = [
  { label: "Q-Net (한국산업인력공단)", url: "https://www.q-net.or.kr" },
  { label: "KACPTA (한국세무사회)", url: "https://license.kacpta.or.kr" },
  { label: "Samil Exam (삼일회계법인)", url: "https://samilexam.com" },
  { label: "KPC (한국생산성본부)", url: "https://license.kpc.or.kr" },
  { label: "KOFIA (금융투자협회)", url: "https://license.kofia.or.kr" },
  { label: "KBI (한국금융연수원)", url: "https://www.kbi.or.kr" },
  { label: "KCCI (대한상공회의소)", url: "https://license.korcham.net" },
  { label: "K-Data (데이터자격검정)", url: "https://www.dataq.or.kr" },
  { label: "KITA Trade Campus", url: "https://newtradecampus.kita.net" },
  { label: "CFA Institute", url: "https://www.cfainstitute.org" },
];

const ACADEMIC_SCHOLARSHIPS: ScholarshipRow[] = [
  {
    name: "성적우수 장학금 (Academic Merit Scholarship)",
    eligibility:
      "Enrolled undergraduates who completed 12+ credits in the previous semester with a GPA of 3.0 or higher (ranked by department criteria).",
    benefit: "Full or partial tuition reduction (varies by rank/quota)",
    howToApply:
      "Selected directly by each Department Office (no separate portal application needed for standard ranking).",
  },
  {
    name: "국제화인재 장학금 (Global Talent Scholarship)",
    eligibility:
      "Undergraduates achieving qualifying scores on official language exams (TOEIC, TOEFL, TOPIK, etc.).",
    benefit: "Fixed scholarship grant / tuition support",
    howToApply:
      "Apply via the KNU Portal System during the semester scholarship window; managed by Student Welfare Division (학생복지과).",
  },
  {
    name: "행복 장학금 (Happiness Need-Based Scholarship)",
    eligibility:
      "Basic livelihood security recipients, near-poverty tier, or KOSAF income bracket 4 or below with previous semester GPA ≥ 3.0.",
    benefit: "Tuition support",
    howToApply:
      "Recommended by the Department Office with income verification documents; processed by Student Welfare Division.",
  },
  {
    name: "VALUE UP 인재 인증 마일리지 (Extracurricular Mileage)",
    eligibility:
      "Students accumulating points through extracurricular programs, volunteer work, and campus activities.",
    benefit: "Mileage-based scholarship awards",
    howToApply:
      "Tracked via the KNU mileage system; managed by Student Welfare Division (학생복지과).",
  },
];

const COMPETITION_SCHOLARSHIPS = [
  {
    title: "외국인 학생 유학생활 공모전 (International Student Campus Life Contest)",
    detail:
      "Hosted annually by the Office of International Affairs (국제교류과) for international students (individual or team entries such as videos/essays), awarding prize scholarships (subject to 4.4% tax withholding).",
  },
  {
    title: "학생상담센터 마음성장 수기 공모전 (Mind Growth Essay Contest)",
    detail:
      "Hosted by the Student Counseling Center (학생상담센터), awarding both scholarship money and mileage points.",
  },
  {
    title: "진로·취업 및 전공 경진대회 (Career, Entrepreneurship & Major Competitions)",
    detail:
      "Hosted by the Career & Employment Support Office (진로취업지원실) and individual departments (e.g., Business Administration track competitions and study groups), offering competition awards and activity support.",
  },
];

const INTL_SCHOLARSHIPS: IntlScholarshipRow[] = [
  {
    name: "외국인 동행 장학금 (International Companion Scholarship)",
    eligibility:
      "New/Transfer students: All admitted international students (1st semester). Enrolled students: Previous semester GPA ≥ 3.0.",
    benefit: "Covers Tuition 1 (수업료 1)",
    office: "Office of International Affairs (국제교류과 / 국제교육원)",
  },
  {
    name: "TOPIK 성적 우수 (입학) 장학금 (TOPIK Admission Scholarship)",
    eligibility:
      "New/Transfer international students entering with TOPIK Level 4 or higher.",
    benefit: "Tuition 1 + 50% of Tuition 2 (1st semester)",
    office: "Office of International Affairs (국제교류과)",
  },
  {
    name: "성취도 장학금 (TOPIK) (TOPIK Achievement Scholarship)",
    eligibility:
      "Enrolled international undergraduates who obtain TOPIK Level 4 or higher within 1 year of admission.",
    benefit: "50% of Tuition 2",
    office: "Office of International Affairs (국제교류과)",
  },
  {
    name: "유학생 우수 성취 / 논문 장학금 (Graduate / Advanced TOPIK & Research)",
    eligibility:
      "Graduate/eligible international students who achieve TOPIK Level 5 or higher or publish in SCI/SCIE/SSCI journals.",
    benefit:
      "100% Full Tuition (1 semester for TOPIK 5+; up to 2 semesters for journal publication)",
    office: "Office of International Affairs (국제교류과)",
  },
  {
    name: "TOPIK 응시료 지원 (TOPIK Exam Fee Reimbursement)",
    eligibility:
      "Enrolled international students who achieve TOPIK II Level 4 or higher on a regular NIIED exam.",
    benefit: "Reimbursement of the TOPIK exam registration fee (1x per period)",
    office: "Office of International Affairs (국제교류과)",
  },
  {
    name: "GKS (정부초청외국인장학생) (Global Korea Scholarship)",
    eligibility:
      "Selected degree-seeking international students (Embassy Track or University Track via NIIED; requires maintaining program GPA & TOPIK progression rules).",
    benefit:
      "Full tuition, monthly living stipend, airfare, settlement allowance, and medical insurance",
    office: "Office of International Affairs (국제교류과) & NIIED (국립국제교육원)",
  },
];

const RESPONSIBLE_OFFICES: OfficeContactRow[] = [
  {
    department: "학생복지과 장학팀 (Student Welfare Division - Scholarship Team)",
    role: "General in-school scholarships (교내장학금), pre-waivers, 국제화인재, external foundations, and KOSAF national scholarships",
    contact:
      "General Scholarship Line: 041-850-0461 | Scholarships: 041-850-8048 | Team Lead: 041-850-8040 | National / Work-Study: 041-850-8050~8052 | VALUE UP Mileage: 041-850-8034",
    webpage: "https://www.kongju.ac.kr/KNU/16842/subview.do",
  },
  {
    department: "국제교류과 / 국제교육원 (Office of International Affairs)",
    role: "International student tuition scholarships (동행, 성취도), TOPIK fee reimbursement, international student contests, and GKS management",
    contact:
      "Singwan Global Campus Lounge / International Education Building | oia.kongju.ac.kr | NIIED GKS: niied.go.kr",
    webpage: "https://oia.kongju.ac.kr/WkqP46",
  },
  {
    department: "경영학과 사무실 (Department of Business Administration Office)",
    role: "Department-level GPA Merit Scholarship (성적우수) selection, track activity scholarships, and department recommendations",
    contact:
      "Tel: 041-850-8430 / Fax: 041-850-8429 / Email: hak218@kongju.ac.kr | 인문사회과학대학 301호",
    webpage: "https://business.kongju.ac.kr/ZB0431/subview.do",
  },
  {
    department: "진로취업지원실 (Career & Employment Support Office)",
    role: "Career/job competitions, employment encouragement programs, and certification/mentoring support",
    contact:
      "Tel: 041-850-0432 (General) / 041-850-0422 (Team Lead) / 041-850-0431 (Career Encouragement)",
    webpage: "https://www.kongju.ac.kr/KNU/16580/subview.do",
  },
];

const MANDATORY_COURSES: CurriculumCourse[] = [
  { courseName: "경영학원론", y1s1: 3, totalCredits: 3 },
  { courseName: "마케팅원리", y1s2: 3, totalCredits: 3 },
  { courseName: "인적자원관리", y2s1: 3, totalCredits: 3 },
  { courseName: "재무회계", y2s1: 3, totalCredits: 3 },
  { courseName: "재무관리", y2s2: 3, totalCredits: 3 },
  { courseName: "Operations Management", y3s1: 3, totalCredits: 3 },
  { courseName: "국제경영학", y3s2: 3, totalCredits: 3 },
  { courseName: "경영데이타베이스", y3s2: 3, totalCredits: 3 },
];

const ELECTIVE_COURSES: CurriculumCourse[] = [
  { courseName: "반도체산업과 대만반도체기업", y2s1: 1, totalCredits: 1 },
  { courseName: "4차산업혁명과스마트기술 콜라주", y2s1: 1, totalCredits: 1 },
  { courseName: "지리공간분석과비즈니스 마케팅전략", y2s1: 1, totalCredits: 1 },
  { courseName: "데이터 분석과 AI의 첫걸음", y1s1: 3, totalCredits: 3 },
  { courseName: "경제학원론", y1s2: 3, totalCredits: 3 },
  { courseName: "회계원리", y2s1: 3, totalCredits: 3 },
  { courseName: "경영통계학", y2s1: 3, totalCredits: 3 },
  { courseName: "디지털의사결정론", y2s1: 3, totalCredits: 3 },
  { courseName: "빅데이터 분석 및 활용", y2s1: 3, totalCredits: 3 },
  { courseName: "조직행동론", y2s2: 3, totalCredits: 3 },
  { courseName: "Global management case analysis", y2s2: 3, totalCredits: 3 },
  { courseName: "증권투자의이해", y2s2: 3, totalCredits: 3 },
  { courseName: "마케팅리서치", y2s2: 3, totalCredits: 3 },
  { courseName: "리더십의 이해", y3s1: 3, totalCredits: 3 },
  { courseName: "노사관계론", y3s1: 3, totalCredits: 3 },
  { courseName: "관리회계", y3s1: 3, y3s2: 3, totalCredits: 6 },
  { courseName: "공급사슬관리", y3s1: 3, totalCredits: 3 },
  { courseName: "경영분석", y3s2: 3, totalCredits: 3 },
  { courseName: "소비자행동분석", y3s2: 3, totalCredits: 3 },
  { courseName: "로지스틱스 관리", y3s2: 3, totalCredits: 3 },
  { courseName: "경영정보의 이해와 실습", y3s2: 3, totalCredits: 3 },
  { courseName: "세무회계", y4s1: 3, totalCredits: 3 },
  { courseName: "Quality Management", y4s1: 3, totalCredits: 3 },
  { courseName: "금융공학", y4s1: 3, totalCredits: 3 },
  { courseName: "광고와 멀티미디어", y4s2: 3, totalCredits: 3 },
  { courseName: "Global Management Strategy", y4s2: 3, totalCredits: 3 },
];

export default function ResourcesPage() {
  const [certOpen, setCertOpen] = useState<boolean>(false);
  const [scholarshipOpen, setScholarshipOpen] = useState<boolean>(false);
  const [curriculumOpen, setCurriculumOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="max-w-7xl w-full mx-auto px-6 py-10 flex-1 space-y-6">
        <header className="mb-4">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
            Kongju National University • Dept. of Business Administration
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-[#003876] mt-1">
            Student Resources
          </h1>
          <p className="text-slate-600 mt-2">
            Click any section below to open track certifications, scholarships
            and funding, or the department curriculum schedule.
          </p>
        </header>

        {/* 1. Clickable Certifications Section */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <button
            type="button"
            onClick={() => setCertOpen((prev) => !prev)}
            className="w-full px-6 py-5 bg-[#0F2537] text-white flex items-center justify-between text-left hover:bg-[#16344d] transition"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Section 01 • Click to Open / Close
              </span>
              <h2 className="text-xl md:text-2xl font-bold mt-0.5">
                Certifications by Business Administration Track
              </h2>
            </div>
            <span className="bg-amber-400 text-[#0F2537] text-xs font-bold px-3.5 py-2 rounded-lg shrink-0">
              {certOpen ? "Close ▲" : "Open ▼"}
            </span>
          </button>

          {certOpen && (
            <div className="p-6 space-y-8">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <h3 className="text-sm font-bold text-[#003876] mb-2.5">
                  Official Testing &amp; Certification Portals
                </h3>
                <div className="flex flex-wrap gap-2">
                  {OFFICIAL_CERT_PORTALS.map((portal) => (
                    <a
                      key={portal.url + portal.label}
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium bg-white border border-slate-300 hover:border-[#003876] text-[#003876] px-3 py-1.5 rounded-lg transition"
                    >
                      {portal.label} ↗
                    </a>
                  ))}
                </div>
              </div>

              {CERT_GROUPS.map((group) => (
                <div key={group.id} className="space-y-3">
                  <div>
                    <h3 className="text-lg font-bold text-[#003876]">
                      {group.trackTitle}
                    </h3>
                    <p className="text-sm text-slate-600">
                      Focus: {group.focus}
                    </p>
                  </div>

                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead className="bg-slate-100 text-slate-800">
                        <tr>
                          <th className="p-3 font-semibold">Certification</th>
                          <th className="p-3 font-semibold">Type</th>
                          <th className="p-3 font-semibold">Issuing Organization</th>
                          <th className="p-3 font-semibold">Exam Fee</th>
                          <th className="p-3 font-semibold">Testing Schedule / Frequency</th>
                          <th className="p-3 font-semibold">Official Website</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {group.certifications.map((cert) => (
                          <tr key={cert.name} className="align-top hover:bg-slate-50">
                            <td className="p-3 font-medium text-slate-900">
                              {cert.name}
                            </td>
                            <td className="p-3 text-slate-700">{cert.type}</td>
                            <td className="p-3 text-slate-700">{cert.issuer}</td>
                            <td className="p-3 text-slate-700">{cert.fee}</td>
                            <td className="p-3 text-slate-700">{cert.schedule}</td>
                            <td className="p-3">
                              <a
                                href={cert.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#003876] underline hover:text-amber-600 break-all"
                              >
                                {cert.website.replace(/^https?:\/\//, "")}
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 2. Clickable Scholarships & Funding Section */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <button
            type="button"
            onClick={() => setScholarshipOpen((prev) => !prev)}
            className="w-full px-6 py-5 bg-[#003876] text-white flex items-center justify-between text-left hover:bg-[#004a9b] transition"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Section 02 • Click to Open / Close
              </span>
              <h2 className="text-xl md:text-2xl font-bold mt-0.5">
                Scholarships &amp; Funding (장학금 및 지원)
              </h2>
            </div>
            <span className="bg-amber-400 text-[#0F2537] text-xs font-bold px-3.5 py-2 rounded-lg shrink-0">
              {scholarshipOpen ? "Close ▲" : "Open ▼"}
            </span>
          </button>

          {scholarshipOpen && (
            <div className="p-6 space-y-8">
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-[#003876]">
                  1. Academic Merit &amp; GPA Scholarships (성적우수 및 교내 장학금)
                </h3>
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead className="bg-slate-100 text-slate-800">
                      <tr>
                        <th className="p-3 font-semibold">Scholarship Name</th>
                        <th className="p-3 font-semibold">Eligibility &amp; Requirements</th>
                        <th className="p-3 font-semibold">Benefit / Support</th>
                        <th className="p-3 font-semibold">How to Apply &amp; Responsible Office</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {ACADEMIC_SCHOLARSHIPS.map((item) => (
                        <tr key={item.name} className="align-top hover:bg-slate-50">
                          <td className="p-3 font-medium text-slate-900">
                            {item.name}
                          </td>
                          <td className="p-3 text-slate-700">{item.eligibility}</td>
                          <td className="p-3 text-slate-700">{item.benefit}</td>
                          <td className="p-3 text-slate-700">{item.howToApply}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-bold text-[#003876]">
                  2. Competition &amp; Extracurricular Scholarships (공모전 및 비교과 장학금)
                </h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {COMPETITION_SCHOLARSHIPS.map((comp) => (
                    <div
                      key={comp.title}
                      className="border border-slate-200 rounded-xl p-4 bg-slate-50"
                    >
                      <h4 className="font-bold text-slate-900 text-sm">
                        {comp.title}
                      </h4>
                      <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                        {comp.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-bold text-[#003876]">
                  3. International Student Scholarships (외국인 유학생 장학금: TOPIK, GPA, GKS)
                </h3>
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead className="bg-slate-100 text-slate-800">
                      <tr>
                        <th className="p-3 font-semibold">Scholarship Name</th>
                        <th className="p-3 font-semibold">Target &amp; Eligibility</th>
                        <th className="p-3 font-semibold">Benefit / Amount</th>
                        <th className="p-3 font-semibold">Responsible Office</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {INTL_SCHOLARSHIPS.map((intl) => (
                        <tr key={intl.name} className="align-top hover:bg-slate-50">
                          <td className="p-3 font-medium text-slate-900">
                            {intl.name}
                          </td>
                          <td className="p-3 text-slate-700">{intl.eligibility}</td>
                          <td className="p-3 text-slate-700">{intl.benefit}</td>
                          <td className="p-3 text-slate-700">{intl.office}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-bold text-[#003876]">
                  4. Responsible Departments &amp; Official Contacts
                </h3>
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead className="bg-slate-100 text-slate-800">
                      <tr>
                        <th className="p-3 font-semibold">Department / Office</th>
                        <th className="p-3 font-semibold">Role in Scholarships</th>
                        <th className="p-3 font-semibold">Phone / Email / Location</th>
                        <th className="p-3 font-semibold">Official Webpage</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {RESPONSIBLE_OFFICES.map((off) => (
                        <tr key={off.department} className="align-top hover:bg-slate-50">
                          <td className="p-3 font-medium text-slate-900">
                            {off.department}
                          </td>
                          <td className="p-3 text-slate-700">{off.role}</td>
                          <td className="p-3 text-slate-700">{off.contact}</td>
                          <td className="p-3">
                            <a
                              href={off.webpage}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#003876] underline hover:text-amber-600 break-all"
                            >
                              {off.webpage.replace(/^https?:\/\//, "")}
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* 3. Clickable Department Curriculum Section */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <button
            type="button"
            onClick={() => setCurriculumOpen((prev) => !prev)}
            className="w-full px-6 py-5 bg-[#0F2537] text-white flex items-center justify-between text-left hover:bg-[#16344d] transition"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Section 03 • Click to Open / Close
              </span>
              <h2 className="text-xl md:text-2xl font-bold mt-0.5">
                경영학과(주) 교육과정 편성표 (2025학년도 입학자부터 적용)
              </h2>
            </div>
            <span className="bg-amber-400 text-[#0F2537] text-xs font-bold px-3.5 py-2 rounded-lg shrink-0">
              {curriculumOpen ? "Close ▲" : "Open ▼"}
            </span>
          </button>

          {curriculumOpen && (
            <div className="p-6 space-y-6">
              {/* 전공필수 (전공기초) */}
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900">
                  전공필수 (전공기초) — 소계: 1학년 1학기 3, 1학년 2학기 3, 2학년 1학기 6, 2학년 2학기 3, 3학년 1학기 3, 3학년 2학기 6 (합계 24학점)
                </h3>
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-center text-sm border-collapse">
                    <thead className="bg-slate-100 text-slate-800">
                      <tr>
                        <th className="p-2.5 text-left font-semibold">과목명</th>
                        <th className="p-2.5 font-semibold">1-1</th>
                        <th className="p-2.5 font-semibold">1-2</th>
                        <th className="p-2.5 font-semibold">2-1</th>
                        <th className="p-2.5 font-semibold">2-2</th>
                        <th className="p-2.5 font-semibold">3-1</th>
                        <th className="p-2.5 font-semibold">3-2</th>
                        <th className="p-2.5 font-semibold">4-1</th>
                        <th className="p-2.5 font-semibold">4-2</th>
                        <th className="p-2.5 font-semibold">계</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {MANDATORY_COURSES.map((c) => (
                        <tr key={c.courseName} className="hover:bg-slate-50">
                          <td className="p-2.5 text-left font-medium text-slate-900">
                            {c.courseName}
                          </td>
                          <td className="p-2.5">{c.y1s1 ?? ""}</td>
                          <td className="p-2.5">{c.y1s2 ?? ""}</td>
                          <td className="p-2.5">{c.y2s1 ?? ""}</td>
                          <td className="p-2.5">{c.y2s2 ?? ""}</td>
                          <td className="p-2.5">{c.y3s1 ?? ""}</td>
                          <td className="p-2.5">{c.y3s2 ?? ""}</td>
                          <td className="p-2.5">{c.y4s1 ?? ""}</td>
                          <td className="p-2.5">{c.y4s2 ?? ""}</td>
                          <td className="p-2.5 font-semibold">{c.totalCredits}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 전공선택 (전공핵심. 전공심화) */}
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900">
                  전공선택 (전공핵심 · 전공심화) — 소계: 1학년 1학기 3, 1학년 2학기 3, 2학년 1학기 12, 2학년 2학기 6, 3학년 1학기 12, 3학년 2학기 9, 4학년 1학기 15, 4학년 2학기 12 (합계 72학점 / 편성 합계 96학점)
                </h3>
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-center text-sm border-collapse">
                    <thead className="bg-slate-100 text-slate-800">
                      <tr>
                        <th className="p-2.5 text-left font-semibold">과목명</th>
                        <th className="p-2.5 font-semibold">1-1</th>
                        <th className="p-2.5 font-semibold">1-2</th>
                        <th className="p-2.5 font-semibold">2-1</th>
                        <th className="p-2.5 font-semibold">2-2</th>
                        <th className="p-2.5 font-semibold">3-1</th>
                        <th className="p-2.5 font-semibold">3-2</th>
                        <th className="p-2.5 font-semibold">4-1</th>
                        <th className="p-2.5 font-semibold">4-2</th>
                        <th className="p-2.5 font-semibold">계</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {ELECTIVE_COURSES.map((c) => (
                        <tr key={c.courseName} className="hover:bg-slate-50">
                          <td className="p-2.5 text-left font-medium text-slate-900">
                            {c.courseName}
                          </td>
                          <td className="p-2.5">{c.y1s1 ?? ""}</td>
                          <td className="p-2.5">{c.y1s2 ?? ""}</td>
                          <td className="p-2.5">{c.y2s1 ?? ""}</td>
                          <td className="p-2.5">{c.y2s2 ?? ""}</td>
                          <td className="p-2.5">{c.y3s1 ?? ""}</td>
                          <td className="p-2.5">{c.y3s2 ?? ""}</td>
                          <td className="p-2.5">{c.y4s1 ?? ""}</td>
                          <td className="p-2.5">{c.y4s2 ?? ""}</td>
                          <td className="p-2.5 font-semibold">{c.totalCredits}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </section>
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