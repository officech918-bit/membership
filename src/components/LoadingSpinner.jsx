import { cn } from "@/lib/utils";


const LoadingSpinner = ({ size = "md", className }) => {
  const sizeClasses = {
    sm: "w-4 h-4 border-2",
    md: "w-6 h-6 border-2",
    lg: "w-10 h-10 border-3",
  };

  return (
    <div
      className={cn(
        "rounded-full border-primary-light/30 border-t-primary-light animate-spin",
        sizeClasses[size],
        className
      )}
    />
  );
};

export default LoadingSpinner;
