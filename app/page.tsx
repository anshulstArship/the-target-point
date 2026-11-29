import Image from "next/image";
import {
  Armchair,
  Bath,
  BookOpen,
  Check,
  ClipboardList,
  Clock,
  Droplet,
  GraduationCap,
  Handshake,
  LampDesk,
  MapPin,
  Plug,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Wifi,
} from "lucide-react";

import { contact, unavailableContactMessage } from "./contact";
import { ContactButton } from "./contact-dialog";

const facilities = [
  { label: "Individual Study Desks", Icon: LampDesk },
  { label: "Comfortable Chairs", Icon: Armchair },
  { label: "Air Conditioning", Icon: Snowflake },
  { label: "High-Speed Wi-Fi", Icon: Wifi },
  { label: "Charging Points", Icon: Plug },
  { label: "Drinking Water", Icon: Droplet },
  { label: "CCTV & Security", Icon: ShieldCheck },
  { label: "Separate Washrooms", Icon: Bath },
  { label: "Clean Study Environment", Icon: Sparkles },
  { label: "24×7 Access", Icon: Clock },
];

const gallery = [
  {
    src: "/images/exterior.jpg",
    alt: "The Target Point library exterior",
    caption: "Library Exterior",
  },
  {
    src: "/images/studyhall.jpg",
    alt: "Rows of individual desks in The Target Point study hall",
    caption: "Study Hall",
  },
];

