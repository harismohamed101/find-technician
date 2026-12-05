import { Radio } from "lucide-react";
import { Shell } from "@/components/shell";
import { BreakdownList, TechnicianList } from "@/components/overview";
import { getOverview } from "@/lib/db";

export const metadata = { title: "Admin demo" };
export const dynamic = "force-dynamic";

export default function Admin() {
  const { breakdowns, technicians } = getOverview();
  return <Shell role="Admin">
    <div className="page-intro"><div><p className="eyebrow"><Radio size={15} /> DISPATCH DESK</p><h1>Admin workspace</h1><p>Review the demo incident queue and technician availability.</p></div></div>
    <div className="dashboard-grid admin-grid"><BreakdownList breakdowns={breakdowns} /><TechnicianList technicians={technicians} /></div>
  </Shell>;
}
