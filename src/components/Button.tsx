import type { ButtonProps } from "../types/ButtonTypes";

// Reusable styles shared by all buttons
const commonStyles = "rounded-lg px-4 py-2 text-sm transition";

// Button appearance based on its variant
const buttonVariants = {
  primary: "bg-primary text-white hover:bg-primary-container",
  outline: "border border-border bg-white text-primary hover:bg-background",
};


function Button({
  label,
  variant = "primary",
  className = "",
  type = "button",
  onClick,
  icon,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${commonStyles} ${buttonVariants[variant]} ${className}`}
    >
      {icon}
      {label}
      
    </button>
  );
}

export default Button;