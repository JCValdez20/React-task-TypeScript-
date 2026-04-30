import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "primary"
    | "secondary"
    | "icon-edit"
    | "icon-delete"
    | "icon-close";
}

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  className = "",
  children,
  ...props
}) => {
  let baseStyles =
    "transition-colors shadow-sm outline-none focus:ring-2 focus:ring-offset-1 ";
  let variantStyles = "";

  switch (variant) {
    case "primary":
      variantStyles =
        "px-4 py-3 rounded-xl font-semibold text-white bg-black hover:bg-gray-800 focus:ring-black";
      break;
    case "secondary":
      variantStyles =
        "px-4 py-3 rounded-xl font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 focus:ring-gray-400 shadow-none";
      break;
    case "icon-edit":
      baseStyles =
        "transition-colors inline-flex items-center justify-center shadow-sm ";
      variantStyles =
        "bg-blue-100 p-2 text-blue-600 hover:text-white hover:bg-blue-600 rounded-full focus:ring-blue-500";
      break;
    case "icon-delete":
      baseStyles =
        "transition-colors inline-flex items-center justify-center shadow-sm ";
      variantStyles =
        "bg-red-100 p-2 text-red-600 hover:text-white hover:bg-red-600 rounded-full focus:ring-red-500";
      break;
    case "icon-close":
      baseStyles = "transition-colors inline-flex items-center justify-center ";
      variantStyles =
        "text-gray-400 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 p-2 rounded-full focus:ring-gray-300 shadow-none";
      break;
  }

  return (
    <button
      className={`${baseStyles} ${variantStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
