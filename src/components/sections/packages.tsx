import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { cn } from "@/lib/utils";

const packages = [
  {
    name: "Basic",
    price: "$1,500",
    description: "For intimate gatherings and simple, elegant events.",
    features: ["Consultation & Planning", "Day-of Coordination", "Vendor Recommendations", "Basic Decor Setup"],
    isPopular: false,
  },
  {
    name: "Premium",
    price: "$3,500",
    description: "Our most popular choice for comprehensive event management.",
    features: [
      "Everything in Basic",
      "Full Event Design & Styling",
      "Vendor Management & Negotiation",
      "Guest List Management",
      "Full Day-of Coordination",
    ],
    isPopular: true,
  },
  {
    name: "Luxury",
    price: "$7,000+",
    description: "The ultimate bespoke experience for extraordinary events.",
    features: [
      "Everything in Premium",
      "Custom Experience Design",
      "Multi-day Event Management",
      "Concierge Services for Guests",
      "Exclusive Vendor Access",
    ],
    isPopular: false,
  },
];

export default function PackagesSection() {
  return (
    <section id="packages" className="py-20">
      <div className="container">
        <h2 className="text-4xl font-headline text-center mb-2">Our Packages</h2>
        <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">Choose the perfect package for your event, or contact us for a custom quote.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <Card key={pkg.name} className={cn("flex flex-col", pkg.isPopular && "border-primary ring-2 ring-primary shadow-lg")}>
              <CardHeader className="text-center relative">
                {pkg.isPopular && (
                  <Badge className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">Most Popular</Badge>
                )}
                <CardTitle className="text-3xl font-headline">{pkg.name}</CardTitle>
                <CardDescription className="text-2xl font-semibold text-primary">{pkg.price}</CardDescription>
                <CardDescription>{pkg.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" variant={pkg.isPopular ? "default" : "outline"}>
                  <Link href="#booking">Book {pkg.name}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
