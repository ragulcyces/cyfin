import { Link } from 'react-router-dom'
import { CloseBand, Dot, Faq, Finds, Head, Kicker, Steps, TalkButton } from '../components/site'

const v = (o: Record<string, string | number>) => o as React.CSSProperties

/* ================= CYBERSECURITY ================= */
export function Cybersecurity() {
  return (
    <main>
      <section className="band glow dark">
        <div className="wrap hero">
          <div>
            <Kicker>cybersecurity</Kicker>
            <h1>Find out where you're exposed <span className="g">and fix the worst first</span><Dot /></h1>
            <p className="lead">Cyces engineers test your applications, networks and cloud the way an attacker would. Our audit team then maps what we find to ISO 27001, SOC 2, DPDP or whatever your regulator expects.</p>
            <div className="btns"><TalkButton /></div>
          </div>
          <div className="panel">
            <div className="ph"><b>Security programme</b></div>
            <table className="tbl"><tbody>
              <tr><th>Workstream</th><th>Status</th><th className="hide-s">Next</th></tr>
              <tr><td>Web and API test</td><td><span className="st r">2 critical fixed</span></td><td className="sample hide-s">Retest 12 Dec</td></tr>
              <tr><td>Cloud review (AWS)</td><td><span className="st c">In progress</span></td><td className="sample hide-s">IAM findings</td></tr>
              <tr><td>ISO 27001 readiness</td><td><span className="st c">71 of 93 controls</span></td><td className="sample hide-s">Internal audit</td></tr>
              <tr><td>Quantum readiness</td><td><span className="st q">Scoped</span></td><td className="sample hide-s">Discovery</td></tr>
            </tbody></table>
            <div className="meter"><i style={v({ '--w': '64%' })} /></div>
            <div className="mrow"><span>Programme 64% complete</span><span>Board update Jan</span></div>
          </div>
        </div>
      </section>

      <section className="band cream">
        <div className="wrap">
          <Head k="where attacks land" title="The gaps we look for first are the ordinary ones" />
          <Finds rows={[
            ['Access control', "Someone changes an ID in the API and sees another customer's data.", 'We test every endpoint by hand'],
            ['Exposure', 'An admin panel, storage bucket or old test server is left open to the internet.', 'We map everything visible from outside'],
            ['Identity', 'Cloud roles have more access than they need, or API keys sit inside code and mobile apps.', 'We review cloud access and secrets'],
            ['Cryptography', 'TLS and VPNs still rely on RSA key exchange.', 'We list every place old encryption is used'],
          ]} />
        </div>
      </section>

      <section className="band dark dots">
        <div className="wrap">
          <Head k="services" title="What we can take on" />
          <div className="cards g2">
            <div className="card" style={{ borderColor: '#3a1018' }}><h3>Quantum readiness</h3><p>We find every place you rely on RSA and elliptic-curve encryption, and plan the move to the new post-quantum standards.</p><ul className="chips"><li>CBOM</li><li>Mosca risk ranking</li><li>Hybrid TLS roadmap</li></ul></div>
            <Link className="card" to="/security-testing"><h3>Security testing</h3><p>Hands-on testing of web, mobile, API, network and cloud, scored with CVSS and retested after the fixes.</p><ul className="chips"><li>OWASP ASVS</li><li>MASVS</li><li>VAPT</li><li>CIS Benchmarks</li></ul><span className="lnk">Security Testing</span></Link>
            <Link className="card" to="/compliance"><h3>Compliance and privacy</h3><p>ISO 27001, SOC 2, DPDP and PDPL run from one set of controls, so evidence is collected once.</p><ul className="chips"><li>ISO/IEC 27001:2022</li><li>SOC 2 Type I and II</li><li>DPDP</li><li>PDPL</li></ul><span className="lnk">Compliance and Privacy</span></Link>
            <div className="card"><h3>Security operations</h3><p>Phishing drills, incident runbooks and practice runs, so your team knows what to do on a bad day, including reporting to CERT-In within 6 hours.</p><ul className="chips"><li>Phishing drills</li><li>Incident runbooks</li><li>Tabletop exercises</li></ul></div>
          </div>
        </div>
      </section>

      <section className="band cream">
        <div className="wrap">
          <Head k="how we work" title="How an engagement runs" />
          <Steps items={[
            ['Scope', "We agree what's in scope, the rules and the test windows, in writing."],
            ['Test', 'Automated scans first, then manual testing where the scanners stop.'],
            ['Report', 'Every finding comes with a CVSS score, proof and the exact fix.'],
            ['Fix', 'Our engineers work with your developers until the fixes ship.'],
            ['Prove', 'We retest, test the control and hand over the evidence.'],
          ]} />
          <div className="hold" style={{ marginTop: 48 }}><b>Proof band, held</b><span>Named Cyces security work, counts or team certifications (OSCP, CEH, ISO 27001 LA) go here once confirmed.</span></div>
        </div>
      </section>

      <section className="band dark">
        <div className="wrap split">
          <div><Kicker>questions</Kicker><h2>Questions we usually get<Dot /></h2></div>
          <Faq items={[
            ['Will testing take production down?', 'We agree the rules first. Heavy tests run on staging or in a window you approve, and we stop straight away if anything looks unstable.'],
            ['Can you work with our existing auditor?', 'Yes. We prepare evidence in the format they expect and can join the walkthroughs.'],
          ]} />
        </div>
      </section>

      <CloseBand tone="cream" title="Tell us what you run" grey="and we'll suggest what to test first" />
    </main>
  )
}

