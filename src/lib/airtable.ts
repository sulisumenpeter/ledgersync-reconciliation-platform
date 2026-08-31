const AIRTABLE_API_URL = "https://api.airtable.com/v0";

export async function fetchAirtable(tableIdOrName: string, options: any = {}) {
  const baseId = process.env.AIRTABLE_BASE_ID;
  const token = process.env.AIRTABLE_ACCESS_TOKEN;

  if (!baseId || !token) {
    throw new Error("Airtable environment variables are missing.");
  }

  // Construct URL with query parameters
  const url = new URL(`${AIRTABLE_API_URL}/${baseId}/${tableIdOrName}`);
  if (options.filterByFormula) url.searchParams.append("filterByFormula", options.filterByFormula);
  if (options.sort) {
    options.sort.forEach((s: any, i: number) => {
      url.searchParams.append(`sort[${i}][field]`, s.field);
      url.searchParams.append(`sort[${i}][direction]`, s.direction);
    });
  }

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    // In Next.js App Router, we can choose cache behavior. 
    // We'll opt for fresh data for operational dashboard.
    cache: "no-store", 
  });

  if (!response.ok) {
    console.error(`Airtable fetch failed: ${response.status} ${response.statusText}`);
    return { records: [] };
  }

  return response.json();
}

// Write function for resolving exceptions
export async function updateAirtableRecord(tableIdOrName: string, recordId: string, fields: any) {
  const baseId = process.env.AIRTABLE_BASE_ID;
  const token = process.env.AIRTABLE_ACCESS_TOKEN;

  const url = `${AIRTABLE_API_URL}/${baseId}/${tableIdOrName}/${recordId}`;
  
  const response = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ fields }),
  });

  if (!response.ok) {
    throw new Error(`Airtable update failed: ${response.statusText}`);
  }

  return response.json();
}
