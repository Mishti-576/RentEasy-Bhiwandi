import { Link } from "wouter";
import { Heart, User, PlusCircle, Search } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/20">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/">
          <a className="text-2xl font-bold font-display text-gradient flex items-center gap-2">
            <span className="bg-primary text-white w-8 h-8 rounded-lg flex items-center justify-center text-lg">R</span>
            RentEasy
          </a>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <Link href="/"><a className="text-foreground/80 hover:text-primary transition-colors font-medium">Home</a></Link>
          <Link href="/wishlist"><a className="text-foreground/80 hover:text-primary transition-colors font-medium flex items-center gap-2"><Heart className="w-4 h-4" /> Wishlist</a></Link>
          <Link href="/analytics"><a className="text-foreground/80 hover:text-primary transition-colors font-medium">Analytics</a></Link>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden md:flex items-center gap-2 text-primary font-medium hover:bg-primary/5 px-4 py-2 rounded-full transition-colors">
            <PlusCircle className="w-5 h-5" />
            List Property
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary p-[2px] cursor-pointer hover:scale-105 transition-transform">
            <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
