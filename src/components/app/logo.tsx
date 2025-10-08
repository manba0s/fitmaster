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
    <g transform="translate(20 20) scale(0.6)">
      <path
        d="M35,60 L35,80 L50,80 M60,20 Q70,10 80,20 M70,10 L70,30"
        stroke="hsl(var(--primary-foreground))"
        strokeWidth="10"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="70"
        cy="10"
        r="10"
        fill="hsl(var(--primary-foreground))"
      />
      <path
        d="M20,20 L50,20 L50,50 L20,50 M20,50 L20,80"
        stroke="hsl(var(--primary-foreground))"
        strokeWidth="10"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  </svg>
);

export default Logo;
