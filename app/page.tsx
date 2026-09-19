const facilities = [
  "Individual Study Desks",
  "Comfortable Chairs",
  "Air Conditioning",
  "High-Speed Wi-Fi",
  "Charging Points",
  "Drinking Water",
  "CCTV & Security",
  "Separate Washrooms",
  "Clean Study Environment",
  "24×7 Access",
];

const audiences = [
  {
    title: "Competitive Exam Aspirants",
    description:
      "A focused environment for UPSC, SSC, Banking, Railway, Police, DSSSB and other competitive exam preparation.",
  },
  {
    title: "College Students",
    description:
      "A dedicated place to study, revise, complete assignments and prepare for examinations without distractions.",
  },
  {
    title: "School & Academic Students",
    description:
      "A quiet and comfortable environment for students who need a consistent place to concentrate on their studies.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* ================= NAVBAR ================= */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-3">
            <img
              src="/images/logo.jpg"
              alt="The Target Point logo"
              className="h-11 w-11 rounded-xl bg-white object-contain p-1"
            />

            <div>
              <p className="text-xl font-bold uppercase tracking-[0.18em] text-purple-600">
                The Target Point
              </p>
              <p className="text-xs text-slate-500">Library 24×7</p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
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
            className="rounded-full bg-purple-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-800"
          >
            Join Now
          </a>
        </div>
      </header>

      {/* ================= HERO ================= */}
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(126,34,206,0.35),transparent_35%)]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">

          {/* LEFT — HERO CONTENT */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-200">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
              Open 24×7
            </div>

            <div className="mb-5 flex items-center gap-4">
              <img
                src="/images/logo.jpg"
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

            <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white md:text-6xl">
              Study With Focus.
              <span className="block text-purple-300">
                Achieve Your Target.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              A dedicated 24×7 study environment designed to help students
              prepare, focus and work towards their goals.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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
          <div className="relative md:translate-x-6 lg:translate-x-10">
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <img
                src="/images/hero.jpg"
                alt="The Target Point Library exterior"
                className="h-[440px] w-full object-cover object-center transition duration-700 group-hover:scale-105"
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
            <div className="absolute -top-5 -left-5 rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 shadow-xl">
              <p className="text-2xl font-bold text-white">24×7</p>
              <p className="text-xs text-slate-400">Study Access</p>
            </div>

            {/* Floating seats badge */}
            <div className="absolute -right-5 -top-5 rounded-2xl border border-white/10 bg-white px-5 py-4 shadow-xl">
              <p className="text-2xl font-bold text-purple-700">50+</p>
              <p className="text-xs text-slate-500">Study Seats</p>
            </div>
          </div>

        </div>
      </section>

      {/* ================= QUICK FACTS ================= */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-200 md:grid-cols-4">
          <div className="p-7 text-center transition hover:bg-purple-50">
            <p className="text-3xl font-bold text-purple-700">24×7</p>
            <p className="mt-2 text-sm font-medium text-slate-500">Open All Day</p>
          </div>

          <div className="p-7 text-center transition hover:bg-purple-50">
            <p className="text-3xl font-bold text-purple-700">50+</p>
            <p className="mt-2 text-sm font-medium text-slate-500">Study Seats</p>
          </div>

          <div className="p-7 text-center transition hover:bg-purple-50">
            <p className="text-3xl font-bold text-purple-700">AC</p>
            <p className="mt-2 text-sm font-medium text-slate-500">Comfortable Space</p>
          </div>

          <div className="p-7 text-center transition hover:bg-purple-50">
            <p className="text-3xl font-bold text-purple-700">Wi-Fi</p>
            <p className="mt-2 text-sm font-medium text-slate-500">Connected Study</p>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:py-24">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-700">
              About The Target Point
            </p>

            <h2 className="mt-3 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
              A Place Built for Focus
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              The Target Point is a dedicated study library created for
              students who want a comfortable, peaceful and focused
              environment for their preparation.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Whether you are preparing for a competitive examination,
              studying in college or simply looking for a consistent place to
              study, our goal is to provide the environment and facilities
              that help you stay focused.
            </p>

            <p className="mt-6 font-medium text-purple-700">
              A student-friendly space where your study time stays focused on
              your target.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-2xl">
                📚
              </div>

              <h3 className="mt-5 font-bold text-slate-900">
                Focused Environment
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                A dedicated space designed around studying.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-2xl">
                🕐
              </div>

              <h3 className="mt-5 font-bold text-slate-900">
                24×7 Access
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Study according to your own schedule.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-2xl">
                🪑
              </div>

              <h3 className="mt-5 font-bold text-slate-900">
                Individual Desks
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Your own dedicated study space.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-2xl">
                🤝
              </div>

              <h3 className="mt-5 font-bold text-slate-900">
                Student Friendly
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Management that listens to student needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FACILITIES ================= */}
      <section id="facilities" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-700">
              Facilities
            </p>

            <h2 className="mt-3 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
              Everything You Need to Study Better
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              A comfortable study environment with practical facilities
              designed around students.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {facilities.map((facility) => (
              <div
                key={facility}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-lg font-bold text-purple-700">
                  ✓
                </div>

                <h3 className="mt-4 font-semibold text-slate-900">
                  {facility}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= AUDIENCE ================= */}
      <section className="bg-slate-950">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-300">
              Who Is It For?
            </p>

            <h2 className="mt-3 text-4xl font-bold leading-tight text-white md:text-5xl">
              A Study Space for Different Goals
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {audiences.map((audience, index) => (
              <div
                key={audience.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-7 transition duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:bg-white/10 hover:shadow-xl"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-600 text-sm font-bold text-white shadow-lg shadow-purple-900/30">
                  {index + 1}
                </div>

                <h3 className="mt-6 text-xl font-bold text-white">
                  {audience.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-400">
                  {audience.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MEMBERSHIP ================= */}
      <section id="membership" className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-6 py-20 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-700">
              Membership
            </p>

            <h2 className="mt-3 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
              Simple & Focused
            </h2>

            <p className="mt-4 text-slate-600">
              Membership details can be updated once the final pricing is
              decided.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-md rounded-3xl border border-purple-200 bg-white p-8 shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-purple-700">
              Monthly Membership
            </p>

            <div className="mt-4 flex items-end gap-2">
              <span className="text-5xl font-extrabold tracking-tight text-slate-900">
                ₹1,000
              </span>
              <span className="mb-2 text-slate-500">/ month</span>
            </div>

            <div className="my-8 h-px bg-slate-200" />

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
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-700">
                    ✓
                  </span>
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="mt-8 block rounded-full bg-purple-700 px-6 py-3.5 text-center font-semibold text-white transition hover:bg-purple-800"
            >
              Enquire About Membership
            </a>
          </div>
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section id="gallery" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-700">
              Gallery
            </p>

            <h2 className="mt-3 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
              See the Study Environment
            </h2>

            <p className="mt-5 text-slate-600">
              Real photos of The Target Point will be displayed here.
            </p>
          </div>

          {/* Temporary gallery placeholders.
              We will replace these with your actual photos. */}
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <div className="group relative h-72 overflow-hidden rounded-3xl">
              <img
                src="/images/exterior.jpg"
                alt="The Target Point library exterior"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

              <p className="absolute bottom-5 left-5 text-lg font-semibold text-white">
                Library Exterior
              </p>
            </div>

            <div className="group relative h-72 overflow-hidden rounded-3xl">
              <img
                src="/images/studyhall.jpg"
                alt="The Target Point study hall"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

              <p className="absolute bottom-5 left-5 text-lg font-semibold text-white">
                Study Hall
              </p>
            </div>

            <div className="flex h-72 items-center justify-center rounded-3xl bg-slate-100 text-slate-400 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              Individual Desks
            </div>

            <div className="flex h-56 items-center justify-center rounded-3xl bg-slate-100 text-slate-400">
              Facilities
            </div>

            <div className="flex h-56 items-center justify-center rounded-3xl bg-slate-100 text-slate-400">
              Student Area
            </div>

            <div className="flex h-56 items-center justify-center rounded-3xl bg-slate-100 text-slate-400">
              The Target Point
            </div>
          </div>
        </div>
      </section>

      {/* ================= LOCATION ================= */}
      <section className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:py-24">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-700">
              Location
            </p>

            <h2 className="mt-3 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
              Find The Target Point
            </h2>

            <p className="mt-6 leading-7 text-slate-600">
              Conveniently located at:
            </p>

            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
              <p className="font-semibold text-slate-900">
                The Target Point Library
              </p>

              <p className="mt-2 text-slate-600">
                Q6XW+88 Mirpur Hindu, Uttar Pradesh
              </p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Q6XW%2B88%20Mirpur%20Hindu%20Uttar%20Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-full bg-purple-700 px-6 py-3 font-semibold text-white transition hover:bg-purple-800"
            >
              Open in Google Maps
            </a>
          </div>

          <div className="flex min-h-80 items-center justify-center rounded-3xl bg-slate-200">
            <div className="text-center">
              <div className="text-5xl">📍</div>
              <p className="mt-4 font-semibold text-slate-700">
                The Target Point
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Mirpur Hindu, Uttar Pradesh
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTACT CTA ================= */}
      <section id="contact" className="bg-purple-700">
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
            <a
              href="tel:XXX"
              className="rounded-full bg-white px-7 py-3.5 font-semibold text-purple-700 transition hover:bg-slate-100"
            >
              Call Us
            </a>

            <a
              href="#membership"
              className="rounded-full border border-white/40 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              View Membership
            </a>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-slate-950 text-slate-400">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.jpg"
                alt="The Target Point logo"
                className="h-11 w-11 rounded-xl bg-white object-contain p-1"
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
              <p>📞 9555153625</p>
              <p>🕐 Open 24×7</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto max-w-7xl px-6 py-5 text-center text-sm">
            © {new Date().getFullYear()} The Target Point. All rights reserved.
          </div>
        </div>
      </footer>

      {/* ================= MOBILE CONTACT BAR ================= */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex border-t border-slate-200 bg-white p-3 shadow-lg md:hidden">
        <a
          href="tel:XXX"
          className="flex-1 rounded-xl bg-purple-700 py-3 text-center font-semibold text-white"
        >
          Call
        </a>

        <a
          href="#membership"
          className="ml-2 flex-1 rounded-xl bg-slate-900 py-3 text-center font-semibold text-white"
        >
          Join
        </a>
      </div>
    </main>
  );
}