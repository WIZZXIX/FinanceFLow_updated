"use client"

import * as React from "react"
import { Pie, PieChart, Legend, Tooltip, Cell } from "recharts"

import {
  ChartConfig,
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartConfig = {
  income: {
    label: "Income",
  },
  expenses: {
    label: "Expenses",
  },
} satisfies ChartConfig

type FinancialOverviewChartProps = {
  data: { type: string; value: number; fill: string }[];
};

export function FinancialOverviewChart({ data }: FinancialOverviewChartProps) {
  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square h-full w-full"
    >
      <PieChart>
        <Tooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
        <Pie
            data={data}
            dataKey="value"
            nameKey="type"
            innerRadius={40}
            strokeWidth={5}
        >
             {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
        </Pie>
        <Legend
            content={({ payload }) => {
              return (
                <ul className="flex justify-center gap-4 mt-4 text-sm">
                  {payload?.map((entry, index) => (
                    <li key={`item-${index}`} className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
                      {entry.value}
                    </li>
                  ))}
                </ul>
              )
            }}
          />
      </PieChart>
    </ChartContainer>
  )
}
