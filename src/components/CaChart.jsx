"use client";

import React, { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Rectangle,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "./ui/chart";
import { TrendingUp } from "lucide-react";
const chartConfig = {
  mt_ht: {
    label: "mt_ht",
    color: "#67e8f9",
  },
};

export default function CaChart() {
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/ca_reservation`
        );

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json(); // Added missing 'await'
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
        <CardTitle>Nombre des Réservation par mois (2024 - 2025)</CardTitle>
        <CardDescription>Évolution sur les 2 d'ernières années</CardDescription>
      </CardHeader>
      <CardContent className="pb-4">
        <ChartContainer config={chartConfig} className="h-96 w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="mois"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              padding={{ left: 10, right: 10 }}
            />
            <YAxis />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dashed" />}
            />
            <Bar
              dataKey="nbr_reservation"
              fill="#4ade80"
              radius={4}
              width={50}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
