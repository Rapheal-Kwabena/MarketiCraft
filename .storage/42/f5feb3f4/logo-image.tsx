import { cn } from "@/lib/utils";

interface LogoImageProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const LogoImage = ({ className, size = "md" }: LogoImageProps) => {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12"
  };

  return (
    <div className={cn("flex items-center", className)}>
      <svg 
        className={cn(sizeClasses[size])}
        viewBox="0 0 64 64" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="64" height="64" rx="16" fill="url(#paint0_linear)" />
        <path d="M14 20H50M14 32H50M14 44H35" stroke="white" strokeWidth="4" strokeLinecap="round" />
        <path d="M44 42L52 50M44 50L52 42" stroke="white" strokeWidth="4" strokeLinecap="round" />
        <defs>
          <linearGradient id="paint0_linear" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4F46E5" />
            <stop offset="1" stopColor="#2563EB" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};