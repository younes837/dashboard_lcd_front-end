"use client";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useEffect, useState } from "react";

export function SectionCards() {
  const [parcActif, setParcActif] = useState([]);
  const [loading, setloading] = useState(true);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/parc_statistics`
        );
        const data = await res.json();
        console.log(data);

        setParcActif(data);
      } catch (error) {
        console.error("error fetching data: ", error);
      } finally {
        setloading(false);
      }
    };
    fetchData();
  }, []);
  if (loading) {
    <>loading...</>;
  }
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      <Card className="@container/card">
        <CardHeader>
          <CardDescription className={"text-md"}>Parc actif</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {parcActif.total}
          </CardTitle>
          {/* <CardAction>
            <Badge variant="outline">+12.5%</Badge>
          </CardAction> */}
        </CardHeader>
        {/* <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Trending up this month
          </div>
          <div className="text-muted-foreground">
            Visitors for the last 6 months
          </div>
        </CardFooter> */}
      </Card>

      {parcActif.result &&
        parcActif.result.map((item) => (
          <Card className="@container/card">
            <CardHeader>
              <CardDescription className={"text-md"}>{item.Status}</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {item.count}
              </CardTitle>
              <CardAction>
                <Badge variant="outline">{(item.count * 100 / parcActif.total).toFixed(2)}%</Badge>
              </CardAction>
            </CardHeader>
            {/* <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                Trending up this month
              </div>
              <div className="text-muted-foreground">
                Visitors for the last 6 months
              </div>
            </CardFooter> */}
          </Card>
        ))}
    </div>
  );
}
