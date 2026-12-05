import { Activity, ArrowUpRight, Building2, ChevronRight, FlaskConical, LayoutDashboard, Radio, Settings2, Wrench } from "lucide-react";
import Link from "next/link";

const workspaces = [
  { href: "/company", label: "Company", icon: Building2 },
  { href: "/technician", label: "Technician", icon: Wrench },
  { href: "/admin", label: "Admin", icon: Settings2 },
] as const;

export function Brand() {
  return <Link href="/" className="brand"><span className="brand-icon"><Wrench size={20} /></span><span>Find<span className="brand-accent">Technician</span></span></Link>;
}

export function Shell({ role, children }: { role: "Company" | "Technician" | "Admin"; children: React.ReactNode }) {
  return <div className="shell">
    <aside className="sidebar">
      <Brand />
      <nav aria-label="Workspace navigation">
        <p className="nav-label">WORKSPACE</p>
        <Link href={workspaces.find(item => item.label === role)!.href} className="nav-item current" aria-current="page"><LayoutDashboard size={18} /> Overview</Link>
        {role === "Company" && <>
          <a className="nav-item" href="#machines"><Activity size={18} /> Machine status</a>
          <a className="nav-item" href="#breakdowns"><Radio size={18} /> Breakdowns</a>
        </>}
        <p className="nav-label switch-label">SWITCH DEMO</p>
        {workspaces.filter(item => item.label !== role).map(({ href, label, icon: Icon }) =>
          <Link className="nav-item" href={href} key={href}><Icon size={18} /> {label}<ArrowUpRight className="nav-arrow" size={14} /></Link>)}
      </nav>
      <div className="sidebar-bottom"><span className="avatar site-avatar">LT</span><div><strong>Loomfield Textiles</strong><small>Demo workspace</small></div></div>
    </aside>
    <div className="workspace">
      <header className="topbar"><div className="breadcrumbs"><Link href="/">Workspace</Link><ChevronRight size={14} /><strong>{role}</strong></div><span className="demo-label"><FlaskConical size={14} /> Synthetic demo data</span></header>
      <main className="content">{children}</main>
    </div>
  </div>;
}
