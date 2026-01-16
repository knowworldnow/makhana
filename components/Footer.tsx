import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-primary text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* About */}
          <div className="col-span-1 sm:col-span-2">
            <h3 className="text-2xl sm:text-3xl font-serif text-gold mb-4">MAKHANA</h3>
            <p className="text-gray-300 mb-4 text-sm sm:text-base leading-relaxed">
              Premium Indian dining in Melbourne, Australia. Experience authentic flavors prepared with reverence and presented with honour.
            </p>
            <p className="text-gold italic text-sm sm:text-base">Chook Na Jana Makhana Ka Khana</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg sm:text-xl font-serif text-gold mb-4">Quick Links</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link href="/" className="text-gray-300 hover:text-gold transition-colors text-sm sm:text-base inline-block">Home</Link>
              </li>
              <li>
                <Link href="/chef" className="text-gray-300 hover:text-gold transition-colors text-sm sm:text-base inline-block">Chef's Table</Link>
              </li>
              <li>
                <Link href="/menu" className="text-gray-300 hover:text-gold transition-colors text-sm sm:text-base inline-block">Menu</Link>
              </li>
              <li>
                <Link href="/gallery" className="text-gray-300 hover:text-gold transition-colors text-sm sm:text-base inline-block">Gallery</Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-gold transition-colors text-sm sm:text-base inline-block">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg sm:text-xl font-serif text-gold mb-4">Contact</h4>
            <ul className="space-y-2 sm:space-y-3 text-gray-300 text-sm sm:text-base">
              <li className="flex items-start gap-2">
                <span className="flex-shrink-0">📍</span>
                <span>Melbourne, Australia</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="flex-shrink-0">📞</span>
                <span className="break-all">+61 (0) XXX XXX XXX</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="flex-shrink-0">✉️</span>
                <span className="break-all">info@makhana.com.au</span>
              </li>
              <li className="pt-2">
                <div className="flex gap-4 flex-wrap">
                  <a href="#" className="hover:text-gold transition-colors">Facebook</a>
                  <a href="#" className="hover:text-gold transition-colors">Instagram</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gold/30 mt-8 sm:mt-12 pt-6 sm:pt-8 text-center text-gray-400">
          <p className="text-xs sm:text-sm">&copy; {new Date().getFullYear()} MAKHANA Indian Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
