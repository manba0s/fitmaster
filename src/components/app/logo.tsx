import { cn } from "@/lib/utils";

const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    width="40"
    height="40"
    className={cn("text-primary", className)}
    {...props}
  >
    <rect width="100" height="100" rx="20" fill="currentColor" />
    <text
      x="50%"
      y="50%"
      dominantBaseline="central"
      textAnchor="middle"
      fontSize="60"
      fontWeight="bold"
      fill="hsl(var(--primary-foreground))"
      fontFamily="sans-serif"
      dy=".03em"
    >
      FM
    </text>
  </svg>
);

export default Logo;