/* ================= SECURITY TESTING ================= */
export function SecurityTesting() {
  return (
    <main>
      <section className="band glow dark">
        <div className="wrap hero">
          <div>
            <Kicker>security testing</Kicker>
            <h1>Find the weak spots <span className="g">before someone else does</span><Dot /></h1>
            <p className="lead">We test your apps, APIs, networks and cloud by hand, then stay with your developers until the fixes are in and retested.</p>
            <div className="btns"><TalkButton /></div>
          </div>
          <div className="panel">
            <div className="ph"><b>Test log</b><span className="sample">Sample engagement</span></div>
            <pre className="term">
              <span className="pr">$ scope</span>{'    app.example.com, api.example.com\n'}
              <span className="pr">$ baseline</span>{' 1,284 requests mapped\n'}
              <span className="hi">[critical]</span>{" GET /api/invoices/{id} returns\n           other tenants' data\n"}
              <span className="hi">[high]</span>{'     support role can call /admin/users\n'}
              <span className="ok">[medium]</span>{'   no rate limit on /auth/otp\n'}
              <span className="ok">[low]</span>{'      TLS 1.2 allows RSA key exchange\n'}
              <span className="pr">$ retest</span>{'   critical, high '}<span className="hi">fixed</span>
            </pre>
          </div>
        </div>
      </section>

      <section className="band cream">
        <div className="wrap">
          <Head k="scope" title="What we test" />
          <div className="cards g4">
            <div className="card"><h3>Web and API</h3><small className="ref">OWASP ASVS</small><p>Authentication, sessions, access control and business logic, endpoint by endpoint.</p></div>
            <div className="card"><h3>Mobile</h3><small className="ref">OWASP MASVS</small><p>Local storage, transport, hard-coded secrets and tampering on Android and iOS.</p></div>
            <div className="card"><h3>Network VAPT</h3><small className="ref">PTES</small><p>External and internal: servers, firewalls, VPNs and Active Directory paths.</p></div>
            <div className="card"><h3>Cloud and code</h3><small className="ref">CIS Benchmarks</small><p>AWS, Azure and GCP identity, storage and logging, plus secure code review.</p></div>
          </div>
        </div>
      </section>

      <section className="band dark dots">
        <div className="wrap">
          <Head k="what scanners miss" title="The findings that matter usually need a person" aside="Scanners are good at spotting missing patches. The serious issues come from someone thinking about how your business could be abused." />
          <Finds rows={[
            ['Broken access', "Changing one number in a URL shows another customer's invoice.", 'Object-level checks on every route'],
            ['Business logic', 'The same refund or coupon applied twice in parallel requests.', 'Race-condition and workflow testing'],
            ['Privilege', 'A support login reaching admin-only APIs.', 'Role matrix tested in both directions'],
            ['Secrets', 'Payment or cloud keys bundled inside the mobile app.', 'Binary and repository review'],
          ]} />
        </div>
      </section>

      <section className="band cream">
        <div className="wrap">
          <Head k="method" title="How a test runs" />
          <Steps items={[
            ['Scope', 'Targets, test accounts, windows and rules signed off.'],
            ['Map', 'A first pass over every route and service.'],
            ['Attack', 'Manual testing against ASVS, MASVS or PTES.'],
            ['Fix', 'We walk your developers through each finding in your own stack.'],
            ['Retest', 'Every fix checked again, with a retest letter at the end.'],
          ]} />
        </div>
      </section>

      <section className="band dark">
        <div className="wrap qf">
          <div><Kicker>the report</Kicker><h2>A report your board and your developers can both use<Dot /></h2></div>
          <ul className="dl">
            <li><b>Executive summary</b><span>Risk in plain words, on one page</span></li>
            <li><b>Findings with CVSS scores</b><span>Proof of exploit, affected assets and business impact</span></li>
            <li><b>Fix guidance</b><span>Written for your framework and cloud, with code where useful</span></li>
            <li><b>Retest letter</b><span>For customers, investors or regulators who ask for one</span></li>
          </ul>
        </div>
      </section>

      <section className="band cream">
        <div className="wrap split">
          <div><Kicker>questions</Kicker><h2>Before you book<Dot /></h2></div>
          <Faq items={[
            ['Black, grey or white box?', 'Grey box gives the most value for the time: with test accounts and docs, the effort goes into finding issues. Black box suits an outside-attacker view, and white box adds code access.'],
            ['Will you test in production?', 'Only inside agreed windows and limits. Destructive tests run on staging.'],
            ['How often should we test?', "At least yearly and after major releases. Regulated entities follow their regulator's schedule."],
          ]} />
        </div>
      </section>

      <CloseBand tone="dark" title="Send us a list of what you run" grey="and we'll scope it within a day" />
    </main>
  )
}

