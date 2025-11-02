import {
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarRail,
    SidebarFooter,
  } from "@/components/ui/sidebar";
  import { useSidebarData } from "./sidebar-data";
  import { NavGroup } from "./nav-group";
  import EcomLogo from "@/assets/Ecom.svg";
  import { useNavigate } from "react-router-dom";
  
  export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    const { sidebarData } = useSidebarData();
    const navigate = useNavigate();
  
    const handleLogout = () => {
      // ✅ Clear tokens or user data (adjust as needed)
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      navigate("/login");
    };
  
    return (
      <Sidebar
        collapsible="icon"
        {...props}
        className="bg-white border-r border-gray-200 min-h-screen px-0 py-0 !overflow-hidden flex flex-col"
      >
        {/* Header */}
        <SidebarHeader className="flex items-center h-20 px-6 border-b border-gray-100">
          {/* <img src={EcomLogo} alt="Logo" className="w-8 h-8 mr-3" />
          <span className="text-xl font-bold text-gray-900 tracking-tight">
            {sidebarData.app.name}
          </span> */}
        </SidebarHeader>
  
        {/* Navigation */}
        <SidebarContent className="flex-1 px-0 pt-4 pb-2 overflow-y-auto">
          {sidebarData.navGroups.map((group) => (
            <NavGroup key={group.title} {...group} />
          ))}
        </SidebarContent>
  
        {/* Footer */}
        <SidebarFooter className="px-6 py-4 border-t border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            {/* <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center">
              {sidebarData.user.avatar ? (
                <img
                  src={sidebarData.user.avatar}
                  alt={sidebarData.user.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <span className="text-base font-bold text-gray-500">
                  {sidebarData.user.name.charAt(0)}
                </span>
              )}
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-gray-900 leading-tight">
                {sidebarData.user.name}
              </span>
              <span className="text-xs text-gray-500 leading-tight">
                {sidebarData.user.email}
              </span>
            </div> */}
          </div>
  
          {/* ✅ Blue Logout button */}
          {/* <button
            onClick={handleLogout}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
          >
            Logout
          </button> */}
        </SidebarFooter>
  
        <SidebarRail />
      </Sidebar>
    );
  }
  