import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

const portfolioItems = {
  weddings: [
    { id: 1, title: "Enchanted Garden Wedding", src: "https://picsum.photos/600/400?random=1", hint: "wedding couple" },
    { id: 2, title: "Urban Chic Nuptials", src: "https://picsum.photos/600/400?random=2", hint: "city wedding" },
    { id: 3, title: "Beachside Vows", src: "https://picsum.photos/600/400?random=3", hint: "beach ceremony" },
    { id: 4, title: "Rustic Barn Celebration", src: "https://picsum.photos/600/400?random=4", hint: "barn reception" },
  ],
  corporate: [
    { id: 5, title: "Innovate & Elevate Conference", src: "https://picsum.photos/600/400?random=5", hint: "business conference" },
    { id: 6, title: "Annual Gala Dinner", src: "https://picsum.photos/600/400?random=6", hint: "formal dinner" },
    { id: 7, title: "Product Launch Showcase", src: "https://picsum.photos/600/400?random=7", hint: "product display" },
    { id: 8, title: "Team Building Retreat", src: "https://picsum.photos/600/400?random=8", hint: "corporate retreat" },
  ],
  parties: [
    { id: 9, title: "Milestone Birthday Bash", src: "https://picsum.photos/600/400?random=9", hint: "birthday party" },
    { id: 10, title: "Themed Anniversary Soiree", src: "https://picsum.photos/600/400?random=10", hint: "anniversary celebration" },
    { id: 11, title: "Holiday Extravaganza", src: "https://picsum.photos/600/400?random=11", hint: "holiday decor" },
    { id: 12, title: "Neon Nights Dance Party", src: "https://picsum.photos/600/400?random=12", hint: "dance floor" },
  ],
};

const PortfolioGrid = ({ items }: { items: { id: number; title: string; src: string; hint: string }[] }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
    {items.map((item) => (
      <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
        <CardContent className="p-0">
          <Image
            src={item.src}
            alt={item.title}
            width={600}
            height={400}
            data-ai-hint={item.hint}
            className="w-full h-auto object-cover aspect-video transition-transform duration-300 group-hover:scale-105"
          />
        </CardContent>
        <CardFooter className="p-4 bg-muted/50">
          <p className="font-semibold text-sm">{item.title}</p>
        </CardFooter>
      </Card>
    ))}
  </div>
);

export default function PortfolioSection() {
  const allItems = [...portfolioItems.weddings, ...portfolioItems.corporate, ...portfolioItems.parties];
  
  return (
    <section id="portfolio" className="py-20 bg-secondary">
      <div className="container">
        <h2 className="text-4xl font-headline text-center mb-10">Our Past Events</h2>
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="weddings">Weddings</TabsTrigger>
            <TabsTrigger value="corporate">Corporate</TabsTrigger>
            <TabsTrigger value="parties">Parties</TabsTrigger>
          </TabsList>
          <TabsContent value="all">
            <PortfolioGrid items={allItems} />
          </TabsContent>
          <TabsContent value="weddings">
            <PortfolioGrid items={portfolioItems.weddings} />
          </TabsContent>
          <TabsContent value="corporate">
            <PortfolioGrid items={portfolioItems.corporate} />
          </TabsContent>
          <TabsContent value="parties">
            <PortfolioGrid items={portfolioItems.parties} />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
