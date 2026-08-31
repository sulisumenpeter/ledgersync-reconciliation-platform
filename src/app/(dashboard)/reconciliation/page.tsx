import { PageContainer } from "@/components/layout/PageContainer";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { Search, Filter } from "lucide-react";
import { format } from "date-fns";
import { fetchAirtable } from "@/lib/airtable";
import { SearchInput } from "@/components/SearchInput";
import { FilterDropdown } from "@/components/FilterDropdown";

export default async function ReconciliationPage({
  searchParams,
}: {
  searchParams: { query?: string; status?: string };
}) {
  const query = searchParams?.query || "";
  const filterStatus = searchParams?.status || "";

  const reconData = await fetchAirtable("tblidyn4Q9l4P8mmY", {
    sort: [{ field: "Timestamp", direction: "desc" }]
  });

  let reconciliationResults = reconData.records?.map((rec: any) => {
    const f = rec.fields;
    return {
      id: rec.id,
      reconciliation_id: f["Reconciliation ID"] || rec.id,
      transaction_id: f["Transaction ID"] || "",
      match_status: f["Match Status"],
      match_type: f["Match Type"],
      expected_amount: f["Expected Amount"] || 0,
      actual_amount: f["Actual Amount"] || 0,
      currency: f["Currency"] || "USD",
      difference: f["Difference"] || 0,
      confidence_score: f["Confidence Score"] || 0,
      timestamp: f["Timestamp"] || rec.createdTime,
    };
  }) || [];

  if (query) {
    const lowerQuery = query.toLowerCase();
    reconciliationResults = reconciliationResults.filter(
      (res: any) =>
        res.transaction_id.toLowerCase().includes(lowerQuery) ||
        res.reconciliation_id.toLowerCase().includes(lowerQuery) ||
        (res.match_status && res.match_status.toLowerCase().includes(lowerQuery))
    );
  }

  if (filterStatus) {
    reconciliationResults = reconciliationResults.filter(
      (res: any) => res.match_status?.toLowerCase() === filterStatus.toLowerCase()
    );
  }

  return (
    <PageContainer
      title="Reconciliation Results"
      description="Output from the deterministic reconciliation engine."
    >
      <div className="flex items-center justify-between mb-4">
        <SearchInput placeholder="Search by reconciliation ID or transaction ID..." />
        <FilterDropdown 
          paramName="status" 
          options={[
            { label: "Matched", value: "Matched" },
            { label: "Exception", value: "Exception" },
            { label: "Partial Match", value: "Partial Match" }
          ]} 
        />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Reconciliation ID</TableHead>
            <TableHead>Transaction ID</TableHead>
            <TableHead>Expected / Actual</TableHead>
            <TableHead>Difference</TableHead>
            <TableHead>Match Type</TableHead>
            <TableHead>Confidence</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Time</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reconciliationResults.map((result: any) => (
            <TableRow key={result.id}>
              <TableCell className="font-mono text-xs text-slate-500">
                {result.reconciliation_id}
              </TableCell>
              <TableCell className="font-medium">
                {result.transaction_id}
              </TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="text-sm">
                    Exp: {result.expected_amount} {result.currency}
                  </span>
                  <span className="text-sm text-slate-500">
                    Act: {result.actual_amount} {result.currency}
                  </span>
                </div>
              </TableCell>
              <TableCell>
                <span
                  className={
                    result.difference !== 0 ? "text-red-500 font-medium" : ""
                  }
                >
                  {result.difference} {result.currency}
                </span>
              </TableCell>
              <TableCell>{result.match_type}</TableCell>
              <TableCell>
                <div className="flex items-center space-x-2">
                  <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        result.confidence_score >= 98
                          ? "bg-emerald-500"
                          : "bg-amber-500"
                      }`}
                      style={{ width: `${result.confidence_score}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-500">
                    {result.confidence_score}%
                  </span>
                </div>
              </TableCell>
              <TableCell>
                <Badge
                  variant={
                    result.match_status === "Matched"
                      ? "success"
                      : result.match_status === "Partial Match"
                      ? "warning"
                      : "destructive"
                  }
                >
                  {result.match_status}
                </Badge>
              </TableCell>
              <TableCell className="text-xs text-slate-500">
                {format(new Date(result.timestamp), "MMM d HH:mm")}
              </TableCell>
            </TableRow>
          ))}
          {reconciliationResults.length === 0 && (
            <TableRow>
              <TableCell colSpan={8} className="text-center text-slate-500 py-8">
                No reconciliation results found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </PageContainer>
  );
}
