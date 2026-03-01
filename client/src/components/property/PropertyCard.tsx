import { Heart, MapPin, Droplets, Sun, Home, ShieldCheck } from "lucide-react";
import { useState } from "react";

export interface Property {
  id: string;
  title: string;
  area: string;
  rent: number;
  bhk: string;
  image: string;
  hasBalcony: boolean;
  water247: boolean;
  isAvailable: boolean;
  isVerified: boolean;
  isWishlisted?: boolean;
}

interface PropertyCardProps {
  property: Property;
  onCompare?: (property: Property) => void;
  isCompared?: boolean;
}

export function PropertyCard({ property, onCompare, isCompared }: PropertyCardProps) {
  const [wishlisted, setWishlisted] = useState(property.isWishlisted || false);

  return (
    <div className="group bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-premium transition-all duration-300 flex flex-col">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={property.image} 
          alt={property.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Soft gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <div className={`px-3 py-1 rounded-full text-xs font-semibold shadow-sm backdrop-blur-md ${
            property.isAvailable 
              ? "bg-green-500/90 text-white" 
              : "bg-red-500/90 text-white"
          }`}>
            {property.isAvailable ? "Available" : "Rented Out"}
          </div>
          {property.isVerified && (
            <div className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/90 text-white flex items-center gap-1 backdrop-blur-md shadow-sm">
              <ShieldCheck className="w-3 h-3" /> Verified
            </div>
          )}
        </div>

        {/* Wishlist Button */}
        <button 
          onClick={() => setWishlisted(!wishlisted)}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-gray-500 hover:text-secondary hover:bg-white transition-all shadow-sm z-10"
        >
          <Heart className={`w-5 h-5 ${wishlisted ? "fill-secondary text-secondary" : ""}`} />
        </button>

        {/* Rent Badge (Bottom Left) */}
        <div className="absolute bottom-4 left-4">
          <div className="bg-white/95 backdrop-blur-md px-4 py-2 rounded-xl shadow-lg border border-white/50">
            <span className="text-xl font-bold text-primary">₹ {property.rent.toLocaleString()}</span>
            <span className="text-xs text-muted-foreground font-medium"> / month</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-bold text-lg leading-tight mb-1 group-hover:text-primary transition-colors line-clamp-1">{property.title}</h3>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> {property.area}
            </p>
          </div>
        </div>

        {/* Features Row */}
        <div className="flex items-center gap-3 mt-4 mb-5 pt-4 border-t border-border/50">
          <div className="flex items-center gap-1.5 bg-primary/5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-primary">
            <Home className="w-4 h-4" />
            {property.bhk}
          </div>
          {property.hasBalcony && (
            <div className="flex items-center gap-1.5 bg-secondary/5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-secondary" title="Balcony">
              <Sun className="w-4 h-4" />
              Balcony
            </div>
          )}
          {property.water247 && (
            <div className="flex items-center gap-1.5 bg-blue-500/5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-blue-600" title="24/7 Water">
              <Droplets className="w-4 h-4" />
              24/7 Water
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-auto flex gap-2">
          <button className="flex-1 bg-primary text-white py-2.5 rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-sm">
            View Details
          </button>
          {onCompare && (
            <button 
              onClick={() => onCompare(property)}
              className={`px-4 py-2.5 rounded-xl font-medium border transition-colors ${
                isCompared 
                  ? "bg-secondary text-white border-secondary" 
                  : "bg-transparent text-foreground border-border hover:border-primary hover:text-primary"
              }`}
            >
              {isCompared ? "Added" : "Compare"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
