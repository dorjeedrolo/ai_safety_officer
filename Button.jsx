import { cn } from "../../lib/cn";

const variants = {
  primary:
    "bg-saffron-500 text-paper-0 hover:bg-saffron-600 active:bg-saffron-600 shadow-card",
  secondary:
    "bg-ink-900 text-paper-0 hover:bg-ink-700 active:bg-ink-700",
  outline:
    "bg-transparent text-ink-900 border border-paper-200 hover:border-ink-300 hover:bg-paper-50",
  ghost:
    "bg-transparent text-ink-700 hover:bg-paper-100 hover:text-ink-900",
  danger:
    "bg-maroon-500 text-paper-0 hover:bg-maroon-600",
};

const sizes = {
  sm: "h-8 px-3 text-sm gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-12 px-6 text-base gap-2",
  icon: "h-10 w-10 p-0 justify-center",
};

/**
 * Button — primary interactive primitive.
 * variant: primary | secondary | outline | ghost | danger
 * size: sm | md | lg | icon
 */
export default function Button({
  as: Tag = "button",
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}) {
  return (
    <Tag
      className={cn(
        "inline-flex items-center font-medium rounded-md transition-colors duration-150",
        "disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
