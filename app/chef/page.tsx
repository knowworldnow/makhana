import Image from 'next/image';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: "Chef's Table - Chef Nishant Bassi | MAKHANA",
  description: "Meet Chef Nishant Bassi, who has had the rare honour of serving the Royal Family and cooking in India's most prestigious kitchens including Taj Rambagh Palace and Jai Mahal Palace.",
};

export default function ChefPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-16 md:pb-20 bg-gradient-to-b from-primary to-primary-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-gold mb-4 sm:mb-6 px-4 leading-tight">
            Chef's Table
          </h1>
          <div className="ornament-divider"></div>
        </div>
      </section>

      {/* Chef Profile Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <Image
                src="/images/chef.jpeg"
                alt="Chef Nishant Bassi"
                width={600}
                height={900}
                className="rounded-lg shadow-2xl w-full h-auto"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            
            <div className="space-y-4 sm:space-y-6">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primary mb-4 sm:mb-6 leading-tight">
                Chef Nishant Bassi
              </h2>
              
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                India, a land of remarkable diversity, is home to a vast tapestry of culinary traditions shaped by its regions, cultures, and history. At MAKHANA, these distinct styles are brought to Melbourne with care and precision. The menu is thoughtfully crafted to honour the authentic culinary heritage of India, presenting time-honoured flavours with elegance and respect.
              </p>
              
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                Chef Nishant Bassi approaches Indian cuisine through a refined and individual lens. Moving beyond conventional expression, he creates dishes that are fresh, flavour-forward, and deeply considered. This philosophy has shaped MAKHANA into a dining destination recognised for its originality, balance, and uncompromising quality.
              </p>
              
              <div className="bg-primary/5 p-4 sm:p-6 rounded-lg border-l-4 border-gold">
                <p className="text-lg sm:text-xl text-primary italic font-serif mb-2 leading-relaxed">
                  "Prepared with reverence. Presented with honour."
                </p>
                <p className="text-gold font-semibold text-sm sm:text-base">— Chef Nishant Bassi</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Royal Heritage Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primary text-center mb-8 sm:mb-12 px-4 leading-tight">
            A Legacy of Excellence
          </h2>
          
          <div className="bg-white rounded-lg shadow-xl p-6 sm:p-8 md:p-12">
            <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-gray-700 leading-relaxed">
              <p>
                Chef Nishant has had the rare honour of serving the Royal Family, cooking for the royals for over a year. His distinguished career includes work in some of India's most prestigious and historically significant kitchens.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 my-6 sm:my-8">
                <div className="bg-primary/5 p-5 sm:p-6 rounded-lg">
                  <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🏰</div>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-primary mb-2 sm:mb-3 leading-tight">Taj Rambagh Palace</h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    Voted the world's best hotel, where Chef Nishant mastered the art of royal Indian cuisine with impeccable precision.
                  </p>
                </div>
                
                <div className="bg-primary/5 p-5 sm:p-6 rounded-lg">
                  <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">👑</div>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-primary mb-2 sm:mb-3 leading-tight">Jai Mahal Palace</h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    The official residence of the King of Jaipur, Rajasthan, where tradition and excellence meet.
                  </p>
                </div>
              </div>
              
              <p>
                He has also served at India's first luxury resort, The Oberoi Rajvilas, along with other royal residences. This legacy of excellence continues at MAKHANA, where every dish is prepared with devotion, precision, and genuine love for the food being served.
              </p>
              
              <p className="text-lg sm:text-xl text-primary font-semibold italic text-center pt-4 sm:pt-6 leading-relaxed">
                At MAKHANA, every dish tells a story of heritage, passion, and culinary mastery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-12 sm:py-16 md:py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-gold mb-4 sm:mb-6 px-4 leading-tight">
            Experience Chef Nishant's Culinary Artistry
          </h2>
          
          <p className="text-base sm:text-xl mb-8 sm:mb-10 px-4 leading-relaxed">
            Book your table today and taste the difference that royal heritage and passion make.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 max-w-md mx-auto sm:max-w-none">
            <a 
              href="/menu"
              className="bg-gold hover:bg-gold-dark text-primary px-6 sm:px-8 py-3 sm:py-4 rounded-md text-base sm:text-lg font-semibold transition-all duration-300 hover:scale-105 whitespace-nowrap"
            >
              View Menu
            </a>
            <a 
              href="/contact"
              className="bg-transparent border-2 border-gold hover:bg-gold hover:text-primary text-gold px-6 sm:px-8 py-3 sm:py-4 rounded-md text-base sm:text-lg font-semibold transition-all duration-300 hover:scale-105 whitespace-nowrap"
            >
              Reserve Table
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
