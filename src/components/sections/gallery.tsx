import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const previewImages = [
    { src: "https://picsum.photos/500/700?random=1", hint: "wedding couple" },
    { src: "https://picsum.photos/500/700?random=2", hint: "event decor" },
    { src: "https://picsum.photos/500/700?random=3", hint: "party celebration" },
    { src: "https://picsum.photos/500/700?random=4", hint: "corporate event" },
]

export default function GallerySection() {
  return (
    <section id="gallery" className="py-20">
        <div className="container">
            <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary dark:text-primary-foreground tracking-tight">Our Gallery</h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-foreground/80">
                    A glimpse into the unforgettable moments we've crafted.
                </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                {previewImages.map((image, index) => (
                    <div key={index} className="overflow-hidden rounded-lg group">
                        <Image
                            src={image.src}
                            alt={`Gallery preview image ${index + 1}`}
                            width={500}
                            height={700}
                            data-ai-hint={image.hint}
                            className="w-full h-full object-cover aspect-[5/7] transition-transform duration-300 group-hover:scale-105"
                        />
                    </div>
                ))}
            </div>

            <div className="text-center">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    <Link href="/gallery">
                        View Full Gallery <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                </Button>
            </div>
        </div>
    </section>
  );
}
