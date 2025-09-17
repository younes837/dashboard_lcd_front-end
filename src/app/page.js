import CaChart from "@/components/CaChart";
import { SectionCards } from "@/components/section-cards";
import TopMarqueChart from "@/components/TopMarqueChart";
import Image from "next/image";

export default function Home() {
  return (
    <div className="  ">
      <SectionCards />
      <CaChart />
      <TopMarqueChart />
    </div>
  );
}
