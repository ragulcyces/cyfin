import { Link } from 'react-router-dom'
import { Dot, Head, Kicker, TalkButton } from '../components/site'
import { LogoWall, Radar, Shield } from '../components/graphics'

export default function Home() {
  return (
    <main className="home">
      <section className="band glow dark">
        <div className="wrap hero">
          <div>
            <Kicker>cybersecurity · IT audit · ERP</Kicker>
            <h1>We build, secure and audit <span className="g">the systems your business runs on</span><Dot /></h1>
            <p className="lead">Our engineers build and protect your systems, and our auditors make sure they pass every check.</p>
            <div className="btns"><TalkButton /></div>
          </div>
          <Radar />
        </div>
      </section>

      <section className="band cream">
        <div className="wrap gap-grid">
          <div>
            <Kicker>the gap</Kicker>
            <h2>Security, audit and ERP usually sit with three vendors, and the gaps end up on your desk<Dot /></h2>
            <div className="finds" style={{ marginTop: 36 }}>
              <div className="fr one"><b>A pentest report arrives and nobody is sure who should fix what.</b></div>
              <div className="fr one"><b>The auditor flags an access issue that IT only hears about months later.</b></div>
              <div className="fr one"><b>The ERP goes live without the approval steps the auditor will check.</b></div>
            </div>
          </div>
          <div>
            <p className="lead" style={{ margin: '0 0 24px' }}>When one team does all three, the person who finds a problem is still there when it gets fixed, and still there when the auditor asks about it.</p>
            <div className="vflow">
              <div className="card"><b>Find</b><div><span className="who">Cyces security engineers</span><p>We test your apps, APIs, networks and cloud the way an attacker would.</p></div></div>
              <div className="card"><b>Fix</b><div><span className="who">Cyces engineers with your team</span><p>We help your developers make the changes, then test again.</p></div></div>
              <div className="card"><b>Prove</b><div><span className="who">Audit team</span><p>We test the control and put together the evidence your auditor asks for.</p></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="band dark dots">
        <div className="wrap">
          <Head k="services" title="Four kinds of work, often for the same client" />
          <div className="bento">
            <Link className="card big-c" to="/cybersecurity">
              <h3>Cybersecurity</h3>
              <p>Security testing, ISO 27001 and SOC 2 readiness, privacy compliance and planning for post-quantum encryption.</p>
              <ul className="chips"><li>Quantum readiness</li><li>Web and API testing</li><li>VAPT</li><li>ISO 27001</li><li>SOC 2</li><li>DPDP and PDPL</li></ul>
              <Shield />
              <span className="lnk">Explore cybersecurity</span>
            </Link>
            <Link className="card" to="/it-audit"><h3>IT Audit</h3><p>Reviews of IT general controls, ERP access and audit trails, led by a former Big-4 senior manager.</p><span className="lnk">IT audit and controls</span></Link>
            <Link className="card" to="/erp"><h3>ERP</h3><p>Zoho, NetSuite, ERPNext, Odoo and Business Central, set up with the right controls from day one.</p><span className="lnk">ERP</span></Link>
            <Link className="card" to="/finance-mis"><h3>Finance MIS</h3><p>Dashboards for cash, receivables and revenue that match your books.</p><span className="lnk">Finance MIS</span></Link>
            <Link className="card red-c" to="/uae-e-invoicing"><h3>UAE e-Invoicing</h3><div className="d">1 Jan 2027</div><p>E-invoicing goes live for UAE businesses with revenue of AED 50 million or more.</p><span className="lnk">Get ready</span></Link>
          </div>
        </div>
      </section>

      <section className="band cream">
        <div className="wrap">
          <Head k="why now" title="The encryption protecting your data has an expiry date" />
          <div className="stats" style={{ '--n': 3 } as React.CSSProperties}>
            <div className="stat"><b>2030</b><span>NIST deprecates RSA and elliptic-curve encryption, the kind behind most logins, payments and VPNs.</span></div>
            <div className="stat"><b>Today</b><span>Attackers can copy encrypted data now and unlock it once those algorithms are broken.</span></div>
            <div className="stat"><b>Dec<i> 2026</i></b><span>Amazon, Apple, Google, Microsoft and others backed moving to post-quantum encryption as soon as possible.</span></div>
          </div>
        </div>
        <div className="wrap qf" style={{ marginTop: 80 }}>
          <div>
            <h3 className="qh">We get you ready well before the deadline<Dot /></h3>
            <ol className="qsteps">
              <li><b>Map</b> every key, certificate and library you use, including the ones inside vendor products.</li>
              <li><b>Rank</b> each one by how long the data it protects has to stay private.</li>
              <li><b>Plan</b> the switch to the new standards, with costs, owners and dates.</li>
            </ol>
            <p className="qnote">US agencies see no immediate threat to today's encryption. The pressure comes from how long a switch like this takes to plan and run.</p>
            <div className="btns"><TalkButton /></div>
          </div>
          <div className="panel">
            <div className="ph"><b>Cryptographic inventory</b></div>
            <table className="tbl">
              <tbody>
                <tr><th>System</th><th>Uses</th><th className="hide-s">Keep secret</th><th>Risk</th></tr>
                {([
                  ['Customer portal', 'RSA-2048', '10+ yrs', '56px', 'High', false],
                  ['Site-to-site VPN', 'ECDH P-256', '7 yrs', '48px', 'High', false],
                  ['Partner API', 'ECDSA P-256', '3 yrs', '30px', 'Medium', false],
                  ['Backups at rest', 'AES-256', '10+ yrs', '12px', 'Safe', true],
                ] as const).map(([s, a, k, w, r, safe]) => (
                  <tr key={s}>
                    <td>{s}</td><td className="alg">{a}</td><td className="hide-s">{k}</td>
                    <td><div className={`risk${safe ? ' safe' : ''}`}><i style={{ '--w': w } as React.CSSProperties} /><span>{r}</span></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="band dark">
        <div className="wrap">
          <Head k="what we work to" title="The frameworks we work to" aside="We map each control once, so the same evidence covers every framework it touches." />
        </div>
        <LogoWall />
        <div className="wrap" style={{ marginTop: 40 }}><Link className="lnk" to="/compliance">See how we map controls</Link></div>
      </section>

      <section className="band cream close">
        <div className="wrap close-row">
          <h2>If any of this sounds familiar, <span className="g">we'd be glad to talk it through</span><Dot /></h2>
          <TalkButton />
        </div>
      </section>
    </main>
  )
}
