import Image from "next/image";
import { cn } from "@/lib/utils";

export function CustomLogo({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("relative", className)} {...props}>
      <Image 
        src="/IMG_6051.png" 
        alt="The Shining Lights Logo" 
        fill
        style={{objectFit: "contain"}}
        sizes="50px"
        priority
      />
    </div>
  );
}
