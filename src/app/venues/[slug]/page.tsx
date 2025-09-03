import { venueData } from '@/components/sections/portfolio';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import type { Metadata } from 'next';
import { Film, Image as ImageIcon } from 'lucide-react';

type VenuePageProps = {
  params: {
    slug: string;
  };
};

export async function generateMetadata({ params }: VenuePageProps): Promise<Metadata> {
  const venue = venueData.find((v) => v.slug === params.slug);

  if (!venue) {
    return {
      title: 'Venue Not Found',
    }
  }

  return {
    title: `${venue.name} - The Shining Lights`,
    description: `Explore events held at ${venue.name}.`,
  }
}

// Generate static pages for each venue
export async function generateStaticParams() {
  return venueData.map((venue) => ({
    slug: venue.slug,
  }));
}

export default function VenuePage({ params }: VenuePageProps) {
  const venue = venueData.find((v) => v.slug === params.slug);

  if (!venue) {
    notFound();
  }

  const galleryImages = (venue.gallery || []).map((src, i) => ({
    id: i + 1,
    src: src,
    alt: `Event at ${venue.name} ${i + 1}`,
    hint: 'event photography'
  }));

  const galleryVideos = Array.from({ length: 2 }, (_, i) => ({
    id: i + 1,
  }));

  return (
    <div className="container py-12 md:py-20">
      <Card>
        <CardHeader className="text-center">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary dark:text-primary-foreground tracking-tight">{venue.name}</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-foreground/80">
            A showcase of our events at this stunning location.
          </p>
        </CardHeader>
        <CardContent>
          <div className="mb-12">
            <AspectRatio ratio={16 / 9} className="bg-muted rounded-lg overflow-hidden">
              <Image
                src={venue.src}
                alt={venue.name}
                fill
                className="object-cover"
                data-ai-hint={venue.hint}
                priority
              />
            </AspectRatio>
          </div>
          
          <Separator className="my-12" />

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Event Gallery</h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Here are some moments we've created at {venue.name}.
            </p>
          </div>

          <div className="space-y-12">
            <div>
                <h3 className="text-2xl font-headline mb-6 flex items-center justify-center gap-2"><ImageIcon className="h-6 w-6" /> Photos</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {galleryImages.map((image) => (
                    <div key={image.id} className="overflow-hidden rounded-lg group">
                    <AspectRatio ratio={5 / 7}>
                        <Image
                        src={image.src}
                        alt={image.alt}
                        width={500}
                        height={700}
                        data-ai-hint={image.hint}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                    </AspectRatio>
                    </div>
                ))}
                </div>
            </div>

            <div>
                <h3 className="text-2xl font-headline mb-6 flex items-center justify-center gap-2"><Film className="h-6 w-6" /> Videos</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {galleryVideos.map((video) => (
                        <div key={video.id} className="overflow-hidden rounded-lg group">
                             <AspectRatio ratio={16 / 9} className="bg-muted flex items-center justify-center">
                                <div className="text-center text-muted-foreground">
                                    <Film className="h-16 w-16 mx-auto mb-2" />
                                    <p>Video placeholder {video.id}</p>
                                    <p className="text-sm">You can add your video here.</p>
                                </div>
                            </AspectRatio>
                        </div>
                    ))}
                </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
