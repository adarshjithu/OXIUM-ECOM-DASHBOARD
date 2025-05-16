// src/layout/components/nav-item.tsx
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from "@/components/ui/sidebar"
import type { NavItem as NavItemType } from "@/layout/types"
import { Link, useLocation } from "react-router"


export const NavItem = ({ title, icon: Icon, path, children, badge, hide }: NavItemType) => {
  const location = useLocation()
  
  if (hide) return null
  
  // Handle nav items with children (collapsible)
  if (children) {
    const isChildActive = children.some(child => child.path === location.pathname)
    
    return (
      <SidebarMenuItem>
        <SidebarMenuButton isActive={isChildActive}>
          {Icon && <Icon className="size-4" />}
          <span className="truncate">{title}</span>
          {badge && (
            <span className="ml-auto rounded-full bg-primary px-1.5 py-0.5 text-xs text-primary-foreground">
              {badge}
            </span>
          )}
        </SidebarMenuButton>
        <SidebarMenu>
          {children
            .filter(child => !child.hide)
            .map(child => (
              <SidebarMenuItem key={child.title}>
                <Link to={child.path}>
                  <SidebarMenuButton isActive={child.path === location.pathname}>
                    <span className="truncate">{child.title}</span>
                    {child.badge && (
                      <span className="ml-auto rounded-full bg-primary px-1.5 py-0.5 text-xs text-primary-foreground">
                        {child.badge}
                      </span>
                    )}
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
        </SidebarMenu>
      </SidebarMenuItem>
    )
  }
  
  // Handle simple nav links
  return (
    <SidebarMenuItem>
      <Link to={path}>
        <SidebarMenuButton isActive={path === location.pathname}>
          {Icon && <Icon className="size-4" />}
          <span className="truncate">{title}</span>
          {badge && (
            <span className="ml-auto rounded-full bg-primary px-1.5 py-0.5 text-xs text-primary-foreground">
              {badge}
            </span>
          )}
        </SidebarMenuButton>
      </Link>
    </SidebarMenuItem>
  )
}