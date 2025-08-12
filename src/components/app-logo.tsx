import { cn } from '@/lib/utils';

const StellarIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        {...props}
    >
        <path d="M12 2L9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5L12 2z"/>
        <path d="M12 2v20"/>
        <path d="m2 12 20 0"/>
    </svg>
)

export default function AppLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="p-2 bg-primary rounded-lg">
        <StellarIcon className="h-6 w-6 text-primary-foreground" />
      </div>
      <h1 className="text-xl font-bold text-foreground group-data-[collapsible=icon]:hidden">
        Stellar Leap
      </h1>
    </div>
  );
}
