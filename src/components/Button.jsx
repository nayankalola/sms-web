import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const Button = ({
  className,
  variant = 'primary',
  size = 'md',
  children,
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-colors focus:outline-none disabled:opacity-50 disabled:pointer-events-none uppercase tracking-widest";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-neutral-800",
    secondary: "bg-secondary text-white hover:bg-[#b09368]",
    outline: "border border-primary text-primary hover:bg-neutral-50",
    ghost: "text-primary hover:bg-neutral-100",
  };
  
  const sizes = {
    sm: "h-9 px-4 text-xs",
    md: "h-12 px-8 text-sm",
    lg: "h-14 px-10 text-base",
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
