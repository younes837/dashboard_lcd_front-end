"use client";

import * as React from "react";

import { NavDocuments } from "@/components/nav-documents";
import { NavMain } from "@/components/nav-main";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  Camera,
  Car,
  ChartBar,
  Database,
  File,
  Folder,
  LayoutDashboard,
  LayoutDashboardIcon,
  ListRestartIcon,
  Repeat,
  Users,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import Image from "next/image";

const data = {
  navMain: [
    {
      title: "Contrat",
      label: "Contrat",
      url: "/",
      icon: Car,

      items: [
        {
          title: "Contrat actuel",
          url: "/contrat-actuel",
        },
        {
          title: "LLD VR",
          url: "/lld-vr",
        },
        {
          title: "CA Prevu LLD",
          url: "/ca-prevu-lld",
        },
        {
          title: "CA LCD Actif",
          url: "/ca-lcd-actif",
        },
        {
          title: "CA LCD Cédés",
          url: "/ca-lcd",
        },
        {
          title: "Parc par client",
          url: "/parcs-par-client",
        },
        {
          title: "Les véhicules vendus",
          url: "/vehicules-vendus",
        },
        {
          title: "La VR des véhicules",
          url: "/vr-vehicules",
        },
        {
          title: "Les véhicules achetés",
          url: "/vehicules-achetes",
        },
        {
          title: "Suivi des marchés",
          url: "/suivi-marches",
        },
        {
          title: "Restitutions des Contrats",
          url: "/restitutions-contrats",
        },
        {
          title: "Analyse Parc Client",
          url: "/etats",
        },
      ],
    },
    {
      title: "Reservation",
      label: "Reservation",
      url: "/",
      icon: Car,

      items: [
        {
          title: "Contrat actuel",
          url: "/contrat-actuel",
        },
        {
          title: "LLD VR",
          url: "/lld-vr",
        },
        {
          title: "CA Prevu LLD",
          url: "/ca-prevu-lld",
        },
        {
          title: "CA LCD Actif",
          url: "/ca-lcd-actif",
        },
        {
          title: "CA LCD Cédés",
          url: "/ca-lcd",
        },
        {
          title: "Parc par client",
          url: "/parcs-par-client",
        },
        {
          title: "Les véhicules vendus",
          url: "/vehicules-vendus",
        },
        {
          title: "La VR des véhicules",
          url: "/vr-vehicules",
        },
        {
          title: "Les véhicules achetés",
          url: "/vehicules-achetes",
        },
        {
          title: "Suivi des marchés",
          url: "/suivi-marches",
        },
        {
          title: "Restitutions des Contrats",
          url: "/restitutions-contrats",
        },
        {
          title: "Analyse Parc Client",
          url: "/etats",
        },
      ],
    },
  ],

  documents: [
    {
      name: "Data Library",
      url: "#",
      icon: Database,
    },
    {
      name: "Reports",
      url: "#",
      icon: Repeat,
    },
    {
      name: "Word Assistant",
      url: "#",
      icon: File,
    },
  ],
};

export function AppSidebar({ ...props }) {
  const pathname = usePathname();
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <div className="flex items-center gap-2 mb-5 mx-auto">
            <Image
              src="/adv_europcar_big.png"
              alt="logo"
              width={160}
              height={70}
            />
          </div>
          <SidebarMenuItem>
            <Link href="/">
              <SidebarMenuButton
                className={cn(
                  "relative ",
                  pathname === "/" && "bg-accent text-accent-foreground "
                )}
              >
                <LayoutDashboard className="!size-5" />
                <span className="text-base font-semibold">Tableau de Bord</span>
                {pathname === "/" && (
                  <span className="absolute left-0 h-full w-1 bg-gray-500 rounded-r-lg" />
                )}
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        {/* <NavDocuments items={data.documents} />
        <NavSecondary items={data.navSecondary} className="mt-auto" /> */}
      </SidebarContent>
    </Sidebar>
  );
}
