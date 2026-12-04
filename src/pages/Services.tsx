import { Link } from 'react-router-dom'
import { CloseBand, Dot, Faq, Finds, Head, Kicker, Steps, TalkButton } from '../components/site'
import { Countdown, FiveCorner, Timeline } from '../components/graphics'

const v = (o: Record<string, string | number>) => o as React.CSSProperties

/* ================= IT AUDIT ================= */
export function ItAudit() {
  return (
    <main>
      <section className="band glow dark">
        <div className="wrap hero">
          <div>
            <Kicker>IT audit and controls</Kicker>
            <h1>IT controls your auditor signs off <span className="g">without a second round</span><Dot /></h1>
            <p className="lead">Our reviews are led by a Chartered Accountant who ran Big-4 audits of listed companies, so we test your IT general controls, ERP access and audit trail the way your statutory auditor will.</p>
            <div className="btns"><TalkButton /></div>
          </div>
          <div className="panel">
            <div className="ph"><b>Risk and control matrix</b><span className="sample">Sample excerpt</span></div>
            <table className="tbl"><tbody>
              <tr><th>ID</th><th>Control</th><th>Result</th></tr>
              {([
                ['AC-01', 'Quarterly user access review', 'r', 'Deficiency'],
                ['AC-03', 'Leavers removed within 1 working day', 'c', 'Effective'],
                ['CM-02', 'Changes approved before production', 'c', 'Effective'],
                ['CM-05', 'Developers have no production access', 'r', 'Deficiency'],
                ['OP-04', 'Backup restore tested', 'q', 'Not tested'],
              ] as const).map(([id, c, s, r]) => (
                <tr key={id}><td className="id">{id}</td><td>{c}</td><td><span className={`st ${s}`}>{r}</span></td></tr>
              ))}
            </tbody></table>
          </div>
        </div>
      </section>

      <section className="band cream">
        <div className="wrap">
          <Head k="what auditors test" title="Every IT audit looks at these four areas" />
          <div className="cards g4">
            <div className="card"><h3>Access</h3><p>Joiners, movers and leavers, privileged users and periodic reviews.</p></div>
            <div className="card"><h3>Change</h3><p>Approval, testing and separation between development and production.</p></div>
            <div className="card"><h3>Operations</h3><p>Backups, restores, job monitoring and incident handling.</p></div>
            <div className="card"><h3>Development</h3><p>New systems, ERP upgrades and data migrations.</p></div>
          </div>
          <ul className="chips" style={{ marginTop: 24 }}><li>ERP application controls</li><li>Segregation of duties</li><li>Audit trail, Rule 3(1)</li><li>ICFR, Sec 143(3)(i)</li><li>SOX 404 for US-listed parents</li></ul>
        </div>
      </section>

      <section className="band dark dots">
        <div className="wrap">
          <Head k="where it fails" title="Many findings are evidence gaps you can close before fieldwork" />
          <Finds rows={[
            ['Access', 'Leavers still active in the ERP weeks after exit.', 'HR-to-IT leaver feed with a daily check'],
            ['Access', 'Shared admin IDs, so nobody can show who changed what.', 'Named accounts and privileged access logs'],
            ['Change', 'Developers with direct production access.', 'Deployment through a pipeline with approvals'],
            ['Change', 'Changes approved on chat, with nothing the auditor can sample.', 'Tickets that link approval to deployment'],
            ['Audit trail', 'Edit log switched off for part of the year.', 'Configuration lock and a monthly check'],
          ]} />
        </div>
      </section>

      <section className="band cream">
        <div className="wrap">
          <Head k="method" title="We test the way your auditor samples" />
          <Steps items={[
            ['Walkthroughs', 'Each process traced end to end with the people who run it.'],
            ['Design', 'Does the control, as written, address the risk?'],
            ['Operation', 'Sample-based testing across the period, as auditors sample.'],
            ['Remediate', 'Fixes with owners and dates, and Cyces engineers for the technical ones.'],
            ['Evidence', 'Workpapers and an evidence pack ready for fieldwork.'],
          ]} />
        </div>
      </section>

      <section className="band dark">
        <div className="wrap">
          <Head k="why us" title="We've worked on the auditor's side" />
          <div className="stats" style={v({ '--n': 3 })}>
            <div className="stat"><b>9<i> yrs</i></b><span>Big-4 audit, last as Senior Manager</span></div>
            <div className="stat"><b>PCAOB</b><span>US GAAP audits led for public interest entities</span></div>
            <div className="stat"><b>12<i>–</i>15</b><span>person audit teams managed per engagement</span></div>
          </div>
          <div className="std"><b>Deliverables</b><span>Risk and control matrix</span><span>Test workpapers</span><span>Deficiency tracker with owners</span><span>Management response support</span></div>
        </div>
      </section>

      <section className="band cream">
        <div className="wrap split">
          <div><Kicker>questions</Kicker><h2>Common questions<Dot /></h2></div>
          <Faq items={[
            ['What does the audit trail rule require?', 'Since 1 April 2023, accounting software used by Indian companies must keep an edit log of every change that cannot be disabled, and your auditor reports on it under Rule 11(g).'],
            ['Can you work alongside our Big-4 auditor?', 'Yes. We prepare evidence in their format and can attend walkthroughs. Your statutory auditor stays independent.'],
            ['Which ERPs do you review?', 'SAP, Oracle, NetSuite, Dynamics, Zoho, Tally and ERPNext.'],
          ]} />
        </div>
      </section>

      <CloseBand tone="dark" title="Get to your next audit" grey="with the evidence ready" />
    </main>
  )
}

