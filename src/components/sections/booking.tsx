import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookingForm } from "@/components/booking-form";

export default function BookingSection() {
  return (
    <section id="booking" className="py-20 bg-secondary">
      <div className="container">
        <Card className="max-w-3xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-4xl font-headline">Book Your Event</CardTitle>
            <CardDescription>Fill out the form below and we'll get back to you to plan your perfect event.</CardDescription>
          </CardHeader>
          <CardContent>
            <BookingForm />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
