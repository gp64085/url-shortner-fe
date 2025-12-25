import { RxDashboard } from "react-icons/rx";
import {
  SidebarItem,
  type SidebarItemProps,
} from "../components/dashboard/SidebarItem";
import { Link, Outlet, useNavigate } from "react-router-dom";
import Title from "../components/Title";
import { useAuth } from "../hooks/useAuth";
import { useEffect } from "react";
import { RiLinksFill } from "react-icons/ri";
import { TbDeviceAnalytics } from "react-icons/tb";
import { MdOutlineSettings } from "react-icons/md";
import { RouterPath } from "../constants";
import { PiSignInBold } from "react-icons/pi";

const NAVIGATION_LINKS: SidebarItemProps[] = [
  { label: "Dashboard", to: RouterPath.DASHBOARD, icon: <RxDashboard /> },
  { label: "My Links", to: RouterPath.DASHBOARD_LINKS, icon: <RiLinksFill /> },
  {
    label: "Analytics",
    to: RouterPath.DASHBOARD_ANALYTICS,
    icon: <TbDeviceAnalytics />,
  },
  {
    label: "Settings",
    to: RouterPath.DASHBOARD_SETTINGS,
    icon: <MdOutlineSettings />,
  },
];

export default function DashboardLayout() {
  const { isLogin, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLogin()) {
      navigate(RouterPath.HOME);
    }
  });

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-gray-900 overflow-hidden">
      <aside className="w-64 bg-white border-r hidden border-gray-200 md:flex flex-col flex-none z-20 shadow-sm">
        <div className="h-16 flex items-center px-6 border-b border-gray-100">
          <Link to={RouterPath.HOME} className="text-2xl font-bold">
            <span>🔗</span>
            <Title />
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {NAVIGATION_LINKS.map((link) => (
            <SidebarItem key={link.to} {...link} />
          ))}
        </nav>

        <div className="p-4 border-b border-gray-100 flex justify-between items-center gap-4 absolute bottom-0">
          <div className="flex justify-between gap-2 items-center">
            <div className="flex items-center rounded-full h-10 w-10 border bg-blue-600 text-white p-2">
              GP
            </div>
            <div className="text-sm overflow-hidden">
              <p className="font-medium">Gokul Panwar</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
          </div>
          <PiSignInBold onClick={logout} className="w-7 h-7 hover:text-red-600 text-end cursor-pointer" title="Sign out" />
        </div>
      </aside>
      <div className="flex-1 flex flex-col min-w-0">
        <header className="md:hidden h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 flex-none">
          <span className="font-bold">
            <Title />
          </span>
          <button className="text-gray-500">☰</button>
        </header>
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 scroll-smooth">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
