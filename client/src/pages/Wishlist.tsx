import { Navbar } from "@/components/layout/Navbar";
import { PropertyCard, type Property } from "@/components/property/PropertyCard";
import { Heart } from "lucide-react";
import prop1 from "@/assets/images/property-1.jpg";
import prop3 from "@/assets/images/property-3.jpg";

const WISHLISTED_PROPERTIES: Property[] = [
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
    isVerified: true,
    isWishlisted: true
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

export default function Wishlist() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-28 pb-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
              <Heart className="w-6 h-6 fill-secondary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">My Wishlist</h1>
              <p className="text-muted-foreground">Properties you've saved for later</p>
            </div>
          </div>

          {WISHLISTED_PROPERTIES.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {WISHLISTED_PROPERTIES.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-muted/30 rounded-3xl border border-dashed border-border">
              <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Your wishlist is empty</h3>
              <p className="text-muted-foreground mb-6">Save properties you like by clicking the heart icon.</p>
              <button className="bg-primary text-white px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors">
                Explore Properties
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
