import type { ButtonHTMLAttributes, FunctionComponent, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  varient?: "primary" | "secondary";
  fullWidth?: boolean;
}

const Button: FunctionComponent<ButtonProps> = ({
  children,
  varient = "primary",
  fullWidth = false,
  className = "",
  ...props
}) => {
  const baseStyles =
    "font-bold py-3 px-6 rounded-lg transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const varientStyles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
  }[varient];

  return (
    <button
      className={`${baseStyles} ${varientStyles} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
