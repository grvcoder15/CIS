import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Claims Intelligence System — Smarter Decisions, Lower Claim Costs" },
      {
        name: "description",
        content:
          "CIS is an intelligent decision and orchestration system for Property & Casualty claims, designed to reduce property claim costs through earlier, smarter action.",
      },
      {
        property: "og:title",
        content: "Claims Intelligence System — Smarter Decisions, Lower Claim Costs",
      },
      {
        property: "og:description",
        content:
          "An intelligent decision and orchestration platform that analyzes FNOL data and independently initiates the right claim actions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-surface-tint">
        <div className="mx-auto max-w-4xl px-6 pt-2 pb-6 text-center sm:px-10 sm:pt-3 sm:pb-8">
          <div className="flex justify-center">
            <img src="/download.png" alt="CIS Claims Intelligence System" className="w-[360px] sm:w-[680px] h-auto object-contain" />
          </div>

          <div className="mx-auto mt-1 h-px w-16 bg-rule/40" />

          <h1 className="mt-3 text-4xl font-extrabold leading-[1.15] text-primary sm:text-5xl">
            Smarter Decisions
            <br />
            Lower Claim Costs
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            An intelligent decision and orchestration system designed to reduce property claim costs
            through earlier, smarter action
          </p>
        </div>
      </header>

      <main>
        <section className="border-b border-border">
          <div className="mx-auto max-w-4xl space-y-6 px-6 py-8 sm:px-10 sm:py-10">
            <p className="leading-[1.7] text-secondary-foreground text-xl">
              Claims Intelligence System (CIS) is an intelligent decision and orchestration platform
              for Property &amp; Casualty claims that analyzes FNOL data from the insured, internal
              carrier and policy information, and external online data from the moment a loss is
              reported.
            </p>
            <p className="leading-[1.7] text-secondary-foreground text-xl">
              CIS applies proprietary claim intelligence, decision logic, and automated
              orchestration methods to determine what needs to happen next and independently
              initiate the appropriate actions. It reduces or eliminates unnecessary IA assignments
              when no repairs are needed, or when repairs have already been completed and the
              insured has submitted sufficient estimates and photographs for the claim to be
              evaluated without a field inspection.
            </p>
            <p className="leading-[1.7] text-secondary-foreground text-xl">
              CIS also uses its proprietary Coverage Probability Score™ to independently initiate
              immediate mitigation on water and fire/water claims when established thresholds are
              met. Rather than simply flagging the claim, generating an alert, or recommending
              action for someone else to take, CIS automatically initiates the mitigation process
              through prescreened local contractors and notifies the insured by email within the
              first seconds of the claim, helping prevent further deterioration and contamination
              while reducing claim severity.
            </p>

            <p className="mt-6 border-l-4 border-rule bg-background/50 py-5 pl-6 pr-6 font-semibold leading-[1.7] text-primary text-xl sm:text-2xl">
              The result: faster, smarter claim decisions, an estimated 2–2.5% reduction in claim
              costs, better outcomes, and a better customer experience.
            </p>
          </div>
        </section>

        <section className="border-b border-border bg-surface-warm">
          <div className="mx-auto max-w-4xl px-6 py-8 sm:px-10 sm:py-10">
            <h2 className="text-4xl font-bold text-primary">Current Development Status</h2>
            <div className="mt-4 space-y-6">
              <p className="leading-[1.7] text-secondary-foreground text-xl">
                CIS is currently in the pre-development stage, with the system architecture, core
                decision logic, workflows, data requirements, and principal cost-saving mechanisms
                defined.
              </p>
              <p className="leading-[1.7] text-secondary-foreground text-xl">
                Key proprietary components and patentable decision points have been identified,
                including the Coverage Probability Score™ and automated claim-action orchestration.
                Intellectual property protection is currently being developed around these core
                mechanisms.
              </p>
              <p className="leading-[1.7] text-secondary-foreground text-xl">
                The next stage is development of a functional prototype, followed by validation
                using real-world claims data and a carrier pilot to measure performance and quantify
                actual cost savings.
              </p>
            </div>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-4xl px-6 py-8 sm:px-10 sm:py-10">
            <h2 className="text-4xl font-bold text-primary">Contact</h2>

            <div className="mt-4 space-y-1.5">
              <p className="font-semibold text-foreground text-xl">Michael Priv</p>
              <p className="text-secondary-foreground text-xl">Founder, Claims Intelligence System</p>
              <p className="text-secondary-foreground text-xl">
                Construction &amp; Property Claims Professional
              </p>
            </div>

            <dl className="mt-6 space-y-4 border-t border-border pt-8 text-lg">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <dt className="w-24 shrink-0 font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  Email
                </dt>
                <dd>
                  <span className="font-semibold text-primary">
                    michael@claimsintelligencesystem.com
                  </span>
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <dt className="w-24 shrink-0 font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  LinkedIn
                </dt>
                <dd>
                  <a
                    className="break-all font-semibold text-primary underline-offset-4 transition-colors hover:underline"
                    href="https://www.linkedin.com/in/michaelpriv/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    https://www.linkedin.com/in/michaelpriv/
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-surface-tint">
        <div className="mx-auto max-w-4xl px-6 py-8 text-center text-sm tracking-[0.12em] text-muted-foreground sm:px-8">
          CLAIMS INTELLIGENCE SYSTEM
        </div>
      </footer>
    </div>
  );
}
