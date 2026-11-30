import Navbar from "@/components/Navbar";

const PROFESSORS = [
  {
    id: 1,
    name: "Prof. Chang-soo Kang",
    specialty: "Accounting",
    courses: "Financial Accounting, Managerial Accounting, Principles of Accounting, Tax Accounting, etc.",
    phone: "041-850-8436",
    email: "csookang@kongju.ac.kr",
  },
  {
    id: 2,
    name: "Prof. Seok-in Jang",
    specialty: "Human Resources & Organization",
    courses: "Human Resource Management, Organizational Behavior, Labor Relations, Leadership, Organization Development, etc.",
    phone: "041-850-8431",
    email: "schang@kongju.ac.kr",
  },
  {
    id: 3,
    name: "Prof. Byung-heon Choi",
    specialty: "International Business & Strategic Management",
    courses: "International Business Strategy, Global Corporate Case Studies, Principles of Management, etc.",
    phone: "041-850-8443",
    email: "cbh797@kongju.ac.kr",
  },
  {
    id: 4,
    name: "Prof. Bong-ju Jeong",
    specialty: "Operations Management & System Optimization",
    courses: "Operations Management, Quality Management, Big Data Analytics & Applications",
    phone: "041-850-8432",
    email: "jbj@kongju.ac.kr",
  },
  {
    id: 5,
    name: "Prof. Dong-ho Yoo",
    specialty: "Marketing",
    courses: "Principles of Marketing, Advertising & Multimedia, Consumer Behavior Analysis, etc.",
    phone: "041-850-8435",
    email: "dhyoo00@kongju.ac.kr",
  },
  {
    id: 6,
    name: "Prof. Han-wool Jang",
    specialty: "Financial Management",
    courses: "Financial Management, Financial Engineering, Understanding Securities Investment, Business Analysis, etc.",
    phone: "041-850-8433",
    email: "hanwooljang@kongju.ac.kr",
  },
  {
    id: 7,
    name: "Prof. Emeritus Kang-won Jeong",
    specialty: "Financial Management",
    courses: "Financial Management, Financial Engineering, Understanding Securities Investment, Business Analysis, etc.",
    phone: "Not listed",
    email: "winter@kongju.ac.kr",
  },
  {
    id: 8,
    name: "Prof. Emeritus Ho-gyu Choi",
    specialty: "Marketing",
    courses: "Principles of Marketing, Advertising & Multimedia, Marketing Research, etc.",
    phone: "Not listed",
    email: "hogyu@kongju.ac.kr",
  },
  {
    id: 9,
    name: "Prof. Emeritus Hyun-gyu Kim",
    specialty: "Management Information Systems (MIS)",
    courses: "Not listed",
    phone: "Not listed",
    email: "hgkim@kongju.ac.kr",
  },
];

export default function ProfessorsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-7xl mx-auto py-12 px-6">
        <h1 className="text-3xl font-bold text-[#003876] mb-8">
          Faculty & Professors
        </h1>
        <div className="grid md:grid-cols-3 gap-6">
          {PROFESSORS.map((prof) => (
            <div
              key={prof.id}
              className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between"
            >
              <div>
                <h2 className="text-xl font-bold text-slate-900">{prof.name}</h2>
                <p className="text-amber-600 font-semibold text-sm mt-1">
                  Major: {prof.specialty}
                </p>
                <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                  <span className="font-medium text-slate-800">Courses:</span>{" "}
                  {prof.courses}
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 text-slate-500 text-sm space-y-1">
                <p>Phone: {prof.phone}</p>
                <p>Email: {prof.email}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}