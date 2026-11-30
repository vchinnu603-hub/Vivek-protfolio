
import { profile } from "../data";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-black px-5 py-20 text-gray-300 sm:px-10 sm:py-28">

      {/* Orange background glow */}
      <div className="hero-glow pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto max-w-7xl">

        {/* Introduction */}
        <div className="hero-enter">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-orange-500 sm:text-base">
            {profile.title}
          </p>

          <h1 className="hero-name text-5xl font-extrabold leading-tight text-gray-100 sm:text-7xl lg:text-8xl">
            Hello, I'm
            <br />
            <span className="text-orange-500">{profile.name}</span>
          </h1>

          <p className="mt-6 flex flex-wrap items-center gap-2 text-sm text-gray-400 sm:text-base">
            <span className="text-orange-500">📍</span>
            {profile.location}
          </p>
        </div>

        {/* Career Objective */}
        <div className="hero-card mt-12 max-w-3xl rounded-2xl border border-orange-500/20 bg-white/[0.04] p-6 shadow-xl shadow-orange-950/20 backdrop-blur-sm sm:p-8">
          <h2 className="mb-4 text-xl font-bold text-orange-500 sm:text-2xl">
            Career Objective
          </h2>

          <p className="text-base leading-8 text-gray-300 sm:text-lg">
            {profile.objective}
          </p>

          {/* About Description - Fixed */}
          <p className="mt-4 leading-7 text-gray-400">
            {profile.about.description}
          </p>
        </div>

        {/* Contact Buttons */}
        <div className="hero-enter mt-8 flex flex-wrap gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-orange-500 px-7 py-3 font-bold text-black shadow-lg shadow-orange-500/20 transition duration-300 hover:-translate-y-1 hover:bg-orange-400 hover:shadow-orange-500/50 active:scale-95"
          >
            Email Me ↗
          </a>

          <a
            href={`tel:+91${profile.phone}`}
            className="rounded-full border border-orange-500 px-7 py-3 font-bold text-orange-400 transition duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:text-black active:scale-95"
          >
            Call Me
          </a>
        </div>

        {/* Quick Details */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {/* Qualification */}
          <div className="hero-card rounded-xl border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:-translate-y-2 hover:border-orange-500/50">
            <p className="text-sm text-gray-500">
              Qualification
            </p>

            <h3 className="mt-2 text-xl font-bold text-gray-100">
              B.Com Graduate
            </h3>
          </div>

          {/* Technical Skills */}
          <div className="hero-card rounded-xl border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:-translate-y-2 hover:border-orange-500/50">
            <p className="text-sm text-gray-500">
              Technical Skills
            </p>

            <h3 className="mt-2 text-xl font-bold text-gray-100">
              MS Office · Tally Prime
            </h3>
          </div>

          {/* Career Level */}
          <div className="hero-card rounded-xl border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:-translate-y-2 hover:border-orange-500/50 sm:col-span-2 lg:col-span-1">
            <p className="text-sm text-gray-500">
              Career Level
            </p>

            <h3 className="mt-2 text-xl font-bold text-gray-100">
              Entry-Level Fresher
            </h3>
          </div>

        </div>
      </div>

      {/* Animations */}
      <style>{`
        .hero-glow {
          background:
            radial-gradient(circle at 15% 20%, rgba(249,115,22,.16), transparent 35%),
            radial-gradient(circle at 85% 65%, rgba(234,88,12,.12), transparent 35%);
          animation: heroGlow 8s ease-in-out infinite alternate;
        }

        @keyframes heroGlow {
          from {
            transform: scale(1);
            opacity: .5;
          }
          to {
            transform: scale(1.25);
            opacity: 1;
          }
        }

        .hero-enter {
          animation: heroEnter 1s ease both;
        }

        .hero-card {
          animation: cardEnter 1s ease both;
        }

        .hero-name {
          animation: nameEnter 1.2s ease both;
        }

        @keyframes heroEnter {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes nameEnter {
          from {
            opacity: 0;
            transform: translateX(-35px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes cardEnter {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-glow,
          .hero-enter,
          .hero-card,
          .hero-name {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}
