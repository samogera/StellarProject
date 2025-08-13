import { cn } from '@/lib/utils';

export default function AppLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="p-2 bg-primary text-primary-foreground rounded-lg">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="App Logo" className="h-6 w-6" />
      </div>
      <h1 className="text-xl font-bold text-foreground group-data-[collapsible=icon]:hidden">
        Stellar Ambassador
      </h1>
    </div>
  );
}
