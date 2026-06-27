import Link from "next/link";

export default function SignInPage() {
  return (
    <main className="auth-shell">
      <section className="surface-card auth-card">
        <div className="eyebrow">Foundation step</div>
        <h1>Secure sign-in is the next backend milestone.</h1>
        <p>
          This screen is now a dedicated route in the new app structure. The
          next implementation step is wiring Supabase Auth or Clerk and
          replacing this placeholder with a production login flow.
        </p>
        <div className="stack-list">
          <div className="row-card">
            <div>
              <h3>Email and magic-link login</h3>
              <p>Real auth provider integration belongs here next.</p>
            </div>
          </div>
          <div className="row-card">
            <div>
              <h3>Protected dashboard</h3>
              <p>Middleware and server session checks will gate paid features.</p>
            </div>
          </div>
        </div>
        <div className="hero-actions">
          <Link className="button button-primary" href="/dashboard">
            Continue to dashboard preview
          </Link>
          <Link className="button button-secondary" href="/">
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}
