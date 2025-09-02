import { cn } from "@/lib/utils";
import React from "react";

export function TslLogo({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 160 50"
      className={cn("text-foreground", className)}
      {...props}
    >
      <g strokeWidth="3" fill="none">
        {/* T */}
        <path d="M 5 5 H 45 M 25 5 V 45" stroke="#F44336" />
        <circle cx="5" cy="5" r="3" fill="#F44336" stroke="none" />
        <circle cx="25" cy="45" r="3" fill="#F44336" stroke="none" />

        {/* S (plug) */}
        <g stroke="currentColor" strokeLinecap="round">
          <path d="M 80 5 A 20 20 0 1 1 80 45 A 20 20 0 1 1 80 5" strokeWidth="3" />
          <g transform="rotate(45 80 25)">
              <path d="M 70 20 h -10 v 10 h 10 z" fill="currentColor" strokeWidth="1" />
              <path d="M 90 20 h -10 v 10 h 10 z" fill="currentColor" strokeWidth="1" />
              <path d="M 60 25 h -5" />
              <path d="M 105 25 h -5" />
          </g>
        </g>
        
        {/* L */}
        <path d="M 115 5 V 45 H 155" stroke="#2196F3" />
        <circle cx="115" cy="5" r="3" fill="#2196F3" stroke="none" />
        <circle cx="155" cy="45" r="3" fill="#2196F3" stroke="none" />
      </g>
    </svg>
  );
}
