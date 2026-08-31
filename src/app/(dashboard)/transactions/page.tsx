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

export default async function TransactionsPage({
  searchParams,
}: {
  searchParams: { query?: string; status?: string };
}) {
  const query = searchParams?.query || "";
  const filterStatus = searchParams?.status || "";

  // Fetch from tblgautdixRbRaSsC (Transactions)
  const transactionsData = await fetchAirtable("tblgautdixRbRaSsC", {
    sort: [{ field: "Transaction Date", direction: "desc" }]
  });

  // Fetch from tblidyn4Q9l4P8mmY (Reconciliation Results) to get status
  const reconData = await fetchAirtable("tblidyn4Q9l4P8mmY");
  
  // Create a lookup map for reconciliation status by Transaction ID
  const reconMap = new Map();
  reconData.records?.forEach((rec: any) => {
    const fields = rec.fields;
    reconMap.set(fields["Transaction ID"], fields["Match Status"] || "Pending");
  });

  let transactions = transactionsData.records?.map((rec: any) => {
    const f = rec.fields;
    const txnId = f["Transaction ID"] || f["id"] || rec.id;
    return {
      id: rec.id,
      transaction_id: txnId,
      merchant: f["Merchant"] || "Unknown",
      amount: f["Amount"] || 0,
      currency: f["Currency"] || "USD",
      transaction_date: f["Transaction Date"] || f["createdTime"] || new Date().toISOString(),
      status: "Processed",
      reconciliation_status: reconMap.get(txnId) || "Unmatched",
    };
  }) || [];

  if (query) {
    const lowerQuery = query.toLowerCase();
    transactions = transactions.filter(
      (txn: any) =>
        txn.transaction_id.toLowerCase().includes(lowerQuery) ||
        txn.merchant.toLowerCase().includes(lowerQuery)
    );
  }

  if (filterStatus) {
    transactions = transactions.filter(
      (txn: any) => txn.reconciliation_status.toLowerCase() === filterStatus.toLowerCase()
    );
  }

  return (
    <PageContainer title="Transactions" description="View all processed transactions and their reconciliation status.">
      <div className="flex items-center justify-between mb-4">
        <SearchInput placeholder="Search by transaction ID or merchant..." />
        <FilterDropdown 
          paramName="status" 
          options={[
            { label: "Matched", value: "Matched" },
            { label: "Exception", value: "Exception" },
            { label: "Unmatched", value: "Unmatched" }
          ]} 
        />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Transaction ID</TableHead>
            <TableHead>Merchant</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Reconciliation</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((txn: any) => (
            <TableRow key={txn.id}>
              <TableCell className="font-medium">{txn.transaction_id}</TableCell>
              <TableCell>{txn.merchant}</TableCell>
              <TableCell>
                {new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: txn.currency,
                }).format(txn.amount)}
              </TableCell>
              <TableCell>
                {format(new Date(txn.transaction_date), "MMM d, yyyy HH:mm")}
              </TableCell>
              <TableCell>
                <Badge variant="outline">{txn.status}</Badge>
              </TableCell>
              <TableCell>
                <Badge
                  variant={
                    txn.reconciliation_status === "Matched"
                      ? "success"
                      : txn.reconciliation_status === "Unmatched"
                      ? "secondary"
                      : "destructive"
                  }
                >
                  {txn.reconciliation_status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
          {transactions.length === 0 && (
            <TableRow>
              <TableCell colSpan={6} className="text-center text-slate-500 py-8">
                No transactions found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </PageContainer>
  );
}