/* ================= COMPLIANCE ================= */
export function Compliance() {
  const rows: [string, string, string, string, string, boolean][] = [
    ['Quarterly access review', 'A.5.18', 'CC6.2, CC6.3', 'Security safeguards', '', true],
    ['Encryption at rest and in transit', 'A.8.24', 'CC6.1, CC6.7', 'Security safeguards', '', true],
    ['Incident response', 'A.5.24 to A.5.26', 'CC7.3 to CC7.5', 'Breach intimation', '', true],
    ['Supplier review', 'A.5.19 to A.5.22', 'CC9.2', 'Processor contracts', '', false],
  ]
  return (
    <main>
      <section className="band glow dark">
        <div className="wrap hero">
          <div>
            <Kicker>compliance and privacy</Kicker>
            <h1>Get certified <span className="g">and stay that way</span><Dot /></h1>
            <p className="lead">We run ISO 27001, SOC 2, DPDP and PDPL as one programme. Cyces sets up the technical controls, and our auditors test them before the certification body does.</p>
            <div className="btns"><TalkButton /></div>
          </div>
          <div className="panel">
            <div className="ph"><b>ISO 27001 readiness</b></div>
            <ul className="check">
              <li>Scope and context of the ISMS</li>
              <li>Risk assessment and treatment plan</li>
              <li>Statement of Applicability</li>
              <li className="o">Annex A controls: 71 of 93 in place</li>
              <li className="o">Internal audit and management review</li>
            </ul>
            <div className="meter"><i style={v({ '--w': '76%' })} /></div>
            <div className="mrow"><span>Stage 1 audit in 6 weeks</span><span>76%</span></div>
          </div>
        </div>
      </section>

      <section className="band cream">
        <div className="wrap">
          <Head k="frameworks" title="The frameworks customers and regulators ask about" />
          <div className="cards g4">
            <div className="card"><h3>ISO/IEC 27001:2022</h3><p>93 Annex A controls in four themes. We scope the ISMS, write it and run the internal audit.</p></div>
            <div className="card"><h3>SOC 2</h3><p>Type I proves the design. Type II proves it ran, usually over 3 to 12 months.</p></div>
            <div className="card"><h3>India DPDP</h3><p>Consent, notices, breach reporting and rights requests. Core duties from May 2027, penalties up to ₹250 crore.</p></div>
            <div className="card"><h3>UAE PDPL</h3><p>Federal Decree-Law 45 of 2021: lawful basis, data subject rights and cross-border transfer rules.</p></div>
          </div>
          <ul className="chips" style={{ marginTop: 24 }}><li>SEBI CSCRF</li><li>RBI IT directions</li><li>IRDAI</li></ul>
        </div>
      </section>

      <section className="band dark dots">
        <div className="wrap qf">
          <div><Kicker>map once</Kicker><h2>One control can cover four frameworks<Dot /></h2><p className="lead">Most companies treat each audit as its own project. We keep one set of controls and tag each piece of evidence to every framework it satisfies.</p></div>
          <div className="panel">
            <div className="ph"><b>Control mapping</b><span className="sample">Sample excerpt</span></div>
            <table className="mx"><tbody>
              <tr><th>Control</th><th>ISO 27001</th><th>SOC 2</th><th className="hide-s">DPDP</th></tr>
              {rows.map(([c, iso, soc, dpdp, , full]) => (
                <tr key={c}>
                  <td>{c}</td>
                  <td><i className="dotc" /><span>{iso}</span></td>
                  <td><i className="dotc" /><span>{soc}</span></td>
                  <td className="hide-s"><i className={`dotc${full ? '' : ' o'}`} /><span>{dpdp}</span></td>
                </tr>
              ))}
            </tbody></table>
          </div>
        </div>
      </section>

      <section className="band cream">
        <div className="wrap">
          <Head k="roadmap" title="From first look to certificate" />
          <Steps items={[
            ['Gap assessment', 'Where you stand against each framework in scope.'],
            ['Risk and SoA', 'Risk assessment, treatment plan and Statement of Applicability.'],
            ['Build controls', 'Cyces implements the technical controls and we write the policies.'],
            ['Internal audit', 'Our auditors test every control the way the certifier will.'],
            ['Certification', 'Support through Stage 1, Stage 2 and the Type II window.'],
          ]} />
        </div>
      </section>

      <section className="band dark">
        <div className="wrap split">
          <div><Kicker>questions</Kicker><h2>Common questions<Dot /></h2></div>
          <Faq items={[
            ['Do you issue the certificate?', 'Accredited certification bodies issue ISO certificates and licensed CPA firms issue SOC 2 reports. We get you ready and stay with you through the audit.'],
            ['Do we need a Data Protection Officer under DPDP?', 'Only Significant Data Fiduciaries must appoint a DPO based in India. Every Data Fiduciary must publish a contact for data questions.'],
            ["We're on ISO 27001:2013. Is that still valid?", 'The transition window to the 2022 version closed on 31 October 2025, so certificates need to be on the 2022 version.'],
          ]} />
        </div>
      </section>

      <CloseBand tone="cream" title="Tell us which audit is next" grey="and we'll plan back from the date" />
    </main>
  )
}
