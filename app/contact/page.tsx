'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission - in production, this would send to an API
    alert('Thank you for your reservation request! We will contact you shortly to confirm.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: '2',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-16 md:pb-20 bg-gradient-to-b from-primary to-primary-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-gold mb-4 sm:mb-6 px-4 leading-tight">
            Reserve Your Table
          </h1>
          <div className="ornament-divider"></div>
          <p className="text-base sm:text-xl text-white max-w-3xl mx-auto mt-4 sm:mt-6 px-4 leading-relaxed">
            Join us for an unforgettable culinary journey through India's royal traditions
          </p>
        </div>
      </section>

      {/* Contact & Reservation Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-primary mb-6 sm:mb-8 leading-tight">
                Get In Touch
              </h2>
              
              <div className="space-y-5 sm:space-y-6">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="text-2xl sm:text-3xl text-gold flex-shrink-0">📍</div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-primary mb-1 sm:mb-2 leading-tight">Location</h3>
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                      123 Collins Street<br />
                      Melbourne VIC 3000<br />
                      Australia
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="text-2xl sm:text-3xl text-gold flex-shrink-0">📞</div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-primary mb-1 sm:mb-2 leading-tight">Phone</h3>
                    <p className="text-gray-600 text-sm sm:text-base break-all">+61 (0) 3 XXXX XXXX</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="text-2xl sm:text-3xl text-gold flex-shrink-0">✉️</div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-primary mb-1 sm:mb-2 leading-tight">Email</h3>
                    <p className="text-gray-600 text-sm sm:text-base break-all">reservations@makhana.com.au</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="text-2xl sm:text-3xl text-gold flex-shrink-0">🕐</div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-primary mb-1 sm:mb-2 leading-tight">Opening Hours</h3>
                    <div className="text-gray-600 space-y-1 text-sm sm:text-base leading-relaxed">
                      <p><span className="font-semibold">Lunch:</span> Tuesday - Sunday, 12:00 PM - 3:00 PM</p>
                      <p><span className="font-semibold">Dinner:</span> Tuesday - Sunday, 5:30 PM - 10:00 PM</p>
                      <p><span className="font-semibold">Closed:</span> Monday</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 sm:mt-10 p-5 sm:p-6 bg-primary/5 rounded-lg border-l-4 border-gold">
                <h3 className="text-lg sm:text-xl font-semibold text-primary mb-2 sm:mb-3 leading-tight">Private Events</h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  MAKHANA is available for private events, corporate functions, and special celebrations. 
                  Contact us to discuss your requirements.
                </p>
              </div>
            </div>

            {/* Reservation Form */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-primary mb-6 sm:mb-8 leading-tight">
                Make a Reservation
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold focus:border-gold transition-colors text-sm sm:text-base"
                    placeholder="Your full name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold focus:border-gold transition-colors text-sm sm:text-base"
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold focus:border-gold transition-colors text-sm sm:text-base"
                    placeholder="+61 XXX XXX XXX"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-2">
                      Date *
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full px-2 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold focus:border-gold transition-colors text-sm sm:text-base"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="time" className="block text-sm font-semibold text-gray-700 mb-2">
                      Time *
                    </label>
                    <input
                      type="time"
                      id="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full px-2 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold focus:border-gold transition-colors text-sm sm:text-base"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="guests" className="block text-sm font-semibold text-gray-700 mb-2">
                    Number of Guests *
                  </label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold focus:border-gold transition-colors text-sm sm:text-base"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                    <option value="10+">10+ Guests (Contact Required)</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Special Requests or Dietary Requirements
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold focus:border-gold transition-colors text-sm sm:text-base resize-none"
                    placeholder="Let us know about any dietary requirements or special requests..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gold hover:bg-gold-dark text-primary px-6 sm:px-8 py-3 sm:py-4 rounded-md text-base sm:text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                >
                  Submit Reservation Request
                </button>
                
                <p className="text-xs sm:text-sm text-gray-600 text-center leading-relaxed">
                  * Required fields. We'll contact you shortly to confirm your reservation.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primary text-center mb-8 sm:mb-12 px-4 leading-tight">
            Find Us
          </h2>
          
          <div className="bg-gray-200 rounded-lg overflow-hidden shadow-xl h-64 sm:h-80 md:h-96">
            <div className="w-full h-full flex items-center justify-center bg-primary/10">
              <p className="text-gray-600 text-base sm:text-lg px-4 text-center">📍 Map will be integrated here</p>
            </div>
          </div>
          
          <div className="mt-6 sm:mt-8 text-center">
            <p className="text-gray-600 text-sm sm:text-base px-4 leading-relaxed">
              Conveniently located in the heart of Melbourne's CBD with easy access to public transport and parking facilities.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
