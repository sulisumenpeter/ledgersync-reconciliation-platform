"use client";

import { PageContainer } from "@/components/layout/PageContainer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const exceptionData = [
  { name: "Duplicate Settlement", value: 45 },
  { name: "FX Variance", value: 30 },
  { name: "Missing Settlement", value: 15 },
  { name: "Amount Mismatch", value: 10 },
];
const COLORS = ["#f59e0b", "#3b82f6", "#ef4444", "#8b5cf6"];

const currencyData = [
  { currency: "USD", matched: 12000, exceptions: 300 },
  { currency: "EUR", matched: 4500, exceptions: 400 },
  { currency: "GBP", matched: 1200, exceptions: 50 },
  { currency: "NGN", matched: 800, exceptions: 140 },
];

export default function AnalyticsPage() {
  return (
    <PageContainer
      title="Analytics"
      description="Visual insights into your reconciliation data."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Exception Distribution</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center">
            <div className="w-full h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={exceptionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {exceptionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Volume by Currency</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="w-full h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={currencyData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="currency" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip cursor={{ fill: "transparent" }} />
                  <Bar dataKey="matched" name="Matched" stackId="a" fill="#10b981" />
                  <Bar dataKey="exceptions" name="Exceptions" stackId="a" fill="#ef4444" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
