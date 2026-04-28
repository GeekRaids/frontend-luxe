import VIPCardGenerator from "@/components/VIPCardGenerator";

export const metadata = {
  title: "VIP Fan Card | Luxe Booking",
};

export default function FanCardPage() {
  return (
    <div className="flex-1 py-12 px-6 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-accent/5 blur-[120px] rounded-full pointer-events-none z-0" />
      
      <div className="container mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-accent to-white bg-clip-text text-transparent">
            Digital Identity
          </h1>
          <p className="text-xl text-muted">
            Generate your exclusive VIP Fan Card to unlock priority access to reservations, meet & greets, and backstage lotteries.
          </p>
        </div>

        <VIPCardGenerator />
      </div>
    </div>
  );
}
