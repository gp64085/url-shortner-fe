import type { FunctionComponent, ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

export interface SidebarItemProps {
  icon?: ReactNode | string;
  label: string;
  to: string;
}

export const SidebarItem: FunctionComponent<SidebarItemProps> = ({
  icon,
  label,
  to,
}) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
        ${
          isActive
            ? "bg-blue-50 text-blue-700 shadow-sm"
            : "text=gray-600 hover:bg-gray-50 hover:text-gray-900"
        }`}
    >
      {icon && <span className="text-lg">{icon}</span>}
      <span>{label}</span>
    </Link>
  );
};
