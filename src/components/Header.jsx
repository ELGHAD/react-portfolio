import React, { useEffect, useMemo, useRef, useState } from "react";

export default function Header({ onNav }) {
  const sections = useMemo(
    () => [
      { id: "home", label: "Home" },
      { id: "about", label: "About" },
      { id: "projects", label: "Projects" },
      { id: "contact", label: "Contact" },
    ],
    []
  );

  const [showHeader, setShowHeader] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const d = y - lastScrollY.current;
      if (Math.abs(d) > 6) {
        setShowHeader(d < 0 || y < 16);
        lastScrollY.current = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [active, setActive] = useState("home");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      el && io.observe(el);
    });
    return () => io.disconnect();
  }, [sections]);

  return (
    <header
      className={[
        "fixed left-0 right-0 top-0 z-40 transition-transform duration-300",
        showHeader ? "translate-y-0" : "-translate-y-full",
      ].join(" ")}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="mt-3 rounded-2xl bg-neutral-900/70 backdrop-blur border border-neutral-800 shadow-lg">
          <div className="flex items-center justify-between px-4 py-3">
            <div
              className="text-lg font-semibold tracking-wide cursor-pointer"
              onClick={() => onNav("home")}
            >
              &lt;/&gt; Hamza
            </div>

            <nav className="hidden gap-2 md:flex">
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => onNav(s.id)}
                  className={
                    "rounded-xl px-4 py-2 text-sm transition-colors " +
                    (active === s.id
                      ? "bg-neutral-100 text-neutral-900"
                      : "hover:bg-neutral-800")
                  }
                >
                  {s.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="https://github.com/ELGHAD"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl px-3 py-2 text-sm hover:bg-neutral-800"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/elrhadiouini-hamza-64ba04202"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl px-3 py-2 text-sm hover:bg-neutral-800"
              >
                LinkedIn
              </a>
              <a
                href="https://hamza-elrhadiouini-portfolio.lovable.app/"
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline rounded-xl px-3 py-2 text-sm hover:bg-neutral-800"
              >
                Portfolio
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
