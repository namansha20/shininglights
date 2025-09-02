import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Instagram, MessageSquare, Phone } from "lucide-react";
import Link from "next/link";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us - The Shining Lights',
  description: 'Get in touch with The Shining Lights event planning. Call, message, or find us on the map.',
};

const contactDetails = [
    {
        icon: Phone,
        label: "Call Us",
        value: "+91 74129 73973",
        href: "tel:+917412973973"
    },
    {
        icon: Instagram,
        label: "Follow on Instagram",
        value: "@the_shining_lights",
        href: "https://www.instagram.com/the_shining_lights/"
    },
    {
        icon: MessageSquare,
        label: "Chat on WhatsApp",
        value: "Direct Message",
        href: "https://wa.me/+917412973973"
    },
]

export default function ContactPage() {
  return (
    <div className="container py-12 md:py-20">
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-headline">Contact Us</CardTitle>
          <CardDescription>We'd love to hear from you. Reach out with any questions or to start planning your event.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
                <h3 className="text-2xl font-headline">Get in Touch</h3>
                {contactDetails.map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                        <item.icon className="h-8 w-8 text-primary mt-1 icon-glow" />
                        <div>
                            <p className="font-semibold">{item.label}</p>
                            <Link href={item.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                                {item.value}
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
            <div className="space-y-4">
                 <h3 className="text-2xl font-headline">Our Location</h3>
                 <div className="aspect-video w-full overflow-hidden rounded-lg border">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113824.22156886283!2d75.72051524335937!3d26.914983400000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c4adf4c57e281%3A0xce1c63a0cf22e09!2sJaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4f13.1!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Jaipur, Rajasthan Location"
                    ></iframe>
                 </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
