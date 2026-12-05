"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createBreakdown } from "@/lib/db";

export async function reportBreakdown(form: FormData) {
  const machine = form.get("machine");
  const summary = form.get("summary");
  const priority = form.get("priority");
  if (typeof machine !== "string" || machine.length > 24 ||
      typeof summary !== "string" || summary.trim().length < 5 || summary.trim().length > 280 ||
      typeof priority !== "string" || !["Critical", "High", "Normal"].includes(priority)) {
    redirect("/company?report=invalid#report");
  }

  const result = createBreakdown(machine, summary.trim(), priority);
  if (result !== "created") redirect(`/company?report=${result}#report`);
  revalidatePath("/company");
  revalidatePath("/admin");
  redirect("/company?report=created#breakdowns");
}
