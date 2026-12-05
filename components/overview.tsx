import { ArrowUpRight, CircleAlert, Clock3, Cog, MapPin, Users } from "lucide-react";
import type { Breakdown, Machine, Technician } from "@/lib/db";

const tones: Record<string, string> = {
  Operational: "green", Available: "green", Breakdown: "red", Critical: "red", High: "orange",
  Maintenance: "orange", "Awaiting dispatch": "orange", "On assignment": "blue", "Technician en route": "blue",
};

export function Badge({ value }: { value: string }) {
  return <span className={`badge ${tones[value] ?? "neutral"}`}><span className="status-dot" />{value}</span>;
}

export function MachineTable({ machines }: { machines: Machine[] }) {
  return <section className="panel" id="machines">
    <div className="panel-heading"><span className="section-icon"><Cog size={19} /></span><div><h2>Machine status</h2><p>Equipment across your production floor</p></div><span className="panel-count">{machines.length} machines</span></div>
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Machine status table"><table>
      <thead><tr><th scope="col">Machine</th><th scope="col">Location</th><th scope="col">Status</th></tr></thead>
      <tbody>{machines.map(machine => <tr key={machine.id}><td><strong>{machine.name}</strong><small>{machine.id} · {machine.model}</small></td><td><span className="table-location"><MapPin size={14} />{machine.location}</span></td><td><Badge value={machine.status} /></td></tr>)}</tbody>
    </table></div>
  </section>;
}

export function BreakdownList({ breakdowns }: { breakdowns: Breakdown[] }) {
  return <section className="panel" id="breakdowns">
    <div className="panel-heading"><span className="section-icon urgent"><CircleAlert size={19} /></span><div><h2>Active breakdowns</h2><p>Incidents awaiting production recovery</p></div><span className="panel-count alert-count">{breakdowns.length} open</span></div>
    {breakdowns.length === 0 && <p className="empty">There are no active breakdowns.</p>}
    {breakdowns.map(item => <article className="incident" key={item.id}>
      <div className="incident-top"><span className="incident-id">BD-{String(item.id).padStart(3, "0")} · {item.machine_id}</span><Badge value={item.priority} /></div>
      <h3>{item.summary}</h3><p>{item.machine}</p>
      <div className="incident-bottom"><Badge value={item.status} /><span className="timestamp"><Clock3 size={14} /><time dateTime={item.reported_at}>{new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", timeZoneName: "short" }).format(new Date(item.reported_at))}</time></span></div>
    </article>)}
  </section>;
}

export function TechnicianList({ technicians }: { technicians: Technician[] }) {
  return <section className="panel" id="roster">
    <div className="panel-heading"><span className="section-icon"><Users size={19} /></span><div><h2>Technician availability</h2><p>Private service roster</p></div><ArrowUpRight className="heading-decoration" size={17} aria-hidden /></div>
    <ul className="technicians">{technicians.map(tech => <li key={tech.id}><span className={`avatar tech-avatar tone-${tech.id % 4}`}>{tech.name.split(" ").map(word => word[0]).join("")}</span><div><strong>{tech.name}</strong><small>{tech.specialty}</small></div><Badge value={tech.availability} /></li>)}</ul>
  </section>;
}
