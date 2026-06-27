import { dashboardMetrics, dueContacts, roadmapItems, templateLibrary } from "@/lib/content";

export function DashboardShell() {
  return (
    <main className="app-shell">
      <section className="app-header surface-card">
        <div>
          <div className="eyebrow">Product preview</div>
          <h1>PingCadence for real-estate follow-ups</h1>
          <p>
            This is the first production app shell: a focused dashboard for
            overdue leads, fast scripts, and a mobile-friendly daily workflow.
          </p>
        </div>
        <div className="header-actions">
          <span className="pill pill-success">Real estate MVP</span>
          <span className="pill">SaaS rebuild in progress</span>
        </div>
      </section>

      <section className="cards three-up">
        {dashboardMetrics.map((item) => (
          <article className="surface-card metric-card" key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
            <p>{item.change}</p>
          </article>
        ))}
      </section>

      <section className="dashboard-grid">
        <article className="surface-card">
          <div className="panel-header">
            <div>
              <div className="eyebrow">Today&apos;s priorities</div>
              <h2>Due contacts</h2>
            </div>
            <span className="pill">12 due</span>
          </div>
          <div className="stack-list">
            {dueContacts.map((contact) => (
              <div className="row-card" key={contact.name}>
                <div>
                  <h3>{contact.name}</h3>
                  <p>{contact.stage}</p>
                  <small>{contact.nextAction}</small>
                </div>
                <div className="row-meta">
                  <span className="pill">{contact.channel}</span>
                  <strong>{contact.overdue}</strong>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="surface-card">
          <div className="panel-header">
            <div>
              <div className="eyebrow">Template library</div>
              <h2>WhatsApp-ready scripts</h2>
            </div>
            <span className="pill pill-success">Built for mobile send</span>
          </div>
          <div className="stack-list">
            {templateLibrary.map((template) => (
              <div className="template-card" key={template.title}>
                <h3>{template.title}</h3>
                <p>{template.body}</p>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="dashboard-grid">
        <article className="surface-card">
          <div className="panel-header">
            <div>
              <div className="eyebrow">Immediate next milestones</div>
              <h2>Production roadmap</h2>
            </div>
          </div>
          <ul className="feature-list">
            {roadmapItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="surface-card">
          <div className="panel-header">
            <div>
              <div className="eyebrow">Trust stack</div>
              <h2>What makes this sellable</h2>
            </div>
          </div>
          <div className="stack-list">
            <div className="row-card">
              <div>
                <h3>Secure auth</h3>
                <p>Supabase Auth or Clerk with proper session management.</p>
              </div>
            </div>
            <div className="row-card">
              <div>
                <h3>Subscription billing</h3>
                <p>Razorpay plans, webhook sync, and feature gating.</p>
              </div>
            </div>
            <div className="row-card">
              <div>
                <h3>Real PWA delivery</h3>
                <p>Stable manifest, icons, service worker, and offline support.</p>
              </div>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
