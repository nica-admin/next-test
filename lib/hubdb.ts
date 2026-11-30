// lib/hubdb.ts
const HUBDB_BASE = "https://api.hubapi.com/cms/v3/hubdb";

export type HubDbRow = {
  id: string;
  name: string;
  path: string | null;
  values: Record<string, any>;
};

export async function getHubDbRows(tableId: string): Promise<HubDbRow[]> {
  const token = process.env.HUBSPOT_SERVICE_TOKEN;
  if (!token) {
    throw new Error("HUBSPOT_SERVICE_TOKEN is not set");
  }

  const res = await fetch(`${HUBDB_BASE}/tables/${tableId}/rows`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`HubDB fetch failed: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  return data.results || [];
}

// For now: use the first row (later you’ll parameterize by row ID / instance)
export async function getLeagueRow(): Promise<HubDbRow | null> {
  const tableId = process.env.HUBDB_TABLE_ID;
  if (!tableId) throw new Error("HUBDB_TABLE_ID is not set");

  const rows = await getHubDbRows(tableId);
  return rows[0] ?? null;
}