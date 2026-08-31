import Link from "next/link";
import {
  LayoutDashboard,
  ArrowRightLeft,
  CheckCircle,
  AlertTriangle,
  BarChart3,
  History,
  Settings,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Transactions", href: "/transactions", icon: ArrowRightLeft },
  { name: "Reconciliation", href: "/reconciliation", icon: CheckCircle },
  { name: "Exceptions", href: "/exceptions", icon: AlertTriangle },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Audit Logs", href: "/audit", icon: History },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  return (
    <div className="flex h-full w-64 flex-col border-r dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
      <div className="flex h-16 shrink-0 items-center border-b dark:border-slate-800 px-6">
        <Link href="/">
          <h1 className="text-lg font-bold text-slate-900 dark:text-slate-50 tracking-tight hover:text-blue-600 dark:hover:text-blue-400 transition-colors">LedgerSync</h1>
        </Link>
      </div>
      <div className="flex flex-1 flex-col overflow-y-auto pt-4">
        <nav className="flex-1 space-y-1 px-3">
          {navigation.map((item) => {
            return (
              <Link
                key={item.name}
                href={item.href}
                className="group flex items-center rounded-md px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-slate-50"
              >
                <item.icon
                  className="mr-3 h-5 w-5 flex-shrink-0 text-slate-400 dark:text-slate-500 group-hover:text-slate-500 dark:group-hover:text-slate-400"
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
