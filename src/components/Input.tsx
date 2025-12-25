import { type FunctionComponent, type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

const Input: FunctionComponent<InputProps> = ({
  error,
  className = "",
  ...props
}) => {
  return (
    <input
      className={`w-full border rounded-lg px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 transition-all ${
        error
          ? "border-red-300 focus:border-red-500 focus:ring-red-200"
          : "border-gray-300 focus:border-blue-500 focus:ring-blue-200"
      } ${className}
      `}
      {...props}
    />
  );
};

export default Input;