/* ================= ERP ================= */
const GANTT: [string, string, string, boolean][] = [
  ['Discover', '0%', '16%', true], ['Design', '12%', '20%', true], ['Build', '28%', '34%', false], ['Migrate', '50%', '20%', false],
  ['Test (UAT)', '64%', '18%', false], ['Go-live', '82%', '6%', false], ['Hypercare', '86%', '14%', false],
]

export function Erp() {
  return (
    <main>
      <section className="band glow dark">
        <div className="wrap hero">
          <div>
            <Kicker>ERP implementation partner</Kicker>
            <h1>An ERP set up around <span className="g">how your finance team works</span><Dot /></h1>
            <p className="lead">Finance people design the process, Cyces engineers build the integrations, and the controls your auditor checks are in place from day one.</p>
            <div className="btns"><TalkButton /></div>
          </div>
          <div className="panel">
            <div className="ph"><b>Implementation plan</b><span className="sample">Sample, mid-size rollout</span></div>
            <div className="gantt">
              {GANTT.map(([n, s, w, on]) => [
                <span key={n}>{n}</span>,
                <div className="bar" key={`${n}-b`}><i className={on ? 'on' : undefined} style={v({ '--s': s, '--w': w })} /></div>,
              ])}
              <div className="wk"><span>Week 1</span><span>6</span><span>12</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="band cream">
        <div className="wrap">
          <Head k="platforms" title="Five platforms, and help picking the right one" />
          <div className="cards g5">
            <div className="card"><h3>Zoho</h3><p>Growing companies on Zoho Books or CRM, with GST and UAE VAT built in.</p></div>
            <div className="card"><h3>NetSuite</h3><p>Multi-entity, multi-currency groups that need consolidation.</p></div>
            <div className="card"><h3>ERPNext</h3><p>Open source with no per-user licence fee, fully customisable.</p></div>
            <div className="card"><h3>Odoo</h3><p>Modular rollouts: accounting first, then inventory, manufacturing or POS.</p></div>
            <div className="card"><h3>Business Central</h3><p>Microsoft 365 companies that want Excel, Teams and Power BI connected.</p></div>
          </div>
        </div>
      </section>

      <section className="band dark dots">
        <div className="wrap">
          <Head k="why projects slip" title="ERP projects tend to slip for the same few reasons" aside="We plan around each of them from the first week." />
          <Finds rows={[
            ['Data', 'Duplicate customers and old items migrated as they are.', 'Master data cleaned before migration'],
            ['Process', 'Customising before anyone agrees how the process should run.', 'Process sign-off before build'],
            ['People', 'Finance users seeing the system for the first time at UAT.', 'Weekly demos from week three'],
            ['Controls', 'Roles copied from the old system, conflicts included.', 'Fresh role design with SoD rules'],
            ['Timing', 'Go-live scheduled on top of a quarter-end close.', 'Go-live at the start of a quiet month'],
          ]} />
        </div>
      </section>

      <section className="band cream">
        <div className="wrap">
          <Head k="method" title="Five phases, with the same team throughout" />
          <Steps items={[
            ['Discover', 'Current process, reports and pain points.'],
            ['Design', 'To-be process, chart of accounts and roles.'],
            ['Build and migrate', 'Configuration, integrations and clean data.'],
            ['Test', 'UAT run by your finance team on real scenarios.'],
            ['Go-live and care', 'Cut-over, the first close together and hypercare.'],
          ]} />
        </div>
      </section>

      <section className="band dark">
        <div className="wrap qf">
          <div><Kicker>built in</Kicker><h2>Audit-ready from day one<Dot /></h2><p className="lead">Our audit team is part of the project, so roles, approvals and the audit trail go in during the build, and there's nothing to retrofit before your first audit.</p></div>
          <ul className="dl">
            <li><b>Roles and segregation of duties</b><span>No one can create a vendor and approve its payment</span></li>
            <li><b>Approval workflows</b><span>Purchase, payment and journal approvals with limits</span></li>
            <li><b>Audit trail and period locks</b><span>Edit log on, closed periods locked</span></li>
            <li><b>Integrations</b><span>Banks, payment gateways, GST and e-invoicing, CRM</span></li>
          </ul>
        </div>
      </section>

      <section className="band cream">
        <div className="wrap split">
          <div><Kicker>questions</Kicker><h2>Common questions<Dot /></h2></div>
          <Faq items={[
            ['Which ERP should we pick?', 'It depends on entities, currencies, industry modules and who will maintain it. We compare two or three options against your processes before you sign a licence.'],
            ['Can you move us off Tally?', 'Yes. We migrate masters, opening balances and open items, and run Tally in parallel for the first close.'],
            ['Will it handle UAE e-invoicing?', <>We map your invoices to the UAE data standard and connect the ERP to an Accredited Service Provider. <Link to="/uae-e-invoicing">See UAE e-invoicing</Link></>],
          ]} />
        </div>
      </section>

      <CloseBand tone="dark" title="Tell us what you use today" grey="and we'll map the way forward" />
    </main>
  )
}

