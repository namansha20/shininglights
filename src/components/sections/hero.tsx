import Link from "next/link";
import { Button } from "@/components/ui/button";
import AnimatedBackground from "@/components/animated-background";
import { CustomLogo } from "../icons/custom-logo";

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center text-center overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10 p-4 flex flex-col items-center">
        <div className="bg-background/70 dark:bg-background/50 backdrop-blur-sm p-8 rounded-lg shadow-2xl flex flex-col items-center">
          <CustomLogo className="h-24 w-auto mb-4" />
          <h1 className="text-5xl md:text-7xl font-headline font-bold tracking-tight">
            <span className="text-red-500">The</span>{' '}
            <span className="text-white">Shining</span>{' '}
            <span className="text-blue-500">Lights</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-foreground/80">
            Crafting unforgettable moments with elegance and style. Your dream event starts here.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="#booking">Book an Event</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#portfolio">View Venues</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
