
import { profile } from "../data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-orange-500/20 bg-black px-5 py-12 text-white sm:px-10 sm:py-16">

      {/* Background Glow */}
      <div className="footer-glow pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 md:grid-cols-2 md:items-center">

          {/* Portfolio Details */}
          <div className="footer-enter">
            <h2 className="text-2xl font-extrabold tracking-wide text-white sm:text-3xl">
              {profile.name}
              <span className="text-orange-500">.</span>
            </h2>

            <p className="mt-3 max-w-md text-sm leading-7 text-gray-400 sm:text-base">
              {profile.title}
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Passionate about learning, technology and building my future in IT.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-enter md:text-right">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Quick Navigation
            </h3>

            <nav className="flex flex-wrap gap-x-5 gap-y-3 md:justify-end">
              {[
                { name: "Home", href: "#home" },
                { name: "About", href: "#about" },
                { name: "Skills", href: "#skills" },
                { name: "Education", href: "#education" },
                { name: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="footer-link text-sm text-gray-400 transition-all duration-300 hover:text-orange-500"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Contact Details */}
        <div className="footer-enter flex flex-col gap-4 py-7 text-sm text-gray-400 sm:flex-row sm:items-center sm:justify-between">

          <a
            href={`mailto:${profile.email}`}
            className="transition-colors duration-300 hover:text-orange-500"
          >
            ✉️ {profile.email}
          </a>

          <a
            href={`tel:+91${profile.phone}`}
            className="transition-colors duration-300 hover:text-orange-500"
          >
            📞 +91 {profile.phone}
          </a>

          <span>
            📍 {profile.location}
          </span>
        </div>

        {/* Copyright */}
        <div className="footer-bottom flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center sm:flex-row">

          <p className="text-xs leading-6 text-gray-500 sm:text-sm">
            © {currentYear}{" "}
            <span className="font-semibold text-orange-500">
              {profile.name}
            </span>
            . All Rights Reserved.
          </p>

          <p className="text-xs text-gray-500 sm:text-sm">
            Designed with{" "}
            <span className="inline-block animate-pulse text-red-500">
              ♥
            </span>{" "}
            and <span className="font-semibold text-orange-500">Passion</span>
          </p>

          {/* Back to Top */}
          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-orange-500/30 bg-orange-500/10 text-lg text-orange-500 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:text-black hover:shadow-lg hover:shadow-orange-500/30"
          >
            ↑
          </a>
        </div>

      </div>

      {/* Animations */}
      <style>{`
        .footer-glow {
          background:
            radial-gradient(circle at 10% 100%, rgba(249,115,22,.10), transparent 35%),
            radial-gradient(circle at 90% 0%, rgba(234,88,12,.08), transparent 35%);
          animation: footerGlow 8s ease-in-out infinite alternate;
        }

        @keyframes footerGlow {
          from {
            opacity: .4;
            transform: scale(1);
          }
          to {
            opacity: 1;
            transform: scale(1.15);
          }
        }

        .footer-enter {
          animation: footerEnter .9s ease both;
        }

        .footer-bottom {
          animation: footerEnter 1.1s ease both;
        }

        @keyframes footerEnter {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .footer-link {
          position: relative;
        }

        .footer-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -5px;
          width: 0;
          height: 2px;
          background: #f97316;
          transition: width .3s ease;
        }

        .footer-link:hover::after {
          width: 100%;
        }

        @media (prefers-reduced-motion: reduce) {
          .footer-glow,
          .footer-enter,
          .footer-bottom {
            animation: none !important;
          }

          .footer-link,
          .footer-link::after {
            transition: none !important;
          }
        }
      `}</style>
    </footer>
  );
}