/* ================= FINANCE MIS ================= */
export function FinanceMis() {
  return (
    <main>
      <section className="band glow dark">
        <div className="wrap hero">
          <div>
            <Kicker>finance MIS</Kicker>
            <h1>The numbers leadership asks for, <span className="g">ready before they ask</span><Dot /></h1>
            <p className="lead">Dashboards for cash, receivables, payables, inventory and revenue, built on your ERP and matched to your ledger, so the board pack stops being a spreadsheet job every month.</p>
            <div className="btns"><TalkButton /></div>
          </div>
          <div className="panel">
            <div className="ph"><b>Finance overview</b><span className="sample">Sample data</span></div>
            <div className="kpis">
              <div className="kpi"><span>DSO</span><b>48</b><em>-6 days</em></div>
              <div className="kpi"><span>Cash runway</span><b>14<small style={{ fontSize: 14 }}> mo</small></b></div>
              <div className="kpi hide-s"><span>Gross margin</span><b>38%</b></div>
            </div>
            <div className="sample" style={{ marginBottom: 4 }}>Receivables ageing (days)</div>
            <div className="bars">
              {([['90%', '0-30', false], ['60%', '31-60', false], ['35%', '61-90', false], ['28%', '91-180', true], ['14%', '180+', true]] as const).map(([h, l, on]) => (
                <div key={l}><i className={on ? 'on' : undefined} style={v({ '--h': h })} />{l}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band cream">
        <div className="wrap">
          <Head k="the problem" title="Month-end shouldn't depend on one person's spreadsheet" />
          <Finds rows={[
            ['Speed', 'Five exports and a chain of lookups, and the pack is late every month.', 'Automated refresh from the ERP'],
            ['Trust', "Dashboard totals that don't tie back to the trial balance.", 'Every figure reconciled to the GL'],
            ['Depth', 'A board question that takes a week to answer.', 'Drill-down to the transaction'],
          ]} />
        </div>
      </section>

      <section className="band dark dots">
        <div className="wrap">
          <Head k="what we build" title="Five views your CFO will open every week" />
          <div className="cards g5">
            <div className="card"><h3>Cash</h3><p>Daily bank position and a rolling 13-week cash forecast.</p></div>
            <div className="card"><h3>Receivables</h3><p>Ageing, DSO and collections by owner and customer.</p></div>
            <div className="card"><h3>Payables</h3><p>Due dates, DPO and early-payment discounts.</p></div>
            <div className="card"><h3>Inventory</h3><p>Turns, slow-moving stock and margin by SKU.</p></div>
            <div className="card"><h3>Revenue</h3><p>By product, region and customer, with MRR for subscriptions.</p></div>
          </div>
        </div>
      </section>

      <section className="band cream">
        <div className="wrap">
          <Head k="method" title="Built on your ledger and checked before handover" />
          <Steps n={4} items={[
            ['Map the pack', 'Every report leadership uses today, and the questions behind it.'],
            ['Connect', 'ERP, banks and the spreadsheets that hold real data.'],
            ['Reconcile', 'Each number tied to the trial balance before sign-off.'],
            ['Hand over', 'Refresh automated, and your team trained to extend it.'],
          ]} />
        </div>
      </section>

      <CloseBand tone="dark" title="Send us last month's pack" grey="and we'll show you what could run on its own" />
    </main>
  )
}

/* ================= UAE E-INVOICING ================= */
export function Uae() {
  return (
    <main>
      <section className="band glow dark">
        <div className="wrap hero">
          <div>
            <Kicker>UAE e-invoicing</Kicker>
            <h1>Ready for e-invoicing <span className="g">on 1 January 2027</span><Dot /></h1>
            <p className="lead">We clean up your invoice data, connect your ERP to an Accredited Service Provider and run test invoices well before your go-live date.</p>
            <div className="btns"><TalkButton /></div>
          </div>
          <div className="panel">
            <div className="ph"><b>Go-live readiness</b></div>
            <Countdown />
            <ul className="check" style={{ marginTop: 18 }}>
              <li>TRNs and customer master cleaned</li>
              <li>Invoice fields mapped to the UAE standard</li>
              <li className="o">Accredited Service Provider contracted</li>
              <li className="o">End-to-end test invoices passed</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="band cream">
        <div className="wrap">
          <Head k="timeline" title="Large businesses go first, and everyone follows in 2027" />
          <Timeline variant="uae" cut="36%" items={[
            { state: 'past', label: 'Jul 2026', text: 'Voluntary pilot opens.' },
            { state: 'past', label: 'Oct 2026', text: 'Large businesses appoint a provider.' },
            { state: 'now', label: 'Jan 2027', text: 'Go-live: revenue of AED 50M or more.' },
            { state: '', label: 'Mar 2027', text: 'Smaller businesses appoint a provider.' },
            { state: '', label: 'Jul 2027', text: 'Go-live: smaller businesses.' },
            { state: '', label: 'Oct 2027', text: 'Go-live: government entities.' },
          ]} />
          <p className="note">B2C transactions are currently out of scope. Deadlines have moved once already, so we re-check the Ministry of Finance schedule before every plan.</p>
        </div>
      </section>

      <section className="band dark dots">
        <div className="wrap qf">
          <div><Kicker>how it works</Kicker><h2>How an <span style={{ whiteSpace: 'nowrap' }}>e-invoice</span> moves<Dot /></h2><p className="lead">The UAE uses a Peppol-based five-corner model. Your ERP sends the invoice to your provider, which validates it, passes it to the buyer's provider and reports it to the tax authority.</p></div>
          <div className="panel"><FiveCorner /></div>
        </div>
      </section>

      <section className="band cream">
        <div className="wrap">
          <Head k="readiness" title="Five steps to a clean go-live" />
          <Steps items={[
            ['Data check', 'TRNs, tax codes, item and customer masters, mandatory fields.'],
            ['Provider', 'Shortlist and contract an Accredited Service Provider.'],
            ['ERP mapping', 'Invoice, credit note and self-billing formats mapped and built.'],
            ['Testing', 'End-to-end test invoices with your provider and key buyers.'],
            ['Go-live', 'Cut-over, monitoring and rejection handling for the first month.'],
          ]} />
        </div>
      </section>

      <section className="band dark">
        <div className="wrap split">
          <div><Kicker>questions</Kicker><h2>Common questions<Dot /></h2></div>
          <Faq items={[
            ['What is an Accredited Service Provider?', 'A provider approved by the UAE Ministry of Finance to exchange e-invoices over Peppol and report them to the tax authority. Every in-scope business must appoint one.'],
            ['Can our current ERP do this?', "Most modern ERPs connect through the provider's API. The work is usually in the data mapping and testing, which is where we start."],
          ]} />
        </div>
      </section>

      <CloseBand tone="cream" title="Your go-live date is fixed," grey="so let's see where you stand" />
    </main>
  )
}
