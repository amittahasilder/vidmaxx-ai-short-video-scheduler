"use client"

import * as React from "react"
import {
  BookOpen,
  CreditCard,
  Layers,
  Settings,
  Sparkles,
  UserCog,
  Video,
  Plus,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

const mainNav = [
  {
    title: "Series",
    url: "/dashboard/series",
    icon: Layers,
  },
  {
    title: "Videos",
    url: "/dashboard/videos",
    icon: Video,
  },
  {
    title: "Guides",
    url: "/dashboard/guides",
    icon: BookOpen,
  },
  {
    title: "Billing",
    url: "/dashboard/billing",
    icon: CreditCard,
  },
  {
    title: "Settings",
    url: "/dashboard/settings",
    icon: Settings,
  },
]

const footerNav = [
  {
    title: "Upgrade",
    url: "/dashboard/upgrade",
    icon: Sparkles,
  },
  {
    title: "Profile Settings",
    url: "/dashboard/profile",
    icon: UserCog,
  },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props} collapsible="icon" className="border-r border-sidebar-border/50">
      <SidebarHeader className="h-fit gap-6 p-6">
        <div className="flex items-center gap-3 px-1">
          <div className="flex aspect-square size-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 p-1 shadow-lg shadow-blue-500/20">
             <Image 
              src="/user logo.png" 
              alt="AmitVidMaxx Logo" 
              width={48} 
              height={48} 
              className="size-10 object-contain brightness-0 invert" 
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold leading-none tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
              AmitVidMaxx
            </span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground mt-1">
              Video Automation
            </span>
          </div>
        </div>
        <div className="px-1">
          <Button className="w-full justify-start gap-3 h-12 text-base font-semibold shadow-md active:scale-[0.98] transition-all bg-primary hover:bg-primary/90" size="lg">
            <Plus className="size-5 stroke-[2.5]" />
            Create new series
          </Button>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="px-3">
        <div className="flex flex-col gap-4">
          <SidebarMenu className="gap-2">
            {mainNav.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton 
                  asChild 
                  tooltip={item.title} 
                  size="lg" 
                  className="text-lg py-8 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground rounded-xl transition-all group"
                >
                  <Link href={item.url} className="flex items-center gap-4 px-2">
                    <div className="p-2 rounded-lg bg-sidebar-accent/30 group-hover:bg-primary/10 transition-colors">
                      <item.icon className="size-6 group-hover:text-primary transition-colors" />
                    </div>
                    <span className="font-semibold">{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </div>
      </SidebarContent>

      <SidebarFooter className="p-6 mt-auto">
        <div className="flex flex-col gap-2">
          <SidebarMenu className="gap-2">
            {footerNav.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton 
                  asChild 
                  tooltip={item.title} 
                  size="lg" 
                  className="text-base py-7 hover:bg-sidebar-accent/50 rounded-xl transition-all group"
                >
                  <Link href={item.url} className="flex items-center gap-4 px-2">
                    <item.icon className="size-5 opacity-70 group-hover:opacity-100 group-hover:text-primary transition-all" />
                    <span className="font-medium">{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
