import { Search, MapPin, Home } from "lucide-react";
import heroBg from "@/assets/images/hero-bg.png";

export function Hero() {
  return (
    <div className="relative min-h-[600px] flex items-center justify-center pt-20 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img src={heroBg} alt="Bhiwandi Rentals" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-secondary/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Floating abstract shapes */}
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-secondary/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-accent/30 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-in slide-in-from-bottom-8 duration-700">
          Find Your Perfect Rental <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-white">in Bhiwandi</span>
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto animate-in slide-in-from-bottom-8 duration-700 delay-150">
          Discover premium apartments, independent houses, and commercial spaces with ease.
        </p>

        {/* Search Bar Embedded */}
        <div className="max-w-4xl mx-auto glass-card rounded-full p-2 flex flex-col md:flex-row items-center gap-2 animate-in slide-in-from-bottom-8 duration-700 delay-300">
          <div className="flex-1 flex items-center w-full bg-white/50 rounded-full px-4 py-3 md:py-0 md:h-14">
            <MapPin className="w-5 h-5 text-primary mr-3" />
            <input 
              type="text" 
              placeholder="Search by area (e.g. Kalher, Kamatghar)" 
              className="bg-transparent border-none outline-none w-full text-foreground placeholder:text-foreground/60 focus:ring-0"
            />
          </div>
          <div className="flex-1 flex items-center w-full bg-white/50 rounded-full px-4 py-3 md:py-0 md:h-14 mt-2 md:mt-0">
            <Home className="w-5 h-5 text-primary mr-3" />
            <select className="bg-transparent border-none outline-none w-full text-foreground focus:ring-0 appearance-none">
              <option value="">Property Type</option>
              <option value="1bhk">1 BHK</option>
              <option value="2bhk">2 BHK</option>
              <option value="3bhk">3 BHK</option>
              <option value="shop">Shop</option>
            </select>
          </div>
          <button className="w-full md:w-auto bg-gradient-premium text-white px-8 py-3 md:h-14 rounded-full font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95 flex items-center justify-center gap-2 mt-2 md:mt-0">
            <Search className="w-5 h-5" />
            Search
          </button>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 animate-in fade-in duration-1000 delay-500">
          <button className="bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm px-6 py-3 rounded-full font-medium transition-all">
            Explore Rentals
          </button>
          <button className="bg-white text-primary hover:bg-accent px-6 py-3 rounded-full font-medium transition-all shadow-lg">
            List Your Property
          </button>
        </div>
      </div>
    </div>
  );
}
