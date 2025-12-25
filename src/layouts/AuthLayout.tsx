import type { FunctionComponent, ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
  title: string | ReactNode;
  subtitle?: string;
}

const AuthLayout: FunctionComponent<AuthLayoutProps> = ({
  children,
  title,
  subtitle,
}) => {
  return (
    <div className="flex items-center justify-center h-full max-h-screen">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-8">{title}</h2>
        {subtitle && (
          <p className="text-center text-gray-500 mb-8">{subtitle}</p>
        )}
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
