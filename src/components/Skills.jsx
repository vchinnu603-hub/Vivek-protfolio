
import Section from "./Section";
import { profile } from "../data";

export default function Skills() {
  return (
    <Section
      id="skills"
      title="Skills & Languages"
      className="relative overflow-hidden bg-black text-white"
      titleClassName="text-orange-500"
      dividerClassName="bg-orange-500"
    >
      <div className="relative isolate">

        {/* Background Glow */}
        <div className="skills-glow pointer-events-none absolute inset-0 -z-10" />

        <div className="relative z-10 space-y-12 sm:space-y-16">

          {/* Technical Skills */}
          <div className="skills-enter">

            <div className="mb-7">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">
                My Knowledge
              </p>

              <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
                Technical{" "}
                <span className="text-orange-500">Skills</span>
              </h3>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                {profile.about.skillDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {profile.technicalSkills.map((skill, index) => (
                <div
                  key={skill.name}
                  style={{ animationDelay: `${index * 100}ms` }}
                  className="skills-card group rounded-2xl border border-orange-500/20 bg-white/[0.04] p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:border-orange-500 hover:bg-orange-500/10 hover:shadow-xl hover:shadow-orange-500/10"
                >
                  <span className="mb-4 block text-4xl transition-transform duration-300 group-hover:scale-125">
                    {skill.icon}
                  </span>

                  <h4 className="text-lg font-bold text-white group-hover:text-orange-400">
                    {skill.name}
                  </h4>

                  <p className="mt-2 text-xs font-semibold text-orange-400">
                    {skill.level}
                  </p>

                  <p className="mt-2 text-xs text-gray-400">
                    {skill.category}
                  </p>
                </div>
              ))}

            </div>
          </div>

          {/* Interpersonal Skills */}
          <div className="skills-enter">

            <div className="mb-7">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">
                Personal Qualities
              </p>

              <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
                Interpersonal{" "}
                <span className="text-orange-500">Skills</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

              {profile.interpersonalSkills.map((skill, index) => (
                <div
                  key={skill.name}
                  style={{ animationDelay: `${index * 100}ms` }}
                  className="skills-card group flex items-center gap-4 rounded-2xl border border-orange-500/20 bg-white/[0.04] p-5 transition duration-300 hover:-translate-y-2 hover:border-orange-500 hover:bg-orange-500/10"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-2xl">
                    {skill.icon}
                  </span>

                  <h4 className="font-bold text-gray-200 group-hover:text-orange-400">
                    {skill.name}
                  </h4>
                </div>
              ))}

            </div>
          </div>

          {/* Languages */}
          <div className="skills-enter">

            <div className="mb-7">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">
                Communication
              </p>

              <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
                Languages
              </h3>
            </div>

            <div className="flex flex-wrap gap-4">

              {profile.languages.map((language, index) => (
                <div
                  key={language.name}
                  style={{ animationDelay: `${index * 100}ms` }}
                  className="skills-card rounded-xl border border-orange-500/30 bg-orange-500/5 px-6 py-4 transition duration-300 hover:-translate-y-1 hover:border-orange-500 hover:bg-orange-500/10"
                >
                  <span className="font-semibold text-gray-200 hover:text-orange-400">
                    {language.name}
                  </span>
                </div>
              ))}

            </div>
          </div>

          {/* Bottom Highlight */}
          <div className="skills-highlight rounded-2xl border border-orange-500/30 bg-gradient-to-r from-orange-500/10 via-white/[0.02] to-orange-500/5 p-6 text-center sm:p-10">

            <h3 className="text-xl font-extrabold text-white sm:text-3xl">
              Skills to Learn,{" "}
              <span className="text-orange-500">
                Goals to Achieve.
              </span>
            </h3>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
              I continuously work on improving my technical and
              interpersonal skills to grow as an IT professional.
            </p>

          </div>

        </div>
      </div>

      {/* Animations */}
      <style>{`
        .skills-glow {
          background:
            radial-gradient(circle at 10% 15%, rgba(249,115,22,.12), transparent 35%),
            radial-gradient(circle at 90% 80%, rgba(234,88,12,.10), transparent 35%);
          animation: skillsGlow 8s ease-in-out infinite alternate;
        }

        .skills-enter,
        .skills-card,
        .skills-highlight {
          animation: skillsEnter .8s ease both;
        }

        @keyframes skillsGlow {
          from {
            transform: scale(1);
            opacity: .5;
          }
          to {
            transform: scale(1.2);
            opacity: 1;
          }
        }

        @keyframes skillsEnter {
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
          .skills-glow,
          .skills-enter,
          .skills-card,
          .skills-highlight {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </Section>
  );
}
