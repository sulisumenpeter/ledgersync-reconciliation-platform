import { PageContainer } from "@/components/layout/PageContainer";
import { format } from "date-fns";
import { User, Bot, Server, Filter } from "lucide-react";
import { fetchAirtable } from "@/lib/airtable";
import { SearchInput } from "@/components/SearchInput";
import { FilterDropdown } from "@/components/FilterDropdown";

export default async function AuditLogsPage({
  searchParams,
}: {
  searchParams: { query?: string; type?: string };
}) {
  const query = searchParams?.query || "";
  const filterType = searchParams?.type || "";

  const auditData = await fetchAirtable("tblnyE8WVLGY3WRhN", {
    sort: [{ field: "Timestamp", direction: "desc" }]
  });

  let auditLogs = auditData.records?.map((rec: any) => {
    const f = rec.fields;
    
    // Simple heuristic to determine icon type
    let actor_type = "system";
    const actorStr = String(f["Actor"] || "").toLowerCase();
    if (actorStr.includes("ai") || actorStr.includes("bot")) actor_type = "ai";
    else if (actorStr && actorStr !== "system") actor_type = "human";

    return {
      id: rec.id,
      log_id: f["Log ID"] || rec.id,
      transaction_id: f["Transaction ID"] || "",
      action: f["Action"] || "",
      actor: f["Actor"] || "System",
      actor_type,
      previous_status: f["Previous Status"] || "N/A",
      new_status: f["New Status"] || "N/A",
      reason: f["Reason"] || "",
      timestamp: f["Timestamp"] || rec.createdTime,
    };
  }) || [];

  if (query) {
    const lowerQuery = query.toLowerCase();
    auditLogs = auditLogs.filter(
      (log: any) =>
        log.transaction_id.toLowerCase().includes(lowerQuery) ||
        log.actor.toLowerCase().includes(lowerQuery) ||
        log.action.toLowerCase().includes(lowerQuery) ||
        log.reason.toLowerCase().includes(lowerQuery)
    );
  }

  if (filterType) {
    auditLogs = auditLogs.filter(
      (log: any) => log.actor_type === filterType
    );
  }

  return (
    <PageContainer
      title="Audit Logs"
      description="Immutable tracking of all system and human actions."
    >
      <div className="flex items-center justify-between mb-4">
        <SearchInput placeholder="Search logs by transaction ID, actor, or reason..." />
        <FilterDropdown 
          paramName="type" 
          options={[
            { label: "Human", value: "human" },
            { label: "AI", value: "ai" },
            { label: "System", value: "system" }
          ]} 
        />
      </div>

      <div className="bg-white dark:bg-slate-950 rounded-lg border dark:border-slate-800 shadow-sm p-6">
        <div className="flow-root">
          <ul role="list" className="-mb-8">
            {auditLogs.map((log: any, logIdx: number) => (
              <li key={log.id}>
                <div className="relative pb-8">
                  {logIdx !== auditLogs.length - 1 ? (
                    <span
                      className="absolute left-5 top-5 -ml-px h-full w-0.5 bg-slate-200 dark:bg-slate-800"
                      aria-hidden="true"
                    />
                  ) : null}
                  <div className="relative flex items-start space-x-3">
                    <div className="relative">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-full ring-8 ring-white dark:ring-slate-950 ${
                        log.actor_type === 'human' ? 'bg-blue-100 dark:bg-blue-900' : log.actor_type === 'ai' ? 'bg-purple-100 dark:bg-purple-900' : 'bg-slate-100 dark:bg-slate-800'
                      }`}>
                        {log.actor_type === "human" ? (
                          <User className="h-5 w-5 text-blue-500 dark:text-blue-400" />
                        ) : log.actor_type === "ai" ? (
                          <Bot className="h-5 w-5 text-purple-500 dark:text-purple-400" />
                        ) : (
                          <Server className="h-5 w-5 text-slate-500 dark:text-slate-400" />
                        )}
                      </div>
                    </div>
                    <div className="min-w-0 flex-1 py-1.5">
                      <div className="text-sm text-slate-500 dark:text-slate-400">
                        <span className="font-medium text-slate-900 dark:text-slate-50 mr-2">
                          {log.actor}
                        </span>
                        {log.action} for transaction{" "}
                        <a href="#" className="font-medium text-slate-900 dark:text-slate-50 hover:underline">
                          {log.transaction_id}
                        </a>
                      </div>
                      <div className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                        <p>{log.reason}</p>
                      </div>
                      <div className="mt-2 flex items-center space-x-4 text-xs text-slate-500 dark:text-slate-500">
                        <span>
                          Status changed: {log.previous_status} &rarr;{" "}
                          <span className="font-medium text-slate-900 dark:text-slate-50">{log.new_status}</span>
                        </span>
                        <span>&bull;</span>
                        <span>{format(new Date(log.timestamp), "MMM d, yyyy HH:mm:ss")}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
            {auditLogs.length === 0 && (
               <li className="text-slate-500 py-4">No audit logs found.</li>
            )}
          </ul>
        </div>
      </div>
    </PageContainer>
  );
}
