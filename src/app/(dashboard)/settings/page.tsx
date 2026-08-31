import { PageContainer } from "@/components/layout/PageContainer";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";

export default function SettingsPage() {
  return (
    <PageContainer title="Settings" description="Manage your account settings and preferences.">
      <div className="max-w-3xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>
              Customize the look and feel of the platform.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col space-y-4">
              <div className="flex items-center justify-between rounded-lg border dark:border-slate-800 p-4">
                <div className="space-y-0.5">
                  <h4 className="text-sm font-medium">Dark Mode</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Switch between light and dark themes.
                  </p>
                </div>
                <ThemeToggle />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
            <CardDescription>
              Your personal information and email preferences.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col space-y-4">
              <div className="grid gap-2">
                <label className="text-sm font-medium">Email Address</label>
                <input 
                  type="email" 
                  defaultValue="admin@fintech.local" 
                  disabled
                  className="w-full max-w-sm rounded-md border dark:border-slate-800 bg-slate-100 dark:bg-slate-900 px-3 py-2 text-sm text-slate-500"
                />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Role</label>
                <input 
                  type="text" 
                  defaultValue="Finance Operations Officer" 
                  disabled
                  className="w-full max-w-sm rounded-md border dark:border-slate-800 bg-slate-100 dark:bg-slate-900 px-3 py-2 text-sm text-slate-500"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
