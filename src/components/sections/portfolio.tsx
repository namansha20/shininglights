import Image from "next/image";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

const venues = [
  { id: 1, name: "Fairmount", src: "https://picsum.photos/600/400?random=1", hint: "luxury hotel" },
  { id: 2, name: "Ananta", src: "https://picsum.photos/600/400?random=2", hint: "resort exterior" },
  { id: 3, name: "Jai Bagh", src: "https://picsum.photos/600/400?random=3", hint: "palace garden" },
  { id: 4, name: "Anantara", src: "https://picsum.photos/600/400?random=4", hint: "villa pool" },
  { id: 5, name: "Suryagarh", src: "https://picsum.photos/600/400?random=5", hint: "desert fortress" },
  { id: 6, name: "Bhanwar Palace", src: "https://picsum.photos/600/400?random=6", hint: "heritage hotel" },
  { id: 7, name: "Taj Gorbandh", src: "https://picsum.photos/600/400?random=7", hint: "royal architecture" },
  { id: 8, name: "Govindgarh", src: "https://picsum.photos/600/400?random=8", hint: "lakeside palace" },
  { id: 9, name: "Taj Aravali", src: "https://picsum.photos/600/400?random=9", hint: "mountain resort" },
  { id: 10, name: "Hyatt Palace", src: "https://picsum.photos/600/400?random=10", hint: "modern hotel" },
];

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
            {venues.slice(0, 4).map((venue) => (
              <Card key={venue.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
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
            ))}
        </div>
      </div>
    </section>
  );
}
