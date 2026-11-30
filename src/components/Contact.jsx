
import Section from "./Section";
import { profile } from "../data";

export default function Contact() {
  return (
    <Section
      id="contact"
      title="Contact Me"
      className="relative overflow-hidden bg-black text-white"
      titleClassName="text-orange-500"
      dividerClassName="bg-orange-500"
    >
      <div className="relative isolate">

        {/* Background Glow */}
        <div className="contact-glow pointer-events-none absolute inset-0 -z-10" />

        <div className="relative z-10">

          {/* Introduction */}
          <div className="contact-enter mb-10 max-w-3xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-orange-500">
              Get In Touch
            </p>

            <h3 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              Let's Connect
              <span className="text-orange-500">.</span>
            </h3>

            <p className="mt-5 text-sm leading-8 text-gray-300 sm:text-base">
              {profile.contact.description}
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {/* Email */}
            <a
              href={`mailto:${profile.email}`}
              className="contact-card group rounded-2xl border border-orange-500/20 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-orange-500 hover:bg-orange-500/10 hover:shadow-xl hover:shadow-orange-500/10 sm:p-8"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-3xl transition-transform duration-300 group-hover:scale-110">
                ✉️
              </div>

              <h3 className="mb-3 text-xl font-bold text-orange-500">
                Email
              </h3>

              <p className="break-all text-sm leading-7 text-gray-300 transition-colors group-hover:text-orange-400 sm:text-base">
                {profile.email}
              </p>

              <span className="mt-5 inline-block text-sm font-semibold text-orange-500">
                Send an Email ↗
              </span>
            </a>

            {/* Phone */}
            <a
              href={`tel:+91${profile.phone}`}
              className="contact-card group rounded-2xl border border-orange-500/20 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-orange-500 hover:bg-orange-500/10 hover:shadow-xl hover:shadow-orange-500/10 sm:p-8"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-3xl transition-transform duration-300 group-hover:scale-110">
                📞
              </div>

              <h3 className="mb-3 text-xl font-bold text-orange-500">
                Phone
              </h3>

              <p className="text-sm leading-7 text-gray-300 transition-colors group-hover:text-orange-400 sm:text-base">
                +91 {profile.phone}
              </p>

              <span className="mt-5 inline-block text-sm font-semibold text-orange-500">
                Call Me ↗
              </span>
            </a>

            {/* Location */}
            <div className="contact-card group rounded-2xl border border-orange-500/20 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-orange-500 hover:bg-orange-500/10 hover:shadow-xl hover:shadow-orange-500/10 sm:col-span-2 sm:p-8 lg:col-span-1">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 text-3xl transition-transform duration-300 group-hover:scale-110">
                📍
              </div>

              <h3 className="mb-3 text-xl font-bold text-orange-500">
                Location
              </h3>

              <p className="text-sm leading-7 text-gray-300 sm:text-base">
                {profile.location}
              </p>

              <span className="mt-5 inline-block text-sm font-semibold text-orange-500">
                Based in India
              </span>
            </div>

          </div>

          {/* Bottom Highlight */}
          <div className="contact-highlight mt-12 rounded-2xl border border-orange-500/30 bg-gradient-to-r from-orange-500/10 via-white/[0.02] to-orange-500/5 p-6 text-center sm:p-10">
            <h3 className="text-xl font-extrabold text-white sm:text-3xl">
              Let's Build Something{" "}
              <span className="text-orange-500">
                Great Together.
              </span>
            </h3>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
              I am actively looking for entry-level opportunities
              in the IT industry. Feel free to contact me.
            </p>

            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent("Job Opportunity")}`}
              className="mt-7 inline-flex items-center justify-center rounded-full bg-orange-500 px-8 py-3 font-bold text-black shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-400 hover:shadow-orange-500/40 active:scale-95"
            >
              Contact Me ↗
            </a>
          </div>

        </div>
      </div>

      {/* Animations */}
      <style>{`
        .contact-glow {
          background:
            radial-gradient(circle at 10% 15%, rgba(249,115,22,.12), transparent 35%),
            radial-gradient(circle at 90% 80%, rgba(234,88,12,.10), transparent 35%);
          animation: contactGlow 8s ease-in-out infinite alternate;
        }

        @keyframes contactGlow {
          from {
            transform: scale(1);
            opacity: .5;
          }
          to {
            transform: scale(1.2);
            opacity: 1;
          }
        }

        .contact-enter {
          animation: contactEnter .8s ease both;
        }

        .contact-card {
          animation: contactEnter .9s ease both;
        }

        .contact-highlight {
          animation: contactEnter 1.1s ease both;
        }

        @keyframes contactEnter {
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
          .contact-glow,
          .contact-enter,
          .contact-card,
          .contact-highlight {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </Section>
  );
}
