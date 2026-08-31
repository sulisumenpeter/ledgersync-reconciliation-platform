import { ReactNode } from "react";

interface PageContainerProps {
  title: string;
  description?: string;
  children: ReactNode;
  action?: ReactNode;
}

export function PageContainer({ title, description, children, action }: PageContainerProps) {
  return (
    <div className="flex-1 py-8 px-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">{title}</h1>
          {description && (
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{description}</p>
          )}
        </div>
        {action && <div>{action}</div>}
      </div>
      <div className="h-full">{children}</div>
    </div>
  );
}