const audiences = [
  {
    title: "Competitive Exam Aspirants",
    Icon: ClipboardList,
    description:
      "A focused environment for UPSC, SSC, Banking, Railway, Police, DSSSB and other competitive exam preparation.",
  },
  {
    title: "College Students",
    Icon: GraduationCap,
    description:
      "A dedicated place to study, revise, complete assignments and prepare for examinations without distractions.",
  },
  {
    title: "School & Academic Students",
    Icon: BookOpen,
    description:
      "A quiet and comfortable environment for students who need a consistent place to concentrate on their studies.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen site-theme text-[#201337]">
      {/* ================= NAVBAR ================= */}
      <header className="sticky top-0 z-50 lavender-glass border-b shadow-sm shadow-violet-950/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <a href="#" className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Image
              src="/images/logo.jpg"
              width={863}
              height={774}
              unoptimized
              alt="The Target Point logo"
              className="size-11 shrink-0 rounded-xl bg-violet-200/70 object-contain p-1"
            />

            <div>
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-violet-800 sm:text-xl sm:tracking-[0.18em]">
                The Target Point
              </p>
              <p className="text-xs text-violet-950/80">Library 24×7</p>
            </div>
          </a>

          <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
            <a href="#about" className="text-sm font-medium hover:text-purple-700">
              About
            </a>
            <a
              href="#facilities"
              className="text-sm font-medium hover:text-purple-700"
            >
              Facilities
            </a>
            <a
              href="#membership"
              className="text-sm font-medium hover:text-purple-700"
            >
              Membership
            </a>
            <a href="#gallery" className="text-sm font-medium hover:text-purple-700">
              Gallery
            </a>
            <a href="#contact" className="text-sm font-medium hover:text-purple-700">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="theme-button theme-button-primary shrink-0 px-3 py-2.5 text-sm sm:px-5"
          >
            Join Now
          </a>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(126,34,206,0.35),transparent_35%)]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24 lg:px-10">

          {/* LEFT — HERO CONTENT */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-200">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
              Open 24×7
            </div>

            <div className="mb-5 flex items-center gap-4">
              <Image
                src="/images/logo.jpg"
                width={863}
                height={774}
                unoptimized
                alt="The Target Point logo"
                className="h-16 w-16 rounded-full bg-white object-contain p-1"
              />

              <div>
                <p className="text-xl font-bold uppercase tracking-[0.18em] text-purple-400">
                  The Target Point
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  Library 24×7
                </p>
              </div>
            </div>

            <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white lg:text-6xl">
              Study With Focus.
              <span className="block text-purple-300">
                Achieve Your Target.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              A dedicated 24×7 study environment designed to help students
              prepare, focus and work towards their goals.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
              <a
                href="#membership"
                className="rounded-full bg-purple-600 px-7 py-3.5 text-center font-semibold text-white transition hover:bg-purple-500"
              >
                Explore Membership
              </a>

              <a
                href="#contact"
                className="rounded-full border border-slate-600 px-7 py-3.5 text-center font-semibold text-white transition hover:bg-white hover:text-slate-950"
              >
                Contact Us
              </a>
            </div>

            {/* INTERACTIVE TAGLINE */}
            <div className="group mt-8 inline-flex cursor-pointer items-center gap-3">
              <span className="h-px w-8 bg-purple-400 transition-all duration-300 group-hover:w-12" />

              <span className="text-base font-medium tracking-wide text-slate-300 transition-colors duration-300 group-hover:text-purple-200">
                एक कदम सफलता की ओर
              </span>

              <span className="text-purple-400 transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </div>
          </div>

          {/* RIGHT — REAL LIBRARY PHOTO */}
          <div className="relative min-w-0">
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image
                src="/images/hero.jpg"
                width={1600}
                height={1197}
                unoptimized
                fetchPriority="high"
                alt="The Target Point Library exterior"
                className="h-80 w-full sm:h-[440px] object-cover object-center transition duration-700 group-hover:scale-105"
              />

              {/* Dark gradient over image */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent" />

              {/* Image caption */}
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-300">
                  The Target Point
                </p>

                <p className="mt-2 text-xl font-bold text-white md:text-2xl">
                  Your Space. Your Focus. Your Target.
                </p>
              </div>
            </div>

            {/* Floating 24×7 badge */}
            <div className="absolute -top-5 -left-2 sm:-left-4 rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 shadow-xl">
              <p className="text-2xl font-bold text-white">24×7</p>
              <p className="text-xs text-slate-400">Study Access</p>
            </div>

            {/* Floating seats badge */}
            <div className="absolute -right-2 -top-5 sm:-right-4 rounded-2xl border border-white/10 bg-white px-5 py-4 shadow-xl">
              <p className="text-2xl font-bold text-purple-700">50+</p>
              <p className="text-xs text-slate-500">Study Seats</p>
            </div>
          </div>

        </div>
      </section>

      {/* ================= QUICK FACTS ================= */}
      <section className="theme-light border-b border-violet-400/25">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 py-6 sm:gap-4 sm:px-6 sm:py-8 md:grid-cols-4">
          <div className="theme-card-light theme-card-hover rounded-2xl px-3 py-5 text-center sm:p-6">
            <p className="text-3xl font-bold tracking-tight text-violet-800">24×7</p>
            <p className="mt-2 text-sm font-medium text-[#37264E]">Open All Day</p>
          </div>

          <div className="theme-card-light theme-card-hover rounded-2xl px-3 py-5 text-center sm:p-6">
            <p className="text-3xl font-bold tracking-tight text-violet-800">50+</p>
            <p className="mt-2 text-sm font-medium text-[#37264E]">Study Seats</p>
          </div>

          <div className="theme-card-light theme-card-hover rounded-2xl px-3 py-5 text-center sm:p-6">
            <p className="text-3xl font-bold tracking-tight text-violet-800">AC</p>
            <p className="mt-2 text-sm font-medium text-[#37264E]">Comfortable Space</p>
          </div>

          <div className="theme-card-light theme-card-hover rounded-2xl px-3 py-5 text-center sm:p-6">
            <p className="text-3xl font-bold tracking-tight text-violet-800">Wi-Fi</p>
            <p className="mt-2 text-sm font-medium text-[#37264E]">Connected Study</p>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="theme-dark scroll-mt-24">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-14 sm:py-20 md:py-24 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-300">
              About The Target Point
            </p>

            <h2 className="mt-3 text-4xl font-bold leading-tight text-[#FAF9FF] md:text-5xl">
              A Place Built for Focus
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-200">
              The Target Point is a dedicated study library created for
              students who want a comfortable, peaceful and focused
              environment for their preparation.
            </p>

            <p className="mt-4 leading-8 text-slate-200">
              Whether you are preparing for a competitive examination,
              studying in college or simply looking for a consistent place to
              study, our goal is to provide the environment and facilities
              that help you stay focused.
            </p>

            <p className="mt-6 font-medium text-violet-200">
              Build a consistent study routine with round-the-clock access.
            </p>
          </div>

          <div className="grid gap-4 min-[360px]:grid-cols-2">
            <div className="theme-card-dark theme-card-hover rounded-2xl p-4 lg:p-6">
              <div className="theme-icon-dark size-12">
                <BookOpen aria-hidden="true" className="size-6" />
              </div>

              <h3 className="mt-5 font-bold text-[#FAF9FF]">
                Focused Environment
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-200">
                A dedicated space designed around studying.
              </p>
            </div>

            <div className="theme-card-dark theme-card-hover rounded-2xl p-4 lg:p-6">
              <div className="theme-icon-dark size-12">
                <Clock aria-hidden="true" className="size-6" />
              </div>

              <h3 className="mt-5 font-bold text-[#FAF9FF]">
                24×7 Access
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-200">
                Study according to your own schedule.
              </p>
            </div>

            <div className="theme-card-dark theme-card-hover rounded-2xl p-4 lg:p-6">
              <div className="theme-icon-dark size-12">
                <LampDesk aria-hidden="true" className="size-6" />
              </div>

              <h3 className="mt-5 font-bold text-[#FAF9FF]">
                Individual Desks
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-200">
                Your own dedicated study space.
              </p>
            </div>

            <div className="theme-card-dark theme-card-hover rounded-2xl p-4 lg:p-6">
              <div className="theme-icon-dark size-12">
                <Handshake aria-hidden="true" className="size-6" />
              </div>

              <h3 className="mt-5 font-bold text-[#FAF9FF]">
                Student Friendly
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-200">
                Management that listens to student needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FACILITIES ================= */}
      <section id="facilities" className="theme-light theme-light-reverse scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-700">
              Facilities
            </p>

            <h2 className="mt-3 text-4xl font-bold leading-tight text-[#201337] md:text-5xl">
              Everything You Need to Study Better
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#483660]">
              A comfortable study environment with practical facilities
              designed around students.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
            {facilities.map(({ label, Icon }) => (
              <div
                key={label}
                className="theme-card-light theme-card-hover rounded-2xl p-5"
              >
                <div className="theme-icon-light size-11">
                  <Icon aria-hidden="true" className="size-5" />
                </div>

                <h3 className="mt-4 font-semibold text-[#201337]">
                  {label}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= AUDIENCE ================= */}
      <section className="theme-dark theme-dark-left">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20 md:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-300">
              Who Is It For?
            </p>

            <h2 className="mt-3 text-4xl font-bold leading-tight text-white md:text-5xl">
              A Study Space for Different Goals
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {audiences.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="theme-card-dark theme-card-hover rounded-2xl p-6 sm:p-7"
              >
                <div className="theme-icon-dark size-11">
                  <Icon aria-hidden="true" className="size-5" />
                </div>

                <h3 className="mt-6 text-xl font-bold text-white">
                  {title}
                </h3>

                <p className="mt-3 leading-7 text-slate-200">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MEMBERSHIP ================= */}
      <section id="membership" className="theme-light scroll-mt-24">
        <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-700">
              Membership
            </p>

            <h2 className="mt-3 text-4xl font-bold leading-tight text-[#201337] md:text-5xl">
              A Monthly Plan for Regular Study
            </h2>

            <p className="mt-4 text-[#483660]">
              Monthly membership includes round-the-clock access and an individual study desk.
            </p>
          </div>

          <div className="theme-card-light mx-auto mt-10 max-w-md rounded-3xl p-6 sm:mt-12 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-purple-700">
              Monthly Membership
            </p>

            <div className="mt-4 flex flex-wrap items-baseline gap-x-2">
              <span className="text-5xl font-extrabold tracking-tight text-[#201337]">
                ₹1,000
              </span>
              <span className="text-[#483660]">/ month</span>
            </div>

            <div className="my-8 h-px bg-violet-500/25" />

            <ul className="space-y-4">
              {[
                "24×7 library access",
                "Individual study desk",
                "AC study environment",
                "Wi-Fi access",
                "Charging facility",
                "Drinking water",
                "CCTV & security",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="theme-icon-light size-7 shrink-0">
                    <Check aria-hidden="true" className="size-4" />
                  </span>
                  <span className="text-[#37264E]">{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="theme-button theme-button-primary mt-8 block px-6 py-3.5"
            >
              Enquire About Membership
            </a>
          </div>
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section id="gallery" className="theme-dark scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-300">
              Gallery
            </p>

            <h2 className="mt-3 text-4xl font-bold leading-tight text-[#FAF9FF] md:text-5xl">
              See the Study Environment
            </h2>

            <p className="mt-5 text-slate-200">
              Take a look at the library entrance and the individual study desks inside.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {gallery.map(({ src, alt, caption }) => (
              <figure key={src} className="theme-card-dark overflow-hidden rounded-3xl">
                <Image
                  src={src}
                  alt={alt}
                  width={1600}
                  height={1197}
                  unoptimized
                  className="aspect-[1600/1197] h-auto w-full object-cover"
                />
                <figcaption className="px-5 py-4 font-semibold text-[#FAF9FF]">
                  {caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LOCATION ================= */}
      <section className="theme-light theme-light-reverse">
        <div className="mx-auto max-w-3xl px-6 py-14 text-center sm:py-20 md:py-24">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-700">
              Location
            </p>

            <h2 className="mt-3 text-4xl font-bold leading-tight text-[#201337] md:text-5xl">
              Find The Target Point
            </h2>

            <div className="theme-card-light mt-6 rounded-2xl p-6">
              <span className="theme-icon-light mx-auto mb-3 size-11"><MapPin aria-hidden="true" className="size-6" /></span>
              <p className="font-semibold text-[#201337]">
                The Target Point Library
              </p>

              <p className="mt-2 text-[#483660]">
                Q6XW+88 Mirpur Hindu, Uttar Pradesh
              </p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Q6XW%2B88%20Mirpur%20Hindu%20Uttar%20Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              className="theme-button theme-button-primary mt-6 inline-block px-6 py-3"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* ================= CONTACT CTA ================= */}
      <section id="contact" className="theme-contact scroll-mt-24">
        <div className="mx-auto max-w-5xl px-6 py-16 text-center md:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-200">
            Ready to Start?
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white md:text-5xl">
            Make Your Study Time Count.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-purple-100">
            Visit The Target Point and find a focused environment designed
            around your preparation.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ContactButton className="theme-button theme-button-lavender px-7 py-3.5">
              Call Us
            </ContactButton>

            <a
              href="#membership"
              className="theme-button theme-button-outline px-7 py-3.5"
            >
              View Membership
            </a>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="theme-footer pb-[calc(4.75rem+env(safe-area-inset-bottom))] text-violet-100/85 md:pb-0">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.jpg"
                width={863}
                height={774}
                unoptimized
                alt="The Target Point logo"
                className="size-11 shrink-0 rounded-xl bg-violet-200/85 object-contain p-1"
              />

              <div>
                <p className="font-bold text-white">The Target Point</p>
                <p className="text-xs">Library 24×7</p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-6">
              A dedicated study environment helping students focus on their
              preparation and move one step closer to their goals.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white">Quick Links</h3>

            <div className="mt-4 flex flex-col gap-3 text-sm">
              <a href="#about" className="hover:text-white">
                About
              </a>
              <a href="#facilities" className="hover:text-white">
                Facilities
              </a>
              <a href="#membership" className="hover:text-white">
                Membership
              </a>
              <a href="#gallery" className="hover:text-white">
                Gallery
              </a>
              <a href="#contact" className="hover:text-white">
                Contact
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white">Contact</h3>

            <div className="mt-4 space-y-3 text-sm">
              <p>📍 Q6XW+88 Mirpur Hindu, Uttar Pradesh</p>
              <p>
                📞{" "}
                <ContactButton className="hover:text-white hover:underline">
                  {contact.phoneNumber ?? unavailableContactMessage}
                </ContactButton>
              </p>
              <p>🕐 Open 24×7</p>
            </div>
          </div>
        </div>

        <div className="border-t border-violet-200/20">
          <div className="mx-auto max-w-7xl px-6 py-5 text-center text-sm">
            © {new Date().getFullYear()} The Target Point. All rights reserved.
          </div>
        </div>
      </footer>

      {/* ================= MOBILE CONTACT BAR ================= */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lavender-glass flex border-t p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-lg md:hidden">
        <ContactButton className="theme-button theme-button-primary flex-1 py-3">
          Call
        </ContactButton>

        <a
          href="#membership"
          className="theme-button theme-button-dark ml-2 flex-1 py-3"
        >
          Join
        </a>
      </div>
    </main>
  );
}