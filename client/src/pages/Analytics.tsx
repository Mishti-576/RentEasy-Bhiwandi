import { Navbar } from "@/components/layout/Navbar";
import { TrendingUp, TrendingDown, Building, IndianRupee, MapPin } from "lucide-react";

export default function Analytics() {
  // Mock data for analytics
  const averageRent = 12500;
  const mostExpensive = { area: "Kalher", rent: 18000 };
  const mostAffordable = { area: "Padmanagar", rent: 8500 };
  const totalProperties = 720;

  const rentByArea = [
    { area: "Kalher", rent: 15500, percentage: 85 },
    { area: "Anjurphata", rent: 14000, percentage: 75 },
    { area: "Kamatghar", rent: 12000, percentage: 60 },
    { area: "Bhiwandi Station", rent: 10500, percentage: 50 },
    { area: "Dhamankar Naka", rent: 9500, percentage: 40 },
    { area: "Padmanagar", rent: 8500, percentage: 30 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-28 pb-16">
        <div className="container mx-auto px-4">
          <div className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-3 font-display">Market Insights – Bhiwandi</h1>
            <p className="text-muted-foreground text-lg">Real-time rental market trends and data.</p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/10 rounded-full blur-xl group-hover:bg-primary/20 transition-all" />
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-muted-foreground font-medium">Average Rent</h3>
                <div className="p-2 bg-primary/10 text-primary rounded-lg">
                  <IndianRupee className="w-5 h-5" />
                </div>
              </div>
              <p className="text-3xl font-bold text-foreground">₹{averageRent.toLocaleString()}</p>
              <p className="text-sm text-green-500 mt-2 flex items-center gap-1">
                <TrendingUp className="w-4 h-4" /> +5.2% from last year
              </p>
            </div>

            <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-red-500/10 rounded-full blur-xl group-hover:bg-red-500/20 transition-all" />
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-muted-foreground font-medium">Most Expensive</h3>
                <div className="p-2 bg-red-500/10 text-red-500 rounded-lg">
                  <TrendingUp className="w-5 h-5" />
                </div>
              </div>
              <p className="text-3xl font-bold text-foreground">{mostExpensive.area}</p>
              <p className="text-sm text-muted-foreground mt-2">Avg. ₹{mostExpensive.rent.toLocaleString()}/mo</p>
            </div>

            <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-green-500/10 rounded-full blur-xl group-hover:bg-green-500/20 transition-all" />
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-muted-foreground font-medium">Most Affordable</h3>
                <div className="p-2 bg-green-500/10 text-green-500 rounded-lg">
                  <TrendingDown className="w-5 h-5" />
                </div>
              </div>
              <p className="text-3xl font-bold text-foreground">{mostAffordable.area}</p>
              <p className="text-sm text-muted-foreground mt-2">Avg. ₹{mostAffordable.rent.toLocaleString()}/mo</p>
            </div>

            <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-secondary/10 rounded-full blur-xl group-hover:bg-secondary/20 transition-all" />
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-muted-foreground font-medium">Total Properties</h3>
                <div className="p-2 bg-secondary/10 text-secondary rounded-lg">
                  <Building className="w-5 h-5" />
                </div>
              </div>
              <p className="text-3xl font-bold text-foreground">{totalProperties}</p>
              <p className="text-sm text-muted-foreground mt-2">Active listings across areas</p>
            </div>
          </div>

          {/* Bar Chart Section */}
          <div className="glass-card p-8 rounded-3xl">
            <h2 className="text-2xl font-bold mb-8">Average Rent by Area</h2>
            
            <div className="space-y-6">
              {rentByArea.map((data, idx) => (
                <div key={idx} className="relative">
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" /> {data.area}
                    </span>
                    <span>₹{data.rent.toLocaleString()}</span>
                  </div>
                  <div className="h-4 w-full bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-primary to-secondary rounded-full relative"
                      style={{ width: `${data.percentage}%` }}
                    >
                      <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite]" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
