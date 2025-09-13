"use client";

import { useRouter } from "next/navigation";

interface ButtonProps extends React.HTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  router?: {
    href: string;
  } | null;
}

export default function Button({
  variant,
  disabled,
  className,
  children,
  type,
  router,
  ...props
}: ButtonProps) {
  const navigate = useRouter();
  const baseClass =
    "px-4 py-2 cursor-pointer transition-all duration-75 active:scale-95 rounded-lg text-sm font-semibold";
  const remainingClasses = {
    primary: "bg-black text-white ring-1 ring-black",
    secondary: "bg-white text-black ring-1 ring-neutral-200",
    ghost: "bg-transparent text-black",
    danger: "bg-red-950 text-red-800",
  };
  return (
    <button
      {...props}
      type={type}
      disabled={disabled ?? false}
      onClick={() => {
        if (router) {
          navigate.push(router.href);
        } else if (props.onClick) {
          // @ts-ignore
          props.onClick();
        }
      }}
      className={`${baseClass} ${
        remainingClasses[variant ?? "primary"]
      } ${className}`}
    >
      {children}
    </button>
  );
}
