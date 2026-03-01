import { X, Check, Minus } from "lucide-react";
import type { Property } from "./PropertyCard";

interface CompareModalProps {
  properties: Property[];
  onClose: () => void;
  onRemove: (id: string) => void;
}

export function CompareModal({ properties, onClose, onRemove }: CompareModalProps) {
  if (properties.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-background w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
        <div className="p-6 border-b border-border flex items-center justify-between bg-muted/30">
          <h2 className="text-2xl font-bold">Compare Properties</h2>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white hover:bg-muted flex items-center justify-center text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-3 gap-6">
            {/* Headers */}
            <div className="space-y-6 pt-48">
              <div className="h-12 flex items-center font-semibold text-muted-foreground">Rent</div>
              <div className="h-12 flex items-center font-semibold text-muted-foreground">Area</div>
              <div className="h-12 flex items-center font-semibold text-muted-foreground">Configuration</div>
              <div className="h-12 flex items-center font-semibold text-muted-foreground">Balcony</div>
              <div className="h-12 flex items-center font-semibold text-muted-foreground">24/7 Water</div>
              <div className="h-12 flex items-center font-semibold text-muted-foreground">Status</div>
              <div className="h-12 flex items-center font-semibold text-muted-foreground">Owner</div>
            </div>

            {/* Properties */}
            {properties.map(property => (
              <div key={property.id} className="relative">
                <button 
                  onClick={() => onRemove(property.id)}
                  className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-destructive text-white flex items-center justify-center shadow-lg hover:bg-red-600 transition-colors z-10"
                >
                  <X className="w-4 h-4" />
                </button>
                
                <div className="mb-6 rounded-2xl overflow-hidden border border-border">
                  <img src={property.image} alt={property.title} className="w-full h-32 object-cover" />
                  <div className="p-3 bg-muted/30">
                    <h3 className="font-bold text-sm line-clamp-2">{property.title}</h3>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="h-12 flex items-center text-lg font-bold text-primary">₹{property.rent.toLocaleString()}</div>
                  <div className="h-12 flex items-center">{property.area}</div>
                  <div className="h-12 flex items-center">
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-lg text-sm font-medium">{property.bhk}</span>
                  </div>
                  <div className="h-12 flex items-center">
                    {property.hasBalcony ? <Check className="w-5 h-5 text-green-500" /> : <Minus className="w-5 h-5 text-muted-foreground" />}
                  </div>
                  <div className="h-12 flex items-center">
                    {property.water247 ? <Check className="w-5 h-5 text-green-500" /> : <Minus className="w-5 h-5 text-muted-foreground" />}
                  </div>
                  <div className="h-12 flex items-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${property.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {property.isAvailable ? 'Available' : 'Rented'}
                    </span>
                  </div>
                  <div className="h-12 flex items-center">
                    {property.isVerified ? (
                      <span className="flex items-center gap-1 text-blue-600 font-medium text-sm">
                        <Check className="w-4 h-4" /> Verified
                      </span>
                    ) : (
                      <span className="text-muted-foreground text-sm">Unverified</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {/* Empty Slot */}
            {properties.length < 2 && (
              <div className="border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center text-muted-foreground p-6 min-h-[400px]">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                  <X className="w-8 h-8 rotate-45" />
                </div>
                <p className="text-center font-medium">Add another property to compare</p>
              </div>
            )}
          </div>
        </div>
        
        {properties.length > 0 && (
          <div className="p-6 border-t border-border bg-muted/30 flex justify-end gap-4">
            <button 
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl font-medium border border-border hover:bg-muted transition-colors"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
