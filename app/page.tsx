import { Activity, ArrowRight, Building2, CircleAlert, Factory, FlaskConical, Radio, Wrench } from "lucide-react";
import Link from "next/link";
import { Brand } from "@/components/shell";

const demos = [
  { href: "/company", label: "Company", detail: "Monitor machine status and report production breakdowns.", icon: Building2 },
  { href: "/technician", label: "Technician", detail: "Review the maintenance roster and technician availability.", icon: Wrench },
  { href: "/admin", label: "Admin", detail: "Review open incidents from the dispatch desk.", icon: Radio },
];

export default function Home() {
  return <div className="landing">
    <header className="landing-header"><div className="landing-width"><Brand /><span className="demo-label"><FlaskConical size={14} /> Synthetic demo data</span></div></header>
    <main>
      <section className="landing-hero">
        <div className="landing-width hero-layout">
          <div><p className="eyebrow"><Factory size={16} /> TEXTILE MAINTENANCE</p><h1>Coordinate textile breakdown response.</h1><p className="hero-copy">See which machines are running, log breakdowns, and check technician availability from one workspace.</p><Link href="/company" className="button primary">Open Company demo <ArrowRight size={18} /></Link></div>
          <div className="landing-illustration" aria-hidden="true"><div className="illustration-head"><Activity size={16} /> Production floor</div><div className="illustration-row"><span className="illustration-icon"><Factory size={20} /></span><div><strong>Circular Knitting 02</strong><small>Knitting Hall A</small></div><span className="badge red"><span className="status-dot" /> Breakdown</span></div><div className="illustration-row"><span className="illustration-icon"><Factory size={20} /></span><div><strong>Rotary Print Line 01</strong><small>Printing Hall B</small></div><span className="badge green"><span className="status-dot" /> Operational</span></div><div className="illustration-footer"><CircleAlert size={17} /> Open incidents appear in the dispatch queue</div></div>
        </div>
      </section>
      <section className="landing-width demo-section"><h2>Explore a workspace</h2><div className="demo-grid">{demos.map(({ href, label, detail, icon: Icon }) => <Link className="demo-card" href={href} key={href}><span className="section-icon"><Icon size={22} /></span><ArrowRight className="demo-arrow" size={19} /><h3>{label}</h3><p>{detail}</p></Link>)}</div></section>
    </main>
  </div>;
}
