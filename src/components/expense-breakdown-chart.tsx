
"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

import { ChartContainer, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { useCurrency } from "@/context/currency-context";

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

type ExpenseBreakdownChartProps = {
  data: { name: string; value: number }[];
};

export function ExpenseBreakdownChart({ data }: ExpenseBreakdownChartProps) {
  const { formatCurrency } = useCurrency();

  return (
    <div className="h-[350px] w-full">
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                data={data}
                margin={{
                    top: 5,
                    right: 30,
                    left: 20,
                    bottom: 5,
                }}
                >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis tickFormatter={(value) => formatCurrency(value as number, { notation: 'compact' })} tickLine={false} axisLine={false} />
                <Tooltip
                    cursor={{ fill: 'hsl(var(--muted))' }}
                    content={<ChartTooltipContent
                    formatter={(value) => formatCurrency(value as number)}
                    />}
                />
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
      </ChartContainer>
    </div>
  )
}
