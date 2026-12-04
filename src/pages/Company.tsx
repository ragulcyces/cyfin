import { CloseBand, ContactForm, Dot, Head, Kicker } from '../components/site'
import { Venn } from '../components/graphics'

/* ================= ABOUT ================= */
export function About() {
  return (
    <main>
      <section className="band glow dark">
        <div className="wrap hero">
          <div>
            <Kicker>about</Kicker>
            <h1>Engineers and auditors <span className="g">in one team</span><Dot /></h1>
            <p className="lead">CyFin brings together Cyces and RJ Narayanan's audit and finance practice.</p>
          </div>
          <Venn />
        </div>
      </section>

      <section className="band cream">
        <div className="wrap qf">
          <div><Kicker>why we started</Kicker><h2>Security, audit and ERP work keep running into each other<Dot /></h2></div>
          <div>
            <p className="lead" style={{ margin: 0 }}>A pentest finding turns into an audit deficiency. An ERP rollout creates new access risks. A new privacy law needs engineers and controls people in the same room, so we put them on the same team.</p>
            <p className="lead" style={{ marginTop: 20 }}>Cyces has been designing, building and securing software for clients since 2017. RJ Narayanan spent nine years in Big-4 audit, the last of them as a Senior Manager leading audits of listed companies. CyFin puts both on the same projects, so the people who build and secure your systems work next to the people who know what your auditor will ask for.</p>
          </div>
        </div>
      </section>

      <section className="band dark dots">
        <div className="wrap">
          <Head k="how we work" title="What you can expect from us" />
          <div className="cards g3">
            <div className="card"><h3>Plain words</h3><p>Every report opens with what it means for the business, on one page.</p></div>
            <div className="card"><h3>We fix what we find</h3><p>Findings come with the engineers to close them.</p></div>
            <div className="card"><h3>You own the work</h3><p>Every inventory, matrix and workpaper is yours to keep.</p></div>
          </div>
        </div>
      </section>

      <CloseBand tone="cream" title="We'd like to hear" grey="what you're working on" />
    </main>
  )
}

/* ================= CONTACT ================= */
export function Contact() {
  return (
    <main>
      <section className="band glow dark">
        <div className="wrap hero" style={{ alignItems: 'start' }}>
          <div>
            <Kicker>contact</Kicker>
            <h1>Tell us what you're working on <span className="g">and we'll get back within a day</span><Dot /></h1>
            <div className="card red-c" style={{ marginTop: 32, maxWidth: 460 }}>
              <h3>Security incident right now?</h3>
              <p>Indian organisations must report certain incidents to CERT-In within 6 hours, so get in touch straight away.</p>
            </div>
          </div>
          <ContactForm title="Send us a note" sub="Someone senior reads every message." />
        </div>
      </section>
    </main>
  )
}
