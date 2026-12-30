
const services = [
  {
    number: "01",
    title: "Computer Support",
    description:
      "Computer setup, troubleshooting, software installation, and everyday technical issues.",
  },
  {
    number: "02",
    title: "Microsoft 365 & Google Workspace",
    description:
      "Business email, account setup, user management, and productivity tools.",
  },
  {
    number: "03",
    title: "Printer & Scanner Setup",
    description:
      "Installation, configuration, and troubleshooting to keep your office equipment working.",
  },
  {
    number: "04",
    title: "Network & Wi-Fi",
    description:
      "Wi-Fi setup, connectivity troubleshooting, and basic network support.",
  },
  {
    number: "05",
    title: "Employee Technology Setup",
    description:
      "Get new employees set up with the devices, accounts, and software they need.",
  },
  {
    number: "06",
    title: "Remote & On-Site Support",
    description:
      "Get technical assistance remotely or have us visit your business when needed.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080F1E] text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="#" className="text-2xl font-bold tracking-tight">
          <span className="text-[#C47A45]">Copper</span><span className="text-[#328BFF]">Grid</span>
          <span className="text-[#328BFF]"></span>
        </a>

        <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#pricing" className="hover:text-white">Pricing</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="/contact" className="hover:text-white">Contact</a>
        </div>

        <a
          href="#contact"
          className="rounded-lg bg-[#328BFF] px-5 py-3 text-sm font-semibold hover:bg-[#256FD1]"
        >
          Get Support
        </a>
      </nav>

      <section className="relative overflow-hidden border-t border-white/10">
        <div className="pointer-events-none absolute -right-40 -top-32 h-[500px] w-[500px] rounded-full bg-[#328BFF]/20 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl gap-16 px-6 py-28 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-[#328BFF]">
              IT support for small businesses
            </p>

            <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
              Your business.
              <br />
              Your technology.
              <br />
              <span className="text-[#328BFF]">Handled.</span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-400">
              Technology problems shouldn't slow your business down.
              CopperGrid IT provides practical, reliable IT support through
              remote assistance and on-site visits.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-lg bg-[#328BFF] px-7 py-4 font-semibold hover:bg-[#256FD1]"
              >
                Request IT Support
              </a>
              <a
                href="#services"
                className="rounded-lg border border-white/20 px-7 py-4 font-semibold hover:bg-white/5"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 text-sm text-slate-400">
              <span>✓ Remote assistance</span>
              <span>✓ On-site visits</span>
              <span>✓ Small business focused</span>
            </div>
          </div>

          <div className="rounded-3xl border border-[#328BFF]/20 bg-gradient-to-br from-[#C47A45]/20 to-slate-900 p-8 shadow-2xl">
            <div className="rounded-2xl border border-white/10 bg-[#101B30] p-7">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-300">
                  CopperGrid IT SUPPORT
                </span>
                <span className="rounded-full bg-[#328BFF]/10 px-3 py-1 text-xs text-[#C47A45]">
                  Business IT
                </span>
              </div>

              <div className="mt-10 space-y-5">
                {[
                  "Computer troubleshooting",
                  "Business email setup",
                  "Network & Wi-Fi support",
                  "Employee onboarding",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#C47A45]/20 text-[#C47A45]">
                      ✓
                    </span>
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <p className="mt-8 text-sm leading-6 text-slate-400">
                Straightforward technology support, so you can focus on
                running your business.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-[#0D1729] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#328BFF]">
            What we do
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            IT support that keeps business moving.
          </h2>
          <p className="mt-5 max-w-2xl leading-7 text-slate-400">
            From everyday technical problems to setting up new employees,
            CopperGrid IT helps take the hassle out of business technology.
          </p>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.number}
                className="rounded-2xl border border-white/10 bg-[#111E33] p-8 transition hover:-translate-y-1 hover:border-[#328BFF]/40"
              >
                <span className="text-sm font-bold text-[#328BFF]">
                  {service.number}
                </span>
                <h3 className="mt-6 text-xl font-bold">{service.title}</h3>
                <p className="mt-4 leading-7 text-slate-400">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-white/10 bg-slate-950 px-6 py-20">
  <div className="mx-auto max-w-6xl">
    <div className="mb-12 text-center">
      <h2 className="text-3xl font-bold text-white md:text-4xl">
        Why Choose CopperGrid IT?
      </h2>
      <p className="mt-4 text-slate-400">
        Technology support designed around the needs of small businesses.
      </p>
    </div>

    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
      <div>
        <h3 className="text-lg font-semibold text-white">Straightforward Pricing</h3>
        <p className="mt-2 text-sm text-slate-400">
          Know what to expect before work begins.
        </p>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-white">Remote & On-Site</h3>
        <p className="mt-2 text-sm text-slate-400">
          Get help remotely or schedule an in-person visit.
        </p>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-white">Direct Communication</h3>
        <p className="mt-2 text-sm text-slate-400">
          Communicate directly with the person handling your technology issue.
        </p>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-white">Small Business Focus</h3>
        <p className="mt-2 text-sm text-slate-400">
          Practical technology support for local businesses.
        </p>
      </div>
    </div>
  </div>
</section>
            <section id="pricing" className="border-t border-white/10 bg-slate-900/50 px-6 py-24">
  <div className="mx-auto max-w-6xl">
    <div className="mb-12 text-center">
      <h2 className="text-3xl font-bold text-white md:text-4xl">
        Simple, Transparent Pricing
      </h2>
      <p className="mt-4 text-slate-400">
        Reliable technology support without complicated pricing.
      </p>
    </div>

    <div className="grid gap-8 md:grid-cols-3">
      <div className="rounded-2xl border border-white/10 bg-slate-950 p-8">
        <h3 className="text-xl font-semibold text-white">Remote Support</h3>
        <p className="mt-4 text-4xl font-bold text-[#328BFF]">$49</p>
        <p className="mt-2 text-sm text-slate-400">Starting price per session</p>
        <p className="mt-6 text-slate-300">
          Convenient troubleshooting and technology assistance remotely.
        </p>
      </div>

      <div className="rounded-2xl border border-[#328BFF]/40 bg-slate-950 p-8">
        <h3 className="text-xl font-semibold text-white">On-Site Support</h3>
        <p className="mt-4 text-4xl font-bold text-[#328BFF]">$89</p>
        <p className="mt-2 text-sm text-slate-400">Starting price per visit</p>
        <p className="mt-6 text-slate-300">
          Hands-on technology support at your business.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-slate-950 p-8">
        <h3 className="text-xl font-semibold text-white">Business Projects</h3>
        <p className="mt-4 text-3xl font-bold text-[#328BFF]">Custom</p>
        <p className="mt-2 text-sm text-slate-400">Based on project scope</p>
        <p className="mt-6 text-slate-300">
          Technology setup, office improvements, and larger projects.
        </p>
      </div>
    </div>
  </div>
</section>
      <section id="about" className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#328BFF]">
              Why CopperGrid IT
            </p>
            <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
              Reliable support.
              <br />
              Without the IT department.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-slate-400">
            <p>
              Not every small business needs a full-time IT employee.
              But every business needs technology that works.
            </p>
            <p>
              CopperGrid IT aims to provide approachable, practical support
              when technical problems come up, whether that's remotely
              or at your place of business.
            </p>
          </div>
        </div>
      </section>
            <section className="border-t border-white/10 bg-slate-900/50 px-6 py-20">
  <div className="mx-auto max-w-5xl text-center">
    <h2 className="text-3xl font-bold text-white md:text-4xl">
      Serving Businesses Across Northern Utah
    </h2>

    <p className="mt-4 text-slate-400">
      CopperGrid IT provides remote and on-site technology support throughout
      Salt Lake Valley and Utah County.
    </p>

    <div className="mt-8 flex flex-wrap justify-center gap-3">
      {[
        "Salt Lake City",
        "West Jordan",
        "South Jordan",
        "Herriman",
        "Riverton",
        "Sandy",
        "Draper",
        "Murray",
        "Midvale",
        "Lehi",
        "American Fork",
        "Pleasant Grove",
        "Orem",
        "Provo",
        "Saratoga Springs",
      ].map((city) => (
        <span
          key={city}
          className="rounded-full border border-white/10 bg-slate-950 px-4 py-2 text-sm text-slate-300"
        >
          {city}
        </span>
      ))}
    </div>
  </div>
</section>
      <section id="contact" className="px-6 pb-24">
        <div className="mx-auto max-w-7xl rounded-3xl border border-[#328BFF]/20 bg-gradient-to-br from-blue-600/20 to-[#111E33] px-8 py-16 text-center md:px-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#C47A45]">
            Let's get your technology working
          </p>
          <h2 className="mt-5 text-4xl font-bold md:text-5xl">
            Need IT support for your business?
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
            Tell us what's going on. We'll discuss how CopperGrid IT may be
            able to help.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
  <a
    href="tel:+19514840969"
    className="rounded-lg bg-[#328BFF] px-6 py-3 font-semibold text-white hover:bg-[#256FD1]"
  >
    Call (951) 484-0969
  </a>

  <a
    href="sms:+19514840969"
    className="rounded-lg border border-white/20 px-6 py-3 font-semibold text-white hover:bg-white/10"
  >
    Text CopperGrid IT
  </a>
</div>
          <a
            href="mailto:coppergridslc@gmail.com"
            className="mt-9 inline-block rounded-lg bg-[#328BFF] px-8 py-4 font-semibold hover:bg-[#256FD1]"
          >
            Contact CopperGrid IT
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 text-sm text-slate-500">
          <span className="text-lg font-bold text-white">
            <span className="text-[#C47A45]">Copper</span><span className="text-[#328BFF]">Grid</span>
          </span>
          <span>© 2026 CopperGrid IT. All rights reserved.</span>
        </div>
      </footer>
    </main>
  );
}
