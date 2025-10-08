import { useSelector } from "react-redux";
import type { SidebarData, NavGroup, NavItem } from "@/layout/types";
import { DashboardRoutes } from "@/router/router";

export const useSidebarData = (): { sidebarData: SidebarData } => {
  // ✅ Get admin info from Redux
  const admin = useSelector((state: any) => state?.admin?.adminInfo);
 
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
      name: admin?.name || "Admin", // ✅ dynamic admin name
      email: admin?.email || "",
      avatar: admin?.avatar || "",
    },
    navGroups,
  };

  return { sidebarData };
};
