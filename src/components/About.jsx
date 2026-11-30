
import Section from "./Section";
import { profile } from "../data";

export default function About() {
  const about = profile.about;

  return (
    <Section
      id="about"
      title="About Me"
      className="relative overflow-hidden bg-black text-white"
      titleClassName="text-orange-500"
      dividerClassName="bg-orange-500"
    >
      <div className="relative isolate">

        {/* Background Glow */}
        <div className="about-glow pointer-events-none absolute inset-0 -z-10" />

        <div className="relative z-10 space-y-10 sm:space-y-14">

          {/* Introduction */}
          <div className="about-enter max-w-4xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-orange-500">
              Who I Am
            </p>

            <h3 className="mb-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              {about.subtitle}
              <span className="text-orange-500">.</span>
            </h3>

            <p className="text-base leading-8 text-gray-300 sm:text-lg">
              {about.description}
            </p>
          </div>

          {/* Career Goal and Strengths */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

            {/* Career Goal */}
            <div className="about-card group rounded-2xl border border-orange-500/20 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-2 hover:border-orange-500 sm:p-8">

              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-2xl">
                  🎯
                </div>

                <h3 className="text-xl font-bold text-orange-500 sm:text-2xl">
                  Career Goal
                </h3>
              </div>

              <p className="text-sm leading-8 text-gray-300 sm:text-base">
                {about.careerGoal}
              </p>
            </div>

            {/* Strengths */}
            <div className="about-card group rounded-2xl border border-orange-500/20 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-2 hover:border-orange-500 sm:p-8">

              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-2xl">
                  🚀
                </div>

                <h3 className="text-xl font-bold text-orange-500 sm:text-2xl">
                  My Strengths
                </h3>
              </div>

              <p className="text-sm leading-8 text-gray-300 sm:text-base">
                {about.strengths}
              </p>
            </div>

          </div>

          {/* Bottom Highlight */}
          <div className="about-highlight rounded-2xl border border-orange-500/30 bg-orange-500/5 p-6 text-center sm:p-10">

            <h3 className="text-xl font-extrabold text-white sm:text-3xl">
              Always Learning,{" "}
              <span className="text-orange-500">
                Always Growing.
              </span>
            </h3>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
              I am ready to learn new technologies, improve my skills,
              and take on new opportunities in the IT industry.
            </p>

          </div>

        </div>
      </div>

      {/* Animations */}
      <style>{`
        .about-glow {
          background:
            radial-gradient(circle at 10% 15%, rgba(249,115,22,.12), transparent 35%),
            radial-gradient(circle at 90% 80%, rgba(234,88,12,.10), transparent 35%);
          animation: aboutGlow 8s ease-in-out infinite alternate;
        }

        .about-enter,
        .about-card,
        .about-highlight {
          animation: aboutEnter .8s ease both;
        }

        .about-card:nth-child(2) {
          animation-delay: .15s;
        }

        @keyframes aboutGlow {
          from {
            transform: scale(1);
            opacity: .5;
          }
          to {
            transform: scale(1.2);
            opacity: 1;
          }
        }

        @keyframes aboutEnter {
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
          .about-glow,
          .about-enter,
          .about-card,
          .about-highlight {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </Section>
  );
}
