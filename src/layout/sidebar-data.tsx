import type { SidebarData } from "@/layout/types";
import { DashboardRoutes } from "@/router/router";

export const useSidebarData = (): { sidebarData: SidebarData } => {
  const sidebarData: SidebarData = {
    app: {
      name: "MEDCO",
    },
    user: {
      name: "User",
      email: "user@example.com",
      avatar: "",
    },
    navGroups: DashboardRoutes(),
  };

  return { sidebarData };
};
