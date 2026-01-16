import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary to-primary-light px-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-6xl sm:text-8xl md:text-9xl font-serif font-bold text-gold mb-6">404</h1>
        <div className="ornament-divider"></div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-4 sm:mb-6 leading-tight">
          Page Not Found
        </h2>
        <p className="text-lg sm:text-xl text-white/90 mb-8 sm:mb-10 leading-relaxed">
          Sorry, we couldn't find the page you're looking for. Perhaps you'd like to return to our menu?
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/"
            className="bg-gold hover:bg-gold-dark text-primary px-6 sm:px-8 py-3 sm:py-4 rounded-md text-base sm:text-lg font-semibold transition-all duration-300 hover:scale-105 whitespace-nowrap"
          >
            Go Home
          </Link>
          <Link 
            href="/menu"
            className="bg-transparent border-2 border-gold hover:bg-gold hover:text-primary text-gold px-6 sm:px-8 py-3 sm:py-4 rounded-md text-base sm:text-lg font-semibold transition-all duration-300 hover:scale-105 whitespace-nowrap"
          >
            View Menu
          </Link>
        </div>
      </div>
    </div>
  );
}
