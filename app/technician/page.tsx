import { Wrench } from "lucide-react";
import { Shell } from "@/components/shell";
import { TechnicianList } from "@/components/overview";
import { getOverview } from "@/lib/db";

export const metadata = { title: "Technician demo" };
export const dynamic = "force-dynamic";

export default function Technician() {
  const { technicians } = getOverview();
  return <Shell role="Technician">
    <div className="page-intro"><div><p className="eyebrow"><Wrench size={15} /> SERVICE NETWORK</p><h1>Technician workspace</h1><p>View the fictional roster and its current availability.</p></div></div>
    <TechnicianList technicians={technicians} />
  </Shell>;
}
