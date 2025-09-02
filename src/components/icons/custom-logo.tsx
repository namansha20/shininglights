import { cn } from "@/lib/utils";

export function CustomLogo({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("relative", className)} {...props}>
      <img 
        src="/IMG_6051.png" 
        alt="The Shining Lights Logo" 
        style={{objectFit: "contain", width: "100%", height: "100%"}}
      />
    </div>
  );
}