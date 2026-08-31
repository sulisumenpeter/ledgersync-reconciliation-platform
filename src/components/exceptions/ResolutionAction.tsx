"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { resolveExceptionAction } from "@/app/actions/resolveException";

export function ResolutionAction({ 
  recordId, 
  transactionId, 
  status 
}: { 
  recordId: string; 
  transactionId: string;
  status: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const disabled = status === "Human Review" || status === "Auto Resolved";

  const handleResolve = async () => {
    if (!reason.trim()) return alert("Please provide a reason for the audit log.");
    setIsLoading(true);
    try {
      await resolveExceptionAction(recordId, transactionId, reason);
      setIsOpen(false);
      setReason("");
    } catch (e) {
      alert("Failed to resolve exception.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Button 
        size="sm" 
        disabled={disabled}
        onClick={() => setIsOpen(true)}
      >
        Resolve
      </Button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white dark:bg-slate-950 p-6 rounded-lg shadow-lg border dark:border-slate-800 w-96">
            <h3 className="text-lg font-bold mb-2 text-slate-900 dark:text-slate-50">Resolve Exception</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
              Resolving transaction <span className="font-mono">{transactionId}</span>. 
              Please provide a reason for the audit log.
            </p>
            <textarea
              className="w-full border dark:border-slate-800 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-500 mb-4 bg-transparent text-slate-900 dark:text-slate-50"
              rows={3}
              placeholder="e.g. Verified missing settlement via merchant portal..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsOpen(false)} disabled={isLoading}>
                Cancel
              </Button>
              <Button onClick={handleResolve} disabled={isLoading || !reason.trim()}>
                {isLoading ? "Saving..." : "Confirm Resolution"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
