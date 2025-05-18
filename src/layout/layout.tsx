import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import { Outlet, useLocation } from "react-router";
import { Separator } from "@radix-ui/react-separator";
import { useMemo } from "react";
import { DashboardRoutes } from "@/router/router";
import type { NavItem } from "@/layout/types";
import { NavUser } from "./nav-user";
import { useSidebarData } from "./sidebar-data";

export default function Layout() {
  const location = useLocation();
  const { sidebarData } = useSidebarData();
  const matchesPath = (routePath: string, pathname: string): boolean => {
    if (routePath === pathname) return true;

    const routeSegments = routePath.split("/");
    const pathSegments = pathname.split("/");
    if (routeSegments.length !== pathSegments.length) return false;

    for (let i = 0; i < routeSegments.length; i++) {
      const routeSegment = routeSegments[i];
      const pathSegment = pathSegments[i];
      if (routeSegment.startsWith(":")) continue;
      if (routeSegment !== pathSegment) return false;
    }

    return true;
  };

  const findRouteTitle = (pathname: string): string => {
    const routes = DashboardRoutes();

    const findTitleInChildren = (items: NavItem[]): string | null => {
      for (const item of items) {
        if (item.path && matchesPath(item.path, pathname)) {
          return item.title;
        }

        if (item.children) {
          const childTitle = findTitleInChildren(item.children);
          if (childTitle) return childTitle;
        }
      }
      return null;
    };

    for (const group of routes) {
      const title = findTitleInChildren(group.children);
      if (title) return title;
    }

    return "Dashboard";
  };
  const pageTitle = useMemo(() => {
    return findRouteTitle(location.pathname);
  }, [location.pathname]);

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-lg font-medium">{pageTitle}</h1>
          <div className="ml-auto">
            <NavUser user={sidebarData.user} />
          </div>
        </header>
        <main className="p-4">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
