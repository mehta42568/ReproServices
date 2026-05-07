import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card-bg border-t border-card-border mt-16 py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-8">
          
          <div>
            <h3 className="text-lg font-bold text-gradient mb-4">Repro Services</h3>
            <p className="text-foreground/80 text-sm leading-relaxed">
              High-Quality Printing Solutions in Patna. Branding, Printing, and Advertising tailored for your success.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-foreground/80 hover:text-primary transition text-sm">Home</Link></li>
              <li><Link href="/about" className="text-foreground/80 hover:text-primary transition text-sm">About Us</Link></li>
              <li><Link href="/book" className="text-foreground/80 hover:text-primary transition text-sm">Book Order</Link></li>
              <li><Link href="/track" className="text-foreground/80 hover:text-primary transition text-sm">Track Order</Link></li>
              <li><Link href="/admin" className="text-foreground/80 hover:text-primary transition text-sm">Admin Login</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary flex-shrink-0 mt-1" />
                <span className="text-foreground/80 text-sm">Patna, Bihar, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary flex-shrink-0" />
                <span className="text-foreground/80 text-sm">+91 93087 62244</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary flex-shrink-0" />
                <span className="text-foreground/80 text-sm">contact@reproservices.in</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="pt-8 border-t border-card-border text-center text-foreground/60 text-sm">
          <p>&copy; {new Date().getFullYear()} Repro Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
