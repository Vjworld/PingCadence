import Link from "next/link";

import {
  faqItems,
  featureCards,
  heroStats,
  painPoints,
  pricingTiers,
  siteConfig,
  workflowSteps
} from "@/lib/content";

export function LandingPage() {
  return (
    <main className="page-shell">
      <section className="hero">
        <div className="eyebrow">Built for real estate agents</div>
        <div className="hero-grid">
          <div className="hero-copy">
            <h1>
              The follow-up workspace for agents who run business from their
              phones.
            </h1>
            <p className="hero-text">
              PingCadence helps realtors remember the next ping, open WhatsApp
              faster, and keep warm leads from going cold while they are between
              calls, showings, and site visits.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/dashboard">
                View Product Preview
              </Link>
              <Link className="button button-secondary" href="/auth/sign-in">
                Start Rebuild Flow
              </Link>
            </div>
            <p className="supporting-copy">
              Early positioning: {siteConfig.pricing.pro} globally or{" "}
              {siteConfig.pricing.india} for India-local pricing.
            </p>
          </div>

          <div className="hero-card">
            <div className="mini-board">
              <div className="mini-board-header">
                <div>
                  <p className="mini-label">Today&apos;s revenue-saving work</p>
                  <h2>Cadence board</h2>
                </div>
                <span className="pill pill-success">Mobile first</span>
              </div>
              <div className="stat-grid">
                {heroStats.map((item) => (
                  <article className="stat-card" key={item.label}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </article>
                ))}
              </div>
              <div className="mini-list">
                {painPoints.map((item) => (
                  <div className="mini-list-item" key={item}>
                    <span className="bullet" />
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-grid">
        <div className="section-copy">
          <div className="eyebrow">Why this niche wins</div>
          <h2>Real estate has the strongest ROI logic for PingCadence.</h2>
          <p>
            One saved follow-up can unlock a high-value commission. That makes a
            focused, mobile SaaS easier to explain, easier to price, and easier
            to sell than a generic CRM replacement.
          </p>
        </div>
        <div className="cards two-up">
          {featureCards.map((item) => (
            <article className="surface-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-grid">
        <div className="section-copy">
          <div className="eyebrow">MVP workflow</div>
          <h2>Keep the first version laser-focused on one job.</h2>
          <p>
            Capture the lead, know who is due today, and open the next message
            instantly. Everything else can follow after traction.
          </p>
        </div>
        <div className="timeline">
          {workflowSteps.map((item, index) => (
            <article className="timeline-item" key={item.title}>
              <span className="timeline-step">0{index + 1}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-grid">
        <div className="section-copy">
          <div className="eyebrow">Pricing shape</div>
          <h2>Start simple, prove retention, then expand.</h2>
          <p>
            The first paid offer should be easy to understand: reliable
            follow-up discipline for a solo agent, not a giant enterprise CRM.
          </p>
        </div>
        <div className="cards three-up">
          {pricingTiers.map((tier) => (
            <article className="surface-card pricing-card" key={tier.name}>
              <span className="pill">{tier.name}</span>
              <h3>{tier.price}</h3>
              <p>{tier.description}</p>
              <ul className="feature-list">
                {tier.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-grid">
        <div className="section-copy">
          <div className="eyebrow">Founders FAQ</div>
          <h2>Turn the niche thesis into crisp product messaging.</h2>
        </div>
        <div className="faq-list">
          {faqItems.map((item) => (
            <article className="surface-card" key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
