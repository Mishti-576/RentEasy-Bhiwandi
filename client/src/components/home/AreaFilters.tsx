import { Map, MapPin, Building, Train, Factory, Briefcase, Landmark } from "lucide-react";

const areas = [
  { name: "Kalher", icon: Building, properties: 120 },
  { name: "Dhamankar Naka", icon: MapPin, properties: 85 },
  { name: "Bhiwandi Station", icon: Train, properties: 210 },
  { name: "Anjurphata", icon: Map, properties: 150 },
  { name: "Kamatghar", icon: Briefcase, properties: 95 },
  { name: "Padmanagar", icon: Landmark, properties: 60 },
];

export function AreaFilters() {
  return (
    <section className="py-16 container mx-auto px-4">
      <div className="flex items-end justify-between mb-10">
        <div>
          <h2 className="text-3xl font-bold mb-2">Explore Top Areas</h2>
          <p className="text-muted-foreground">Find properties in Bhiwandi's most popular neighborhoods</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {areas.map((area, index) => {
          const Icon = area.icon;
          return (
            <button 
              key={index}
              className="group glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-300 hover:-translate-y-2 hover:bg-gradient-to-br hover:from-primary/10 hover:to-secondary/5 border border-white hover:border-primary/30 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors group-hover:scale-110 duration-300">
                <Icon className="w-6 h-6 text-primary group-hover:text-secondary transition-colors" />
              </div>
              
              <h3 className="font-semibold text-sm md:text-base mb-1 group-hover:text-primary transition-colors">{area.name}</h3>
              <p className="text-xs text-muted-foreground">{area.properties} properties</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
