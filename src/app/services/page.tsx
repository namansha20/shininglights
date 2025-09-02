import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, PartyPopper, Briefcase, Heart } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Services - The Shining Lights',
  description: 'Explore the wide range of event planning services offered by The Shining Lights.',
};

const services = [
    {
        icon: Heart,
        title: "Weddings",
        description: "From intimate ceremonies to grand celebrations, we make your special day truly unforgettable.",
        features: ["Full-service Planning", "Day-of Coordination", "Venue Selection", "Vendor Management", "Custom Themes"]
    },
    {
        icon: Briefcase,
        title: "Corporate Events",
        description: "Professional and polished events that reflect your company's brand and vision.",
        features: ["Conferences & Seminars", "Product Launches", "Gala Dinners", "Team Building Activities", "Award Ceremonies"]
    },
    {
        icon: PartyPopper,
        title: "Social Gatherings",
        description: "Whether it's a birthday, anniversary, or holiday party, we create memorable experiences.",
        features: ["Birthday Parties", "Anniversary Celebrations", "Holiday Events", "Themed Parties", "Private Dinners"]
    }
]

export default function ServicesPage() {
  return (
    <div className="container py-12 md:py-20">
        <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary dark:text-primary-foreground tracking-tight">Our Services</h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-foreground/80">
                We offer a comprehensive range of services to make any event a shining success.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col hover:shadow-primary/20 hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                    <service.icon className="h-10 w-10 text-primary icon-glow" />
                </div>
                <CardTitle className="text-2xl font-headline">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
    </div>
  );
}
