import { Crown, HeartHandshake, Shield, Globe2 } from "lucide-react";

export const metadata = {
  title: "About Us | Luxe VIP",
};

export default function AboutPage() {
  return (
    <div className="flex-1 py-16 px-4 sm:px-6 md:px-10 relative overflow-hidden flex flex-col items-center">
       <div className="absolute top-0 right-0 w-2/3 h-[500px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
       <div className="absolute bottom-0 left-0 w-1/2 h-[400px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

       <div className="container mx-auto max-w-4xl relative z-10 text-center">
         <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary mb-8">
            <Crown className="w-4 h-4" />
            <span className="text-sm font-bold tracking-widest uppercase">The Luxe Standard</span>
         </div>
         
         <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">About Us</h1>
         
         <div className="prose prose-invert max-w-none text-muted text-lg md:text-xl leading-relaxed text-center space-y-8">
           <p className="font-medium text-foreground">
             We are a premium global fanclub platform designed to connect dedicated fans with their favorite celebrities through exclusive, members-only experiences.
           </p>
           
           <p>
             Our mission is to redefine celebrity access by offering curated opportunities such as private events, VIP meet & greets, luxury experiences, and personalized interactions in a secure and premium environment.
           </p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16 text-left">
           <div className="bg-card border border-card-border p-8 rounded-3xl shadow-lg">
             <HeartHandshake className="w-8 h-8 text-primary mb-4" />
             <h3 className="text-xl font-bold mb-2">Authentic Connections</h3>
             <p className="text-muted text-sm leading-relaxed">Fostering deep, meaningful interactions that bridge the gap between icons and their truest supporters.</p>
           </div>
           
           <div className="bg-card border border-card-border p-8 rounded-3xl shadow-lg box-glow">
             <Crown className="w-8 h-8 text-accent mb-4" />
             <h3 className="text-xl font-bold mb-2">High-End Experiences</h3>
             <p className="text-muted text-sm leading-relaxed">From 5-minute virtual private sessions to physical backstage greenroom access at global venues.</p>
           </div>

           <div className="bg-card border border-card-border p-8 rounded-3xl shadow-lg">
             <Shield className="w-8 h-8 text-primary mb-4" />
             <h3 className="text-xl font-bold mb-2">Member Exclusivity</h3>
             <p className="text-muted text-sm leading-relaxed">Strict identity adherence and privacy barriers ensure the highest safety protocol for our celebrities.</p>
           </div>
           
           <div className="bg-card border border-card-border p-8 rounded-3xl shadow-lg">
             <Globe2 className="w-8 h-8 text-primary mb-4" />
             <h3 className="text-xl font-bold mb-2">Global Accessibility</h3>
             <p className="text-muted text-sm leading-relaxed">A global logistics dispatch network ensuring luxury perks and charity contributions reach their destinations globally.</p>
           </div>
         </div>

         <div className="mt-24 pt-16 border-t border-card-border w-full flex justify-center">
            <h2 className="text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-muted via-foreground to-muted">
              We are more than a platform — we are a gateway to unforgettable moments.
            </h2>
         </div>
       </div>
    </div>
  );
}
