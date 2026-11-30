
import Section from "./Section";
import { profile } from "../data";

export default function Education() {
  return (
    <Section
      id="education"
      title="Education"
      className="relative overflow-hidden bg-black text-white"
      titleClassName="text-orange-500"
      dividerClassName="bg-orange-500"
    >
      <div className="relative isolate">

        {/* Background Glow */}
        <div className="education-glow pointer-events-none absolute inset-0 -z-10" />

        <div className="relative z-10 space-y-10">

          {/* Introduction */}
          <div className="education-enter max-w-3xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-orange-500">
              My Academic Journey
            </p>

            <h3 className="text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
              Learning Today,{" "}
              <span className="text-orange-500">
                Leading Tomorrow.
              </span>
            </h3>

            <p className="mt-4 text-sm leading-7 text-gray-400 sm:text-base">
              My educational background has helped me develop
              knowledge, discipline and the confidence to build
              my professional career.
            </p>
          </div>

          {/* Education Cards */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

            {profile.education.map((item, index) => (
              <div
                key={item.id}
                style={{ animationDelay: `${index * 150}ms` }}
                className="education-card group relative overflow-hidden rounded-2xl border border-orange-500/20 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-orange-500/70 hover:bg-orange-500/5 hover:shadow-xl hover:shadow-orange-500/10 sm:p-8"
              >

                {/* Orange Accent */}
                <div className="absolute left-0 top-0 h-full w-1 bg-orange-500 opacity-60 transition-all duration-300 group-hover:w-2 group-hover:opacity-100" />

                <div className="relative pl-3">

                  {/* Year and Status */}
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                    <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-bold text-orange-400">
                      🎓 {item.year}
                    </span>

                    <span className="rounded-full bg-green-500/10 px-4 py-2 text-xs font-semibold text-green-400">
                      {item.status}
                    </span>

                  </div>

                  {/* Qualification */}
                  <h3 className="text-xl font-extrabold leading-snug text-white transition-colors duration-300 group-hover:text-orange-400 sm:text-2xl">
                    {item.course}
                  </h3>

                  {/* College */}
                  <p className="mt-3 text-sm leading-7 text-gray-400 sm:text-base">
                    📍 {item.college}
                  </p>

                  {/* Score */}
                  <div className="mt-7 flex items-center justify-between border-t border-orange-500/20 pt-5">

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                        Academic Score
                      </p>

                      <p className="mt-2 text-xl font-extrabold text-orange-500">
                        {item.score}
                      </p>
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-2xl transition-transform duration-300 group-hover:scale-110">
                      📚
                    </div>

                  </div>

                </div>
              </div>
            ))}

          </div>

          {/* Bottom Highlight */}
          <div className="education-highlight rounded-2xl border border-orange-500/30 bg-gradient-to-r from-orange-500/10 via-white/[0.02] to-orange-500/5 p-6 text-center sm:p-10">

            <h3 className="text-xl font-extrabold text-white sm:text-3xl">
              Education is the Foundation of{" "}
              <span className="text-orange-500">
                Success.
              </span>
            </h3>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
              I believe continuous learning and practical experience
              are the keys to personal and professional growth.
            </p>

          </div>

        </div>
      </div>

      {/* Animations */}
      <style>{`
        .education-glow {
          background:
            radial-gradient(circle at 10% 15%, rgba(249,115,22,.12), transparent 35%),
            radial-gradient(circle at 90% 80%, rgba(234,88,12,.10), transparent 35%);
          animation: educationGlow 8s ease-in-out infinite alternate;
        }

        .education-enter,
        .education-card,
        .education-highlight {
          animation: educationEnter .8s ease both;
        }

        @keyframes educationGlow {
          from {
            transform: scale(1);
            opacity: .5;
          }
          to {
            transform: scale(1.2);
            opacity: 1;
          }
        }

        @keyframes educationEnter {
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
          .education-glow,
          .education-enter,
          .education-card,
          .education-highlight {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </Section>
  );
}
