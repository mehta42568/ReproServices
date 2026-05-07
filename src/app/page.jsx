import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { ArrowRight, Star, Truck, ShieldCheck, Printer } from 'lucide-react';

export default function Home() {
  return (
    <>
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="min-h-[80vh] flex items-center justify-center relative overflow-hidden py-12 md:py-0">
          {/* Background decoration */}
          <div className="absolute top-[-10%] right-[-5%] w-96 h-96 md:w-[500px] md:h-[500px] bg-primary blur-3xl opacity-15 rounded-full -z-10"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-72 h-72 md:w-[400px] md:h-[400px] bg-secondary blur-3xl opacity-15 rounded-full -z-10"></div>

          <div className="container mx-auto px-4 text-center max-w-3xl animate-fade-in">
            <div className="inline-block px-4 py-2 bg-card-bg border border-card-border rounded-full mb-6 font-semibold text-primary text-sm md:text-base">
              Branding | Printing | Advertising
            </div>
            
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              High-Quality <span className="text-gradient">Printing Solutions</span> in Patna
            </h1>
            
            <p className="text-lg md:text-xl opacity-80 mb-8">
              We serve businesses, students, and organizations with fast, reliable, and affordable services. Your vision, printed to perfection.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
              <Link href="/book" className="btn btn-primary px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold text-center flex items-center justify-center gap-2">
                Book Order <ArrowRight size={20} />
              </Link>
              <Link href="/track" className="btn btn-outline px-6 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition font-semibold text-center">
                Track Order
              </Link>
              <Link href="/pay" className="btn glass px-6 py-3 bg-card-bg border border-card-border rounded-lg hover:bg-primary/5 transition font-semibold text-center">
                Pay Now
              </Link>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="container mx-auto px-4 py-16 md:py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-3">Our Services</h2>
            <p className="text-foreground/80">Everything you need under one roof</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { id: 'printing', title: 'Printing', desc: 'High-quality document and bulk printing.', icon: Printer },
              { id: 'packaging', title: 'Packaging', desc: 'Custom boxes, labels, and product packaging.', icon: Truck },
              { id: 'marketing', title: 'Marketing Prints', desc: 'Flyers, brochures, and promotional materials.', icon: Star },
              { id: 'signboards', title: 'Sign Boards', desc: 'Eye-catching glow signs and flex banners.', icon: ShieldCheck }
            ].map((service) => (
              <div key={service.id} className="bg-card-bg border border-card-border rounded-lg p-6 hover:shadow-lg transition cursor-pointer">
                <service.icon size={40} className="text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-foreground/80 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Reviews Section */}
        <section className="bg-card-bg border-t border-b border-card-border py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-2">What Our Customers Say</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { id: 'rahul', name: 'Rahul K.', text: '"Best printing service in Patna. Highly recommended!"', rating: 5 },
                { id: 'priya', name: 'Priya S.', text: '"Fast delivery and great quality. The colors popped perfectly."', rating: 5 },
                { id: 'amit', name: 'Amit D.', text: '"Affordable prices for bulk printing. Very professional team."', rating: 4 }
              ].map((review) => (
                <div key={review.id} className="bg-background border border-card-border rounded-lg p-6">
                  <div className="flex gap-1 mb-4 text-yellow-500">
                    {Array.from({ length: review.rating }).map((_, j) => <Star key={`${review.id}-star-${j}`} size={20} fill="currentColor" />)}
                  </div>
                  <p className="text-lg italic mb-4">{review.text}</p>
                  <p className="font-semibold text-primary">- {review.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
