const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/knubusiness/",
    src: "/ig.png",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/photo/?fbid=895901265870687&set=a.510865721040912&__tn__=%3C",
    src: "/fb.png",
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@knu1948?si=3k0--1jP6E7wwPk6",
    src: "/yt.png",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#003876] text-white py-8 px-6 text-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-bold text-base text-white">
            국립공주대학교 경영학과 (Department of Business Administration)
          </p>
          <p className="text-slate-100">
            32588 충청남도 공주시 공주대학로 56 공주대학교 인문사회과학대학
            301호
          </p>
          <p className="text-slate-200">
            전화: 041-850-8430 / 팩스: 041-850-8429 / 이메일:
            hak218@kongju.ac.kr
          </p>
        </div>

        <div className="flex flex-col items-start md:items-end gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
            Official Social Media
          </span>
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.name}
                title={item.name}
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 p-1.5 flex items-center justify-center transition overflow-hidden"
              >
                <img
                  src={item.src}
                  alt={`${item.name} logo`}
                  className="w-full h-full object-contain"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}