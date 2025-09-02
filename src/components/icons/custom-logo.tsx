import { cn } from "@/lib/utils";

export function CustomLogo({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("relative", className)} {...props}>
      <img 
        src="/IMG_6051.PNG" 
        alt="The Shining Lights Logo" 
        style={{objectFit: "contain", width: "150%", height: "120%"}}
      />
    </div>
  );
}