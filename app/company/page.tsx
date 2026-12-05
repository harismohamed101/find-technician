import { Activity, ArrowDownRight, ArrowRight, CircleAlert, Cog, Factory, Plus, Users } from "lucide-react";
import { Shell } from "@/components/shell";
import { BreakdownList, MachineTable, TechnicianList } from "@/components/overview";
import { getOverview } from "@/lib/db";
import { reportBreakdown } from "./actions";

export const metadata = { title: "Company overview" };
export const dynamic = "force-dynamic";

const errors = {
  invalid: "Choose a machine and priority, and enter a description between 5 and 280 characters.",
  missing: "That machine could not be found. Choose a machine from the list.",
  duplicate: "That machine already has an active breakdown.",
};

export default async function Company({ searchParams }: { searchParams: Promise<{ report?: string }> }) {
  const { report } = await searchParams;
  const { machines, technicians, breakdowns } = getOverview();
  const activeMachines = new Set(breakdowns.map(item => item.machine_id));
  const reportable = machines.filter(machine => !activeMachines.has(machine.id));
  const metrics = [
    { label: "Total machines", value: machines.length, detail: "Across 3 production halls", icon: Cog, tone: "blue" },
    { label: "Operational", value: machines.filter(machine => machine.status === "Operational").length, detail: "Running on the floor", icon: Activity, tone: "green" },
    { label: "Active breakdowns", value: breakdowns.length, detail: "Open service incidents", icon: CircleAlert, tone: "red" },
    { label: "Available technicians", value: technicians.filter(tech => tech.availability === "Available").length, detail: `Of ${technicians.length} on the demo roster`, icon: Users, tone: "blue" },
  ];
  return <Shell role="Company">
    <div className="page-intro"><div><p className="eyebrow"><Factory size={15} /> LOOMFIELD TEXTILES</p><h1>Operations overview</h1><p>Monitor the floor and coordinate breakdown response.</p></div><a href="#report" className="button primary"><Plus size={19} /> Report breakdown</a></div>
    <div className="operations-banner">
      <div><span className="banner-kicker"><span /> MAINTENANCE DESK</span><h2>Production floor</h2><p>Track machine health and open incidents across your site.</p></div>
      <a href="#machines" className="banner-link">View machines <ArrowDownRight size={17} /></a>
      <div className="banner-art" aria-hidden="true"><Cog strokeWidth={0.65} size={124} /><Activity strokeWidth={0.7} size={80} /></div>
    </div>
    <div className="metrics">{metrics.map(({ label, value, detail, icon: Icon, tone }) => <div className="metric" key={label}><div><span className="metric-label">{label}</span><span className={`metric-icon ${tone}`}><Icon size={19} /></span></div><strong>{value}</strong><small>{detail}</small></div>)}</div>
    {report === "created" && <p className="notice" role="status">Breakdown recorded. You can review it in the active incidents list.</p>}
    <div className="dashboard-grid"><MachineTable machines={machines} /><BreakdownList breakdowns={breakdowns} /></div>
    <div className="dashboard-grid lower-grid"><TechnicianList technicians={technicians} />
      <section className="panel" id="report">
        <div className="panel-heading"><span className="section-icon urgent"><CircleAlert size={19} /></span><div><h2>Report a breakdown</h2><p>Log a synthetic incident in the demo queue.</p></div></div>
        {report === "invalid" || report === "missing" || report === "duplicate" ? <p className="form-error" role="alert">{errors[report]}</p> : null}
        {reportable.length ? <form className="report-form" action={reportBreakdown}>
          <label>Machine<select name="machine" defaultValue="" required><option value="" disabled>Select a machine</option>{reportable.map(machine => <option key={machine.id} value={machine.id}>{machine.id} · {machine.name}</option>)}</select></label>
          <label>Priority<select name="priority" defaultValue="High"><option>Critical</option><option>High</option><option>Normal</option></select></label>
          <label>What happened?<textarea name="summary" placeholder="Describe the symptom or observed fault" minLength={5} maxLength={280} rows={3} required /></label>
          <button className="button primary" type="submit">Submit breakdown <ArrowRight size={17} /></button>
        </form> : <p className="empty">Every machine already has an open incident.</p>}
      </section>
    </div>
  </Shell>;
}
