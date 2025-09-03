import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gallery - The Shining Lights',
  description: 'Browse a gallery of our beautifully planned events.',
};

const galleryImages = Array.from({ length: 60 }, (_, i) => ({
  id: i + 1,
  src: `https://picsum.photos/800/600?random=${i + 1}`,
  alt: `Event photo ${i + 1}`,
  hint: 'event photography'
}));

export default function GalleryPage() {
  return (
    <div className="container py-12 md:py-20">
        <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary dark:text-primary-foreground tracking-tight">Event Gallery</h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-foreground/80">
                Explore the moments and memories from events planned by The Shining Lights.
            </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {galleryImages.map((image) => (
                <div key={image.id} className="overflow-hidden rounded-lg group">
                    <Card className="overflow-hidden">
                        <CardContent className="p-0">
                            <AspectRatio ratio={4 / 3}>
                                <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                data-ai-hint={image.hint}
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </AspectRatio>
                        </CardContent>
                    </Card>
                </div>
            ))}
        </div>
    </div>
  );
}
