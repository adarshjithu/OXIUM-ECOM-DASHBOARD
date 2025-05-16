import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import { Outlet, useLocation } from "react-router";
import { Separator } from "@radix-ui/react-separator";
import type { NavItem, NavGroup } from "@/layout/types";
import { useSidebarData } from "./sidebar-data";

export default function Layout() {
  const location = useLocation();
  const { sidebarData } = useSidebarData();
  const getCurrentRouteTitle = () => {
    const paths = location.pathname.split("/").filter(Boolean);
    if (paths.length === 0) return "Dashboard";

    let currentRoute = "Dashboard";
    sidebarData.navGroups.forEach((group: NavGroup) => {
      group.children.forEach((item: NavItem) => {
        if ("path" in item && item.path === location.pathname) {
          currentRoute = item.title;
        }
        if ("children" in item && item.children) {
          item.children.forEach((childItem) => {
            if (childItem.path === location.pathname) {
              currentRoute = childItem.title;
            }
          });
        }
      });
    });

    return currentRoute;
  };

  const currentRouteTitle = getCurrentRouteTitle();

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2  px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-lg font-medium">{currentRouteTitle}</h1>
        </header>
        <main className="p-4 ">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
