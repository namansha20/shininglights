import Link from "next/link";
import { Instagram, MessageSquare, Sparkles } from "lucide-react";
import { CustomLogo } from "../icons/custom-logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <CustomLogo className="h-10 w-auto" />
          <p className="text-center text-sm leading-loose md:text-left">
            &copy; {year} The Shining Lights. All rights reserved.
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Link href="https://www.instagram.com/the_shining_lights/" target="_blank" rel="noopener noreferrer">
            <Instagram className="h-6 w-6 transition-colors hover:text-primary" />
            <span className="sr-only">Instagram</span>
          </Link>
          <Link href="https://wa.me/+917412973973" target="_blank" rel="noopener noreferrer">
            <MessageSquare className="h-6 w-6 transition-colors hover:text-primary" />
            <span className="sr-only">WhatsApp</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
