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
import { Button } from "@/components/ui/Button";
import { Bot, Filter } from "lucide-react";
import { fetchAirtable } from "@/lib/airtable";
import { ResolutionAction } from "@/components/exceptions/ResolutionAction";
import { SearchInput } from "@/components/SearchInput";
import { FilterDropdown } from "@/components/FilterDropdown";

export default async function ExceptionsPage({
  searchParams,
}: {
  searchParams: { query?: string; priority?: string };
}) {
  const query = searchParams?.query || "";
  const filterPriority = searchParams?.priority || "";

  // Fetch Reconciliation Results where Match Status != 'Matched'
  const reconData = await fetchAirtable("tblidyn4Q9l4P8mmY", {
    filterByFormula: "AND({Match Status} != 'Matched')",
    sort: [{ field: "Timestamp", direction: "desc" }]
  });

  let exceptions = reconData.records?.map((rec: any) => {
    const f = rec.fields;
    
    // Determine priority based on Confidence Score or Difference
    let priority = "Medium";
    if (f["Difference"] > 1000) priority = "High";
    if (f["Match Status"] === "Exception" && f["Match Type"] === "Duplicate") priority = "Critical";

    return {
      id: rec.id,
      exception_id: f["Reconciliation ID"] || rec.id,
      transaction_id: f["Transaction ID"] || "",
      exception_type: f["Match Type"] || "",
      priority,
      amount: `${f["Difference"]} ${f["Currency"]}`,
      ai_classification: f["Match Type"],
      confidence: f["Confidence Score"],
      status: f["Resolution"] || "Pending",
    };
  }) || [];

  if (query) {
    const lowerQuery = query.toLowerCase();
    exceptions = exceptions.filter(
      (exc: any) =>
        exc.transaction_id.toLowerCase().includes(lowerQuery) ||
        exc.exception_type.toLowerCase().includes(lowerQuery) ||
        exc.exception_id.toLowerCase().includes(lowerQuery)
    );
  }

  if (filterPriority) {
    exceptions = exceptions.filter(
      (exc: any) => exc.priority.toLowerCase() === filterPriority.toLowerCase()
    );
  }

  return (
    <PageContainer
      title="Exception Management"
      description="Review and resolve reconciliation discrepancies."
    >
      <div className="flex items-center justify-between mb-4">
        <SearchInput placeholder="Search exceptions by ID or type..." />
        <FilterDropdown 
          paramName="priority" 
          options={[
            { label: "Critical", value: "Critical" },
            { label: "High", value: "High" },
            { label: "Medium", value: "Medium" }
          ]} 
        />
      </div>

      <div className="bg-white dark:bg-slate-950 rounded-lg border dark:border-slate-800 shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Exception ID</TableHead>
              <TableHead>Transaction</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Amount Impact</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>AI Analysis</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {exceptions.map((exc: any) => (
              <TableRow key={exc.id}>
                <TableCell className="font-mono text-xs font-medium">
                  {exc.exception_id}
                </TableCell>
                <TableCell className="text-blue-600 cursor-pointer hover:underline">
                  {exc.transaction_id}
                </TableCell>
                <TableCell>{exc.exception_type}</TableCell>
                <TableCell className="font-medium text-red-600">{exc.amount}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      exc.priority === "Critical"
                        ? "destructive"
                        : exc.priority === "High"
                        ? "warning"
                        : "secondary"
                    }
                  >
                    {exc.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2 text-sm text-slate-600">
                    <Bot className="h-4 w-4 text-blue-500" />
                    <span>{exc.ai_classification} ({exc.confidence}%)</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={exc.status === "Pending" ? "warning" : "outline"}>{exc.status}</Badge>
                </TableCell>
                <TableCell className="text-right space-x-2">
                  <Button variant="outline" size="sm">
                    View
                  </Button>
                  <ResolutionAction 
                    recordId={exc.id} 
                    transactionId={exc.transaction_id} 
                    status={exc.status} 
                  />
                </TableCell>
              </TableRow>
            ))}
            {exceptions.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} className="text-center text-slate-500 py-8">
                  No exceptions requiring review!
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </PageContainer>
  );
}
