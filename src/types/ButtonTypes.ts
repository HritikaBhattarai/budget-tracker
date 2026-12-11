import type { ReactNode } from "react";

export type ButtonProps = {
  label: string;
  variant?: "primary" | "outline";
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  icon?: ReactNode;
  disabled?: Boolean;
};
