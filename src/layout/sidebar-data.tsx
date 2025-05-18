import type { SidebarData, NavGroup, NavItem } from "@/layout/types";
import { DashboardRoutes } from "@/router/router";

export const useSidebarData = (): { sidebarData: SidebarData } => {
  function removeHiddenItems(navGroups: NavGroup[]): NavGroup[] {
    function filterItems(items: NavItem[]): NavItem[] {
      return items
        .map((item) => {
          if (item?.children) {
            const filteredChildren = filterItems(item.children);
            return { ...item, children: filteredChildren };
          }
          return item;
        })
        .filter((item) => !item.hide) as NavItem[];
    }

    return navGroups.map((group) => ({
      ...group,
      children: filterItems(group.children),
    }));
  }

  const navGroups = removeHiddenItems(DashboardRoutes());

  const sidebarData: SidebarData = {
    app: {
      name: "MEDCO",
    },
    user: {
      name: "User",
      email: "user@example.com",
      avatar: "",
    },
    navGroups: navGroups,
  };

  return { sidebarData };
};
