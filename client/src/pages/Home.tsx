import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/home/Hero";
import { AreaFilters } from "@/components/home/AreaFilters";
import { PropertyCard, type Property } from "@/components/property/PropertyCard";
import { CompareModal } from "@/components/property/CompareModal";
import { Sparkles, Layers } from "lucide-react";
import { useState } from "react";
import prop1 from "@/assets/images/property-1.jpg";
import prop2 from "@/assets/images/property-2.jpg";
import prop3 from "@/assets/images/property-3.jpg";
import prop4 from "@/assets/images/property-4.jpg";

const FEATURED_PROPERTIES: Property[] = [
  {
    id: "1",
    title: "Luxury 2BHK with City View",
    area: "Kalher",
    rent: 15000,
    bhk: "2 BHK",
    image: prop1,
    hasBalcony: true,
    water247: true,
    isAvailable: true,
    isVerified: true
  },
  {
    id: "2",
    title: "Modern 1BHK near Station",
    area: "Bhiwandi Station",
    rent: 9500,
    bhk: "1 BHK",
    image: prop2,
    hasBalcony: false,
    water247: true,
    isAvailable: false,
    isVerified: true
  },
  {
    id: "3",
    title: "Spacious 3BHK Family Home",
    area: "Anjurphata",
    rent: 22000,
    bhk: "3 BHK",
    image: prop3,
    hasBalcony: true,
    water247: true,
    isAvailable: true,
    isVerified: false,
    isWishlisted: true
  }
];

const RECOMMENDED_PROPERTIES: Property[] = [
  {
    id: "4",
    title: "Premium 2BHK Fully Furnished",
    area: "Dhamankar Naka",
    rent: 18000,
    bhk: "2 BHK",
    image: prop4,
    hasBalcony: true,
    water247: true,
    isAvailable: true,
    isVerified: true
  },
  {
    id: "1",
    title: "Luxury 2BHK with City View",
    area: "Kalher",
    rent: 15000,
    bhk: "2 BHK",
    image: prop1,
    hasBalcony: true,
    water247: true,
    isAvailable: true,
    isVerified: true
  }
];

export default function Home() {
  const [compareList, setCompareList] = useState<Property[]>([]);
  const [showCompare, setShowCompare] = useState(false);

  const toggleCompare = (property: Property) => {
    setCompareList(prev => {
      const isAlreadyAdded = prev.some(p => p.id === property.id);
      if (isAlreadyAdded) {
        return prev.filter(p => p.id !== property.id);
      }
      if (prev.length >= 2) {
        return [prev[1], property]; // Keep the last one and add new
      }
      return [...prev, property];
    });
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      
      <main>
        <Hero />
        <AreaFilters />
        
        {/* Recommended For You */}
        <section className="py-16 bg-gradient-to-b from-transparent to-muted/20">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                <Sparkles className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-1">Recommended For You</h2>
                <p className="text-muted-foreground">Based on your preferences and search history</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {RECOMMENDED_PROPERTIES.map((property) => (
                <PropertyCard 
                  key={`rec-${property.id}`} 
                  property={property} 
                  onCompare={toggleCompare}
                  isCompared={compareList.some(p => p.id === property.id)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Featured Properties */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="text-3xl font-bold mb-2">Featured Properties</h2>
                <p className="text-muted-foreground">Handpicked rentals available right now</p>
              </div>
              <button className="text-primary font-medium hover:underline hidden md:block">
                View all properties &rarr;
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {FEATURED_PROPERTIES.map((property) => (
                <PropertyCard 
                  key={`feat-${property.id}`} 
                  property={property}
                  onCompare={toggleCompare}
                  isCompared={compareList.some(p => p.id === property.id)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 container mx-auto px-4">
          <div className="glass-card rounded-3xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-secondary/90 z-0" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl z-0" />
            
            <div className="relative z-10 p-10 md:p-16 flex flex-col md:flex-row items-center justify-between text-white text-center md:text-left gap-8">
              <div className="max-w-xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Own a property in Bhiwandi?</h2>
                <p className="text-white/80 text-lg">List it on RentEasy and reach thousands of verified tenants looking for homes in your area.</p>
              </div>
              <button className="bg-white text-primary hover:bg-accent px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-xl active:scale-95 whitespace-nowrap">
                Post Property Free
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Compare Action Bar */}
      {compareList.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 animate-in slide-in-from-bottom-10">
          <div className="glass-card rounded-full p-2 flex items-center shadow-2xl shadow-primary/20 border-primary/20">
            <div className="px-6 py-2 flex items-center gap-4">
              <Layers className="w-5 h-5 text-primary" />
              <div className="flex flex-col">
                <span className="text-sm font-bold">{compareList.length} properties selected</span>
                <span className="text-xs text-muted-foreground">Select up to 2</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setCompareList([])}
                className="px-4 py-2 rounded-full text-sm font-medium hover:bg-muted transition-colors"
              >
                Clear
              </button>
              <button 
                onClick={() => setShowCompare(true)}
                className="bg-primary text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors shadow-md flex items-center gap-2"
              >
                Compare Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Compare Modal */}
      {showCompare && (
        <CompareModal 
          properties={compareList} 
          onClose={() => setShowCompare(false)} 
          onRemove={(id) => setCompareList(prev => prev.filter(p => p.id !== id))}
        />
      )}

      <footer className="bg-foreground text-background py-12 border-t border-white/10 mt-10">
        <div className="container mx-auto px-4 text-center">
          <div className="text-2xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary mb-4 flex items-center justify-center gap-2">
            <span className="bg-primary text-white w-8 h-8 rounded-lg flex items-center justify-center text-lg">R</span>
            RentEasy
          </div>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">The most premium and reliable rental platform in Bhiwandi.</p>
          <p className="text-sm text-muted-foreground/60">&copy; 2026 RentEasy Bhiwandi. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
