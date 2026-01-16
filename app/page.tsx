import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 sm:pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/ambiance.jpeg"
            alt="MAKHANA Restaurant Ambiance"
            fill
            className="object-cover brightness-50"
            priority
            sizes="100vw"
          />
        </div>
        
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl w-full py-12 sm:py-20">
          <div className="mb-6 sm:mb-8">
            <Image
              src="/images/logo.jpeg"
              alt="MAKHANA Logo"
              width={300}
              height={300}
              className="mx-auto rounded-full shadow-2xl w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 object-cover"
            />
          </div>
          
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-4 sm:mb-6 px-2">
            MAKHANA
          </h1>
          
          <div className="ornament-divider"></div>
          
          <p className="text-lg sm:text-2xl md:text-3xl text-gold mb-3 sm:mb-4 font-serif italic px-4 leading-relaxed">
            Chook Na Jana Makhana Ka Khana
          </p>
          
          <p className="text-base sm:text-xl md:text-2xl text-white mb-6 sm:mb-8 px-4">
            Premium Indian Dining • Melbourne, Australia
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 max-w-md mx-auto sm:max-w-none">
            <Link 
              href="/menu"
              className="bg-gold hover:bg-gold-dark text-primary px-6 sm:px-8 py-3 sm:py-4 rounded-md text-base sm:text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 whitespace-nowrap"
            >
              View Menu
            </Link>
            <Link 
              href="/contact"
              className="bg-transparent border-2 border-gold hover:bg-gold hover:text-primary text-gold px-6 sm:px-8 py-3 sm:py-4 rounded-md text-base sm:text-lg font-semibold transition-all duration-300 hover:scale-105 whitespace-nowrap"
            >
              Reserve Table
            </Link>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-white to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="order-2 md:order-1">
              <Image
                src="/images/welcome.jpeg"
                alt="Padharo Mahre Desh - Welcome"
                width={600}
                height={800}
                className="rounded-lg shadow-2xl w-full h-auto"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            
            <div className="order-1 md:order-2">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primary mb-4 sm:mb-6 leading-tight">
                Padharo Mahre Desh
              </h2>
              <p className="text-lg sm:text-xl text-gold mb-4 sm:mb-6 italic">Welcome to Our Land</p>
              
              <div className="space-y-3 sm:space-y-4 text-gray-700 text-base sm:text-lg leading-relaxed">
                <p>
                  India, a land of remarkable diversity, is home to a vast tapestry of culinary traditions shaped by its regions, cultures, and history.
                </p>
                <p>
                  At MAKHANA, these distinct styles are brought to Melbourne with care and precision. The menu is thoughtfully crafted to honour the authentic culinary heritage of India, presenting time-honoured flavours with elegance and respect.
                </p>
                <p>
                  Experience the rich traditions of Indian cuisine, where every dish tells a story of culture, heritage, and passion.
                </p>
              </div>
              
              <Link 
                href="/chef"
                className="inline-block mt-6 sm:mt-8 bg-primary hover:bg-primary-light text-white px-6 sm:px-8 py-3 rounded-md font-semibold transition-all duration-300 hover:scale-105 text-sm sm:text-base"
              >
                Meet Our Chef
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-center text-gold mb-10 sm:mb-12 md:mb-16 px-4 leading-tight">
            The MAKHANA Experience
          </h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="text-center px-4">
              <div className="text-4xl sm:text-5xl mb-4">👑</div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-gold mb-3 sm:mb-4">Royal Heritage</h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Experience culinary traditions from India's royal kitchens, including the prestigious Taj Rambagh Palace and Jai Mahal Palace.
              </p>
            </div>
            
            <div className="text-center px-4">
              <div className="text-4xl sm:text-5xl mb-4">🔥</div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-gold mb-3 sm:mb-4">Authentic Flavours</h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Fresh, flavour-forward dishes that are deeply considered, honouring India's diverse culinary heritage with every bite.
              </p>
            </div>
            
            <div className="text-center px-4 sm:col-span-2 lg:col-span-1">
              <div className="text-4xl sm:text-5xl mb-4">✨</div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-gold mb-3 sm:mb-4">Elegant Ambiance</h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Dine in an atmosphere inspired by India's palatial architecture, with intricate details and warm hospitality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primary mb-4 sm:mb-6 px-4 leading-tight">
            Join Us for an Unforgettable Experience
          </h2>
          
          <p className="text-lg sm:text-xl text-gray-700 mb-6 sm:mb-8 italic px-4">
            "Prepared with reverence. Presented with honour."
          </p>
          
          <p className="text-base sm:text-lg text-gray-600 mb-8 sm:mb-12 px-4 leading-relaxed">
            Reserve your table today and embark on a culinary journey through India's rich traditions.
          </p>
          
          <Link 
            href="/contact"
            className="inline-block bg-gold hover:bg-gold-dark text-primary px-8 sm:px-12 py-3 sm:py-4 rounded-md text-base sm:text-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 mx-4"
          >
            Make a Reservation
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
