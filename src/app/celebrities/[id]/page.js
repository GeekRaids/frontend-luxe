import Image from "next/image";
import { notFound } from "next/navigation";
import { Star, MapPin, CalendarCheck, CheckCircle2 } from "lucide-react";
import { celebrities } from "@/lib/data";
import BookingForm from "@/components/BookingForm";

export async function generateMetadata({ params }) {
  const p = await params;
  const celebrity = celebrities.find((c) => c.id === p.id);
  if (!celebrity) return { title: "Not Found" };
  return { title: `${celebrity.name} | Luxe Booking` };
}

export default async function CelebrityProfilePage({ params }) {
  const p = await params;
  const celebrity = celebrities.find((c) => c.id === p.id);

  if (!celebrity) {
    notFound();
  }

  return (
    <div className="flex-1 max-w-7xl mx-auto w-full px-6 py-12 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left Column: Details */}
        <div className="space-y-8">
          <div className="relative w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden border border-card-border shadow-2xl box-glow">
            <Image 
              src={celebrity.image}
              alt={celebrity.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          <div>
            <p className="text-primary font-bold tracking-widest uppercase mb-2">{celebrity.category}</p>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{celebrity.name}</h1>
            
            <div className="flex items-center gap-6 text-sm mb-6 pb-6 border-b border-card-border">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-accent fill-current" />
                <span className="font-bold text-lg">{celebrity.rating}</span>
                <span className="text-muted">({celebrity.reviews} reviews)</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-500 rounded-full text-xs">
                <CheckCircle2 className="w-4 h-4" />
                <span className="font-medium">Verified Celebrity</span>
              </div>
            </div>

            <h3 className="text-2xl font-bold mb-4">About</h3>
            <p className="text-muted leading-relaxed text-lg mb-8">
              {celebrity.description}
            </p>

            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-card-border">
              <div>
                <span className="text-muted block mb-1">Fanclub Tier Access</span>
                <span className="text-3xl font-bold text-accent">{celebrity.tier ? celebrity.tier : "Silver"}</span>
              </div>
              <div>
                <span className="text-muted block mb-1">Response Time</span>
                <span className="text-xl font-medium text-foreground">Within 24h</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Booking Form */}
        <div className="lg:pl-8 lg:sticky lg:top-32 h-fit">
          <BookingForm celebrity={celebrity} />
        </div>
      </div>
    </div>
  );
}
