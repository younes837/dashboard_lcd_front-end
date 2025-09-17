"use client";

import React, { useEffect, useState } from "react";
import {
  Line,
  LineChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "./ui/chart";

export default function TopMarqueChart() {
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  const color = "#4ade80";

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/top_marques`
        );

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();
        console.log(data);
        setChartData(data);
      } catch (error) {
        console.log("cannot fetch data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <Card className="mx-8 h-[350px] my-6">
      <CardHeader className="pb-4">
        <CardTitle>Top Marques Louées</CardTitle>
        <CardDescription>Depuis 2020</CardDescription>
      </CardHeader>
      <CardContent className="pb-4">
        <ChartContainer config={{}} className="h-96 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="brandId"
                tickLine={false}
                tickMargin={10}
                axisLine={true}
                interval={0}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis axisLine={true} tickLine={true} />
              <ChartTooltip
                cursor={false}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="rounded-lg border bg-white p-3 shadow-lg">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-sm font-semibold">
                            {payload[0].payload.brandId}
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="text-sm text-gray-600">Nb Location : </span>
                            <span className="font-bold text-gray-900">{payload[0].value}</span>
                          </span>
                        </div>
                      </div>
                    )
                  }
                  return null
                }}
              />
              <Line type="monotone" dataKey="Number" stroke={color} />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
