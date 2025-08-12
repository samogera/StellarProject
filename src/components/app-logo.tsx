import { cn } from '@/lib/utils';

const StellarIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="currentColor"
        {...props}
    >
        <path d="M12.336 2.328a1.5 1.5 0 0 0-2.672 0L0 20.999l11-3.667 13-3.665-11.664-18.67ZM0 20.999l11 2.334L24 21l-11-2.333L0 21Z" />
    </svg>
)

export default function AppLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="p-2 bg-primary text-primary-foreground rounded-lg">
        <StellarIcon className="h-6 w-6" />
      </div>
      <h1 className="text-xl font-bold text-foreground group-data-[collapsible=icon]:hidden">
        Stellar Ambassador
      </h1>
    </div>
  );
}
