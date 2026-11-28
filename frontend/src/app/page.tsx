const features = [
  {
    number: "01",
    title: "Idea Validation",
    description:
      "Evaluate your idea and understand whether it solves a real-world problem.",
    icon: "💡",
  },
  {
    number: "02",
    title: "Market Analysis",
    description:
      "Understand your target audience, competitors and market opportunities.",
    icon: "📊",
  },
  {
    number: "03",
    title: "AI Recommendations",
    description:
      "Get intelligent suggestions to improve and develop your business idea.",
    icon: "🤖",
  },
  {
    number: "04",
    title: "Growth Roadmap",
    description:
      "Get a structured roadmap to transform your idea into a real product.",
    icon: "🚀",
  },
];

const steps = [
  {
    number: "01",
    title: "Submit Your Idea",
    description: "Describe your idea, problem statement and target audience.",
  },
  {
    number: "02",
    title: "Analyze Your Idea",
    description: "Evaluate feasibility, market potential and possible challenges.",
  },
  {
    number: "03",
    title: "Build Your Startup",
    description: "Follow recommendations and turn your idea into reality.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080d1b] text-white">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#080d1b]/95 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a href="#" className="text-2xl font-extrabold tracking-tight">
            IDEA<span className="text-cyan-400">2</span>MARKET
            <span className="text-cyan-400">.</span>
          </a>

          <div className="hidden items-center gap-9 text-sm text-gray-300 md:flex">
            <a href="#" className="transition hover:text-cyan-400">Home</a>
            <a href="#features" className="transition hover:text-cyan-400">Features</a>
            <a href="#how-it-works" className="transition hover:text-cyan-400">How It Works</a>
            <a href="#about" className="transition hover:text-cyan-400">About</a>
          </div>

          <a
            href="#get-started"
            className="rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-bold text-[#080d1b] transition hover:bg-cyan-300"
          >
            Get Started →
          </a>

        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden px-6 py-28 md:py-36">

        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">

          <div>

            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
              <span>✦</span>
              Turn your vision into reality
            </div>

            <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
              From Ideas
              <br />
              To <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Market</span>
              <br />
              Success.
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-8 text-gray-400">
              Have an idea but don't know where to start?
              IDEA2MARKET helps you validate, analyze and transform
              your innovative ideas into market-ready opportunities.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="#get-started"
                className="rounded-xl bg-cyan-400 px-7 py-4 font-bold text-[#080d1b] transition hover:-translate-y-1 hover:bg-cyan-300"
              >
                Explore Your Idea →
              </a>

              <a
                href="#how-it-works"
                className="rounded-xl border border-white/20 px-7 py-4 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
              >
                How It Works
              </a>

            </div>

            <div className="mt-12 flex flex-wrap gap-8 text-sm text-gray-400">
              <div>
                <p className="text-xl font-bold text-white">AI-Powered</p>
                <p>Smart Analysis</p>
              </div>

              <div>
                <p className="text-xl font-bold text-white">360°</p>
                <p>Idea Evaluation</p>
              </div>

              <div>
                <p className="text-xl font-bold text-white">One Platform</p>
                <p>Multiple Possibilities</p>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE CARD */}

          <div className="relative">

            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-7 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">YOUR NEXT BIG IDEA</p>
                  <h2 className="mt-2 text-2xl font-bold">Startup Analysis</h2>
                </div>

                <div className="rounded-2xl bg-cyan-400/10 p-4 text-3xl">
                  🚀
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-[#111a2d] p-5">

                <p className="text-sm text-gray-400">Sample Project</p>

                <h3 className="mt-2 text-xl font-bold">
                  Smart Student Platform
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-400">
                  An innovative platform designed to solve everyday
                  student problems through technology.
                </p>

              </div>

              <div className="mt-6 space-y-5">

                {[
                  ["Idea Validation", "Evaluate your concept"],
                  ["Market Research", "Understand your audience"],
                  ["Growth Strategy", "Plan your next steps"],
                ].map((item, index) => (

                  <div key={index} className="flex items-center gap-4">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                      {index === 0 ? "✓" : index === 1 ? "↗" : "✦"}
                    </div>

                    <div>
                      <p className="font-semibold">{item[0]}</p>
                      <p className="text-sm text-gray-500">{item[1]}</p>
                    </div>

                  </div>

                ))}

              </div>

              <div className="mt-8 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 p-5">
                <p className="text-sm text-white/80">Your journey starts here</p>
                <p className="mt-1 text-lg font-bold">
                  Think Big. Build Smart.
                </p>
              </div>

            </div>

            <div className="absolute -bottom-6 -right-5 -z-10 h-full w-full rounded-3xl border border-cyan-400/20" />

          </div>

        </div>
      </section>

      {/* FEATURES SECTION */}

      <section id="features" className="bg-[#0c1425] px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-16 max-w-2xl text-center">

            <p className="font-semibold uppercase tracking-[0.25em] text-cyan-400">
              What We Offer
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              Everything Your Idea Needs
            </h2>

            <p className="mt-5 leading-7 text-gray-400">
              From the first thought to a structured business plan,
              get the tools to move forward.
            </p>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {features.map((feature) => (

              <div
                key={feature.number}
                className="group rounded-2xl border border-white/10 bg-[#111a2d] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50"
              >

                <div className="flex items-center justify-between">

                  <span className="text-4xl">{feature.icon}</span>

                  <span className="text-sm text-gray-600">
                    {feature.number}
                  </span>

                </div>

                <h3 className="mt-8 text-xl font-bold group-hover:text-cyan-400">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {feature.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section id="how-it-works" className="px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <div className="text-center">

            <p className="font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Simple Process
            </p>

            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              How It Works
            </h2>

          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3">

            {steps.map((step) => (

              <div key={step.number} className="relative text-center">

                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-2xl font-bold text-cyan-400">
                  {step.number}
                </div>

                <h3 className="mt-7 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mx-auto mt-4 max-w-xs leading-7 text-gray-400">
                  {step.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ABOUT SECTION */}

      <section id="about" className="bg-[#0c1425] px-6 py-24">

        <div className="mx-auto max-w-4xl text-center">

          <p className="font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Our Vision
          </p>

          <h2 className="mt-5 text-4xl font-bold md:text-5xl">
            Every Great Business Starts With An Idea.
          </h2>

          <p className="mt-7 text-lg leading-8 text-gray-400">
            We believe every innovative idea deserves an opportunity.
            Our goal is to make idea validation, market understanding
            and startup planning more accessible through technology.
          </p>

        </div>

      </section>

      {/* GET STARTED */}

      <section id="get-started" className="px-6 py-24">

        <div className="mx-auto max-w-5xl rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-blue-900/50 to-cyan-900/30 px-8 py-16 text-center md:px-16">

          <h2 className="text-4xl font-extrabold md:text-5xl">
            Ready To Build Something Amazing?
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-gray-300">
            Your idea could be the next big thing.
            Start your journey from imagination to innovation.
          </p>

          <a
  href="/submit"
  className="mt-9 inline-block rounded-xl bg-cyan-400 px-8 py-4 font-bold text-[#080d1b] transition hover:-translate-y-1 hover:bg-cyan-300"
>
  Let's Get Started →
</a>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="border-t border-white/10 px-6 py-9">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">

          <div>
            <p className="text-xl font-extrabold">
              IDEA<span className="text-cyan-400">2</span>MARKET.
            </p>

            <p className="mt-2 text-sm text-gray-500">
              From Ideas to Reality.
            </p>
          </div>

          <p className="text-center text-sm text-gray-500">
            © 2026 IDEA2MARKET. All rights reserved.
          </p>

          <a href="#" className="text-sm text-gray-400 transition hover:text-cyan-400">
            Back to Top ↑
          </a>

        </div>

      </footer>

    </main>
  );
}
