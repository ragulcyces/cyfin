// Removed from the site 2026-12-04: Tally shows its own thank-you message after submit.
// Kept for reference. Needed imports: Dot, Kicker from '../components/site', useLocation from 'react-router-dom'.

/* ================= THANK YOU ================= */
export function ThankYou() {
  const name = (useLocation().state as { name?: string } | null)?.name?.trim().split(/\s+/)[0]
  return (
    <main>
      <section className="band glow dark" style={{ minHeight: '72vh' }}>
        <div className="wrap">
          <Kicker>request received</Kicker>
          <h1 style={{ maxWidth: '15ch' }}>Thanks{name ? ` ${name}` : ''}, <span className="g">we'll be in touch within a day</span><Dot /></h1>
          <p className="lead">Your message is in. Here is what happens next.</p>
          <div className="steps" style={{ '--n': 3, marginTop: 56 } as React.CSSProperties}>
            <div><h3>We confirm a slot</h3><p>Two or three times that suit both sides.</p></div>
            <div><h3>A few short questions</h3><p>So the call starts on your systems.</p></div>
            <div><h3>The call</h3><p>Thirty minutes and a clear next step.</p></div>
          </div>
        </div>
      </section>
    </main>
  )
}
