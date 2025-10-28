import React from "react";

interface PrimeButtonProps {
  type?: "primary" | "default" | "dashed" | "text" | "link";
  danger?: boolean;
  htmlType?: "button" | "submit" | "reset";
  loading?: boolean;
  disabled?: boolean;
  style?: React.CSSProperties;
  onClick?: (e: any) => void;
  children: React.ReactNode;
}

 const PrimeButton: React.FC<PrimeButtonProps> = ({
  type = "primary",
  danger,
  htmlType = "button",
  loading,
  disabled,
  style,
  onClick,
  children,
}) => {
  const base = `rounded-lg px-4 py-2 font-medium transition duration-200`;
  const color =
    danger
      ? "bg-red-500 hover:bg-red-600 text-white"
      : type === "primary"
      ? "bg-blue-600 hover:bg-blue-700 text-white"
      : "bg-gray-200 hover:bg-gray-300 text-black";

  return (
    <button
      type={htmlType}
      onClick={onClick}
      style={style}
      disabled={disabled || loading}
      className={`${base} ${color} ${
        (disabled || loading) && "opacity-50 cursor-not-allowed"
      }`}
    >
      {loading ? "Loading..." : children}
    </button>
  );
};


export default PrimeButton