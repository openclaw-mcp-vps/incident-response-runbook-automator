export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-mono">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For SRE &amp; DevOps Teams
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
          Turn Incident Alerts Into{" "}
          <span className="text-[#58a6ff]">Automated Playbooks</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Incident Response Runbook Automator monitors alerts from PagerDuty, Slack, and webhooks — then executes the right runbook automatically. Scale services, run diagnostics, and notify teams without manual intervention.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Automating — $59/mo
        </a>
        <div className="mt-10 grid grid-cols-3 gap-4 text-center text-sm">
          {[["Instant Matching", "Rules engine maps alerts to runbooks in ms"], ["Auto-Execute", "Scale, diagnose, notify — hands-free"], ["Live Tracking", "Real-time execution progress dashboard"]].map(([title, desc]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
              <div className="text-[#58a6ff] font-semibold mb-1">{title}</div>
              <div className="text-[#8b949e] text-xs">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-16">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 text-center">
          <div className="text-[#58a6ff] text-xs uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$59</div>
          <div className="text-[#8b949e] text-sm mb-6">/month · cancel anytime</div>
          <ul className="text-left text-sm space-y-2 mb-8">
            {["Unlimited runbooks", "PagerDuty, Slack & webhook sources", "Auto-execute response steps", "Real-time execution dashboard", "Email &amp; Slack notifications", "Priority support"].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span>
                <span dangerouslySetInnerHTML={{ __html: f }} />
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            ["What alert sources are supported?", "We support PagerDuty, Slack, and any custom webhook. More integrations are added regularly based on user requests."],
            ["Can I customize the runbook steps?", "Yes. You define each runbook with your own steps — shell commands, API calls, scaling actions, or notification triggers — using a simple YAML-based editor."],
            ["Is there a free trial?", "We offer a 7-day money-back guarantee. If the tool doesn't fit your workflow, contact support for a full refund."]
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="text-white font-semibold mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm">{a}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
