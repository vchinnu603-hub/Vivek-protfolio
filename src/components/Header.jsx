
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed z-50 w-full overflow-hidden rounded-2xl border border-orange-500/20 bg-[#050505] shadow-2xl shadow-orange-950/20">

      {/* Animated Orange Background */}
      <div className="pointer-events-none absolute inset-0 header-glow" />

      <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">

        {/* Logo */}
        <a
          href="#"
          className="text-2xl font-extrabold tracking-widest text-gray-100 transition-all duration-300 hover:scale-110"
        >
          DV<span className="text-orange-500">.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:block" aria-label="Main navigation">
          <ul className="flex items-center gap-7 lg:gap-10">
            {links.map((link, index) => (
              <li
                key={link.name}
                style={{ animationDelay: `${index * 150}ms` }}
                className="nav-animate"
              >
                <a href={link.href} className="header-link">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Button */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 font-semibold text-black shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-orange-500/50 active:scale-95"
        >
          Let's Talk <span>↗</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-orange-500/30 bg-white/5 text-orange-400 transition-all duration-300 hover:bg-orange-500 hover:text-black active:scale-90 md:hidden"
        >
          <span className="text-2xl">
            {menuOpen ? "✕" : "☰"}
          </span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`relative z-10 overflow-hidden transition-all duration-500 md:hidden ${
          menuOpen
            ? "max-h-96 opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <nav className="border-t border-orange-500/20 px-5 pb-5 pt-3">
          <ul className="flex flex-col gap-2">
            {links.map((link, index) => (
              <li
                key={link.name}
                style={{ animationDelay: `${index * 100}ms` }}
                className={menuOpen ? "mobile-animate" : ""}
              >
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-gray-300 transition-all duration-300 hover:translate-x-2 hover:bg-orange-500/10 hover:text-orange-400"
                >
                  {link.name}
                  <span className="text-orange-500">↗</span>
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-4 flex justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-500 py-3 font-semibold text-black transition-all duration-300 hover:scale-[1.02]"
          >
            Let's Talk ↗
          </a>
        </nav>
      </div>

      {/* Header Animations */}
      <style>{`
        .header-glow {
          background:
            radial-gradient(circle at 15% 50%, rgba(249,115,22,.16), transparent 35%),
            radial-gradient(circle at 85% 50%, rgba(234,88,12,.13), transparent 35%);
          animation: backgroundMove 8s ease-in-out infinite alternate;
        }

        @keyframes backgroundMove {
          from {
            transform: scale(1);
            opacity: .6;
          }
          to {
            transform: scale(1.3);
            opacity: 1;
          }
        }

        @keyframes navEnter {
          from {
            opacity: 0;
            transform: translateY(-15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .nav-animate {
          animation: navEnter .7s ease both;
        }

        .header-link {
          position: relative;
          color: #d1d5db;
          font-size: 15px;
          font-weight: 500;
          transition: color .3s ease;
        }

        .header-link:hover {
          color: #fb923c;
        }

        .header-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -8px;
          width: 0;
          height: 2px;
          border-radius: 10px;
          background: #f97316;
          box-shadow: 0 0 12px #f97316;
          transition: width .35s ease;
        }

        .header-link:hover::after {
          width: 100%;
        }

        @keyframes mobileEnter {
          from {
            opacity: 0;
            transform: translateX(-15px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .mobile-animate {
          animation: mobileEnter .4s ease both;
        }

        @media (prefers-reduced-motion: reduce) {
          .header-glow,
          .nav-animate,
          .mobile-animate {
            animation: none !important;
          }
        }
      `}</style>
    </header>
  );
}
