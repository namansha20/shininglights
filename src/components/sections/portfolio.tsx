import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

const venues = [
  { id: 1, name: "Fairmount", slug: "fairmount", src: "https://picsum.photos/600/400?random=1", hint: "luxury hotel", gallery: ["/placeholder-1.jpg", "/placeholder-2.jpg", "/placeholder-3.jpg", "/placeholder-4.jpg", "/placeholder-5.jpg", "/placeholder-6.jpg"] },
  { id: 2, name: "Ananta", slug: "ananta", src: "https://picsum.photos/600/400?random=2", hint: "resort exterior", gallery: ["/placeholder-1.jpg", "/placeholder-2.jpg", "/placeholder-3.jpg", "/placeholder-4.jpg", "/placeholder-5.jpg", "/placeholder-6.jpg"] },
  { id: 3, name: "Jai Bagh", slug: "jai-bagh", src: "https://picsum.photos/600/400?random=3", hint: "palace garden", gallery: ["/placeholder-1.jpg", "/placeholder-2.jpg", "/placeholder-3.jpg", "/placeholder-4.jpg", "/placeholder-5.jpg", "/placeholder-6.jpg"] },
  { id: 4, name: "Anantara", slug: "anantara", src: "https://picsum.photos/600/400?random=4", hint: "villa pool", gallery: ["/placeholder-1.jpg", "/placeholder-2.jpg", "/placeholder-3.jpg", "/placeholder-4.jpg", "/placeholder-5.jpg", "/placeholder-6.jpg"] },
  { id: 5, name: "Suryagarh", slug: "suryagarh", src: "https://picsum.photos/600/400?random=5", hint: "desert fortress", gallery: ["/placeholder-1.jpg", "/placeholder-2.jpg", "/placeholder-3.jpg", "/placeholder-4.jpg", "/placeholder-5.jpg", "/placeholder-6.jpg"] },
  { id: 6, name: "Bhanwar Palace", slug: "bhanwar-palace", src: "https://picsum.photos/600/400?random=6", hint: "heritage hotel", gallery: ["/placeholder-1.jpg", "/placeholder-2.jpg", "/placeholder-3.jpg", "/placeholder-4.jpg", "/placeholder-5.jpg", "/placeholder-6.jpg"] },
  { id: 7, name: "Taj Gorbandh", slug: "taj-gorbandh", src: "https://picsum.photos/600/400?random=7", hint: "royal architecture", gallery: ["/placeholder-1.jpg", "/placeholder-2.jpg", "/placeholder-3.jpg", "/placeholder-4.jpg", "/placeholder-5.jpg", "/placeholder-6.jpg"] },
  { id: 8, name: "Govindgarh", slug: "govindgarh", src: "https://picsum.photos/600/400?random=8", hint: "lakeside palace", gallery: ["/placeholder-1.jpg", "/placeholder-2.jpg", "/placeholder-3.jpg", "/placeholder-4.jpg", "/placeholder-5.jpg", "/placeholder-6.jpg"] },
  { id: 9, name: "Taj Aravali", slug: "taj-aravali", src: "https://picsum.photos/600/400?random=9", hint: "mountain resort", gallery: ["/placeholder-1.jpg", "/placeholder-2.jpg", "/placeholder-3.jpg", "/placeholder-4.jpg", "/placeholder-5.jpg", "/placeholder-6.jpg"] },
  { id: 10, name: "Hyatt Palace", slug: "hyatt-palace", src: "https://picsum.photos/600/400?random=10", hint: "modern hotel", gallery: ["/placeholder-1.jpg", "/placeholder-2.jpg", "/placeholder-3.jpg", "/placeholder-4.jpg", "/placeholder-5.jpg", "/placeholder-6.jpg"] },
];

export const venueData = venues;

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 bg-secondary">
      <div className="container">
        <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary dark:text-primary-foreground tracking-tight">Featured Venues</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-foreground/80">
                We partner with the most exquisite venues to create your perfect event.
            </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {venues.map((venue) => (
              <Link href={`/venues/${venue.slug}`} key={venue.id} className="block group">
                <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full">
                  <CardContent className="p-0">
                    <Image
                      src={venue.src}
                      alt={venue.name}
                      width={600}
                      height={400}
                      data-ai-hint={venue.hint}
                      className="w-full h-auto object-cover aspect-video transition-transform duration-300 group-hover:scale-105"
                    />
                  </CardContent>
                  <CardFooter className="p-4 bg-muted/50">
                    <p className="font-semibold text-sm">{venue.name}</p>
                  </CardFooter>
                </Card>
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
}
