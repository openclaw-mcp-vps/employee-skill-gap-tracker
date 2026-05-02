export default function Home() {
  const faqs = [
    {
      q: "How does SkillGap Tracker analyze my team?",
      a: "It connects to your GitHub organization via API, scans repository activity, commit history, and language usage, then cross-references that data with your job descriptions and project requirements to surface real skill gaps."
    },
    {
      q: "Do I need to give full GitHub access?",
      a: "No. SkillGap Tracker only requests read-only access to your organization's repositories and member activity. Your code and data are never stored beyond the analysis session."
    },
    {
      q: "What does the $14/mo plan include?",
      a: "Unlimited team members, GitHub org analysis, AI-generated skill matrices, gap reports, and prioritized hiring recommendations — everything you need to make smarter hiring decisions."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Engineering Managers &amp; CTOs
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Stop Guessing What Skills<br />
          <span className="text-[#58a6ff]">Your Team Is Missing</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          SkillGap Tracker analyzes your team&apos;s GitHub activity, job descriptions, and project needs — then uses AI to pinpoint critical skill gaps and tell you exactly who to hire next.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base px-8 py-4 rounded-lg transition-colors duration-200"
        >
          Start Tracking Skill Gaps — $14/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required to explore. Cancel anytime.</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: "⚡", title: "GitHub Analysis", desc: "Scans repos, commits, and language usage across your entire org." },
            { icon: "🎯", title: "AI Gap Detection", desc: "Maps team skills against project needs and job descriptions." },
            { icon: "📋", title: "Hiring Roadmap", desc: "Prioritized recommendations so you hire the right person first." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="text-2xl mb-3">{f.icon}</div>
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple, Flat Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">All-Inclusive</p>
          <div className="text-5xl font-bold text-white mb-1">$14<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need. No tiers, no surprises.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited team members",
              "GitHub org integration",
              "AI skill matrix generation",
              "Gap analysis reports",
              "Prioritized hiring recommendations",
              "Email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base py-4 rounded-lg transition-colors duration-200"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} SkillGap Tracker. Built for engineering leaders.
      </footer>
    </main>
  );
}
