import Image from 'next/image';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: "Gallery - Visual Journey | MAKHANA",
  description: "Explore MAKHANA's stunning ambiance, exquisite dishes, and the artistry of Indian cuisine through our gallery.",
};

export default function GalleryPage() {
  const images = [
    { src: "/images/ambiance.jpeg", alt: "MAKHANA Restaurant Interior", title: "Royal Ambiance" },
    { src: "/images/chef.jpeg", alt: "Chef Nishant Bassi", title: "Chef Nishant Bassi" },
    { src: "/images/welcome.jpeg", alt: "Welcome to MAKHANA", title: "Padharo Mahre Desh" },
    { src: "/images/logo.jpeg", alt: "MAKHANA Logo", title: "Our Heritage" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-16 md:pb-20 bg-gradient-to-b from-primary to-primary-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-gold mb-4 sm:mb-6 px-4 leading-tight">
            Gallery
          </h1>
          <div className="ornament-divider"></div>
          <p className="text-base sm:text-xl text-white max-w-3xl mx-auto mt-4 sm:mt-6 px-4 leading-relaxed">
            A visual journey through MAKHANA's culinary artistry and elegant ambiance
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {images.map((image, index) => (
              <div key={index} className="group relative overflow-hidden rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="aspect-square relative">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                      <h3 className="text-xl sm:text-2xl font-serif font-bold text-gold leading-tight">
                        {image.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primary text-center mb-8 sm:mb-12 px-4 leading-tight">
            What Our Guests Say
          </h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-gold text-3xl sm:text-4xl mb-3 sm:mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-700 italic mb-3 sm:mb-4 text-sm sm:text-base leading-relaxed">
                "An absolutely exceptional dining experience. The flavors are authentic and the ambiance is simply stunning. Chef Nishant's expertise shines through every dish."
              </p>
              <p className="text-primary font-semibold text-sm sm:text-base">— Sarah M.</p>
            </div>
            
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-gold text-3xl sm:text-4xl mb-3 sm:mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-700 italic mb-3 sm:mb-4 text-sm sm:text-base leading-relaxed">
                "The best Indian restaurant in Melbourne! The attention to detail, from the royal heritage recipes to the elegant presentation, is outstanding."
              </p>
              <p className="text-primary font-semibold text-sm sm:text-base">— James K.</p>
            </div>
            
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 sm:col-span-2 lg:col-span-1">
              <div className="text-gold text-3xl sm:text-4xl mb-3 sm:mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-700 italic mb-3 sm:mb-4 text-sm sm:text-base leading-relaxed">
                "MAKHANA transports you to India with every bite. The royal heritage and Chef Nishant's mastery create an unforgettable experience."
              </p>
              <p className="text-primary font-semibold text-sm sm:text-base">— Priya S.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-gold mb-4 sm:mb-6 px-4 leading-tight">
            Experience MAKHANA
          </h2>
          
          <p className="text-base sm:text-xl mb-8 sm:mb-10 px-4 leading-relaxed">
            Book your table today and create your own memorable moments.
          </p>
          
          <a 
            href="/contact"
            className="inline-block bg-gold hover:bg-gold-dark text-primary px-8 sm:px-12 py-3 sm:py-4 rounded-md text-base sm:text-xl font-semibold transition-all duration-300 hover:scale-105 mx-4"
          >
            Make a Reservation
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
