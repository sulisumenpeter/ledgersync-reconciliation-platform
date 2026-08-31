import { PageContainer } from "@/components/layout/PageContainer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { ReconciliationTrendChart } from "@/components/dashboard/ReconciliationTrendChart";
import { CheckCircle, AlertTriangle, ArrowRightLeft, Percent } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { fetchAirtable } from "@/lib/airtable";

export default async function Dashboard() {
  const reconData = await fetchAirtable("tblidyn4Q9l4P8mmY", {
    sort: [{ field: "Timestamp", direction: "desc" }]
  });

  const records = reconData.records || [];
  
  const totalTransactions = records.length;
  const matched = records.filter((r: any) => r.fields["Match Status"] === "Matched").length;
  const exceptions = records.filter((r: any) => r.fields["Match Status"] !== "Matched").length;
  const reconRate = totalTransactions > 0 ? ((matched / totalTransactions) * 100).toFixed(1) : "0.0";

  const recentExceptions = records
    .filter((r: any) => r.fields["Match Status"] !== "Matched")
    .slice(0, 4)
    .map((r: any) => ({
      id: r.fields["Transaction ID"],
      type: r.fields["Match Type"],
      amount: `${r.fields["Difference"]} ${r.fields["Currency"]}`,
      status: r.fields["Resolution"] || "Pending",
    }));

  return (
    <PageContainer
      title="Dashboard"
      description="Overview of your reconciliation operations and exceptions."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Transactions
            </CardTitle>
            <ArrowRightLeft className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTransactions.toLocaleString()}</div>
            <p className="text-xs text-slate-500 mt-1">Processed</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Matched</CardTitle>
            <CheckCircle className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{matched.toLocaleString()}</div>
            <p className="text-xs text-slate-500 mt-1">
              Auto-reconciled
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Exceptions</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{exceptions.toLocaleString()}</div>
            <p className="text-xs text-slate-500 mt-1">Requires human review</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reconciliation Rate</CardTitle>
            <Percent className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reconRate}%</div>
            <p className="text-xs text-emerald-500 mt-1 flex items-center">
              Reconciliation success
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Reconciliation Volume (Mock)</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ReconciliationTrendChart />
          </CardContent>
        </Card>
        
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Recent Exceptions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {recentExceptions.map((exception: any, i: number) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {exception.id}
                    </p>
                    <p className="text-sm text-slate-500">
                      {exception.type}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-sm font-medium">{exception.amount}</div>
                    <Badge variant={exception.status === "Pending" ? "warning" : "outline"}>
                      {exception.status}
                    </Badge>
                  </div>
                </div>
              ))}
              {recentExceptions.length === 0 && (
                <p className="text-sm text-slate-500">No recent exceptions.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
