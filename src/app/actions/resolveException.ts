"use server";

import { revalidatePath } from "next/cache";

const AIRTABLE_API_URL = "https://api.airtable.com/v0";

export async function resolveExceptionAction(
  recordId: string, 
  transactionId: string, 
  reason: string,
  resolution: string = "Human Review"
) {
  const baseId = process.env.AIRTABLE_BASE_ID;
  const token = process.env.AIRTABLE_ACCESS_TOKEN;

  if (!baseId || !token) throw new Error("Missing Airtable credentials");

  // 1. Update the Reconciliation Result record
  const updateRes = await fetch(`${AIRTABLE_API_URL}/${baseId}/tblidyn4Q9l4P8mmY/${recordId}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      fields: {
        "Match Status": "Matched",
        "Resolution": resolution,
      }
    }),
  });

  if (!updateRes.ok) {
    const err = await updateRes.text();
    console.error("Failed to update reconciliation record:", err);
    throw new Error("Failed to resolve exception");
  }

  // 2. Create an Audit Log entry
  const auditRes = await fetch(`${AIRTABLE_API_URL}/${baseId}/tblnyE8WVLGY3WRhN`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      records: [
        {
          fields: {
            "Log ID": `LOG-${Date.now()}`,
            "Transaction ID": transactionId,
            "Action": "Human Reviewed",
            "Actor": "Jane Doe (Finance Ops)", // Mocked authenticated user
            "Previous Status": "Exception",
            "New Status": "Matched",
            "Timestamp": new Date().toISOString(),
            "Reason": reason || "Manually resolved via dashboard.",
          }
        }
      ]
    }),
  });

  if (!auditRes.ok) {
    console.error("Failed to create audit log", await auditRes.text());
  }

  // 3. Revalidate paths to refresh data in the UI
  revalidatePath("/exceptions");
  revalidatePath("/transactions");
  revalidatePath("/reconciliation");
  revalidatePath("/audit");
  revalidatePath("/");
  
  return { success: true };
}
