import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: "Menu - Authentic Indian Cuisine | MAKHANA",
  description: "Explore MAKHANA's curated menu featuring authentic Indian dishes from royal kitchens, tandoor specialties, curries, and more.",
};

const menuCategories = [
  {
    title: "Starters",
    items: [
      { name: "Samosa", description: "Crispy pastry filled with spiced potatoes and peas", price: "$12" },
      { name: "Paneer Tikka", description: "Cottage cheese marinated in aromatic spices, grilled to perfection", price: "$18" },
      { name: "Chicken Malai Tikka", description: "Creamy chicken tikka with cashew and cheese marinade", price: "$20" },
      { name: "Lamb Seekh Kebab", description: "Minced lamb kebabs with royal spices from the tandoor", price: "$22" },
      { name: "Prawn Amritsari", description: "Crispy fried prawns with traditional Punjab spices", price: "$24" },
    ]
  },
  {
    title: "Tandoori Specialties",
    items: [
      { name: "Tandoori Chicken", description: "Half chicken marinated in yogurt and spices, cooked in clay oven", price: "$28" },
      { name: "Tandoori Prawns", description: "Jumbo prawns marinated with exotic spices", price: "$32" },
      { name: "Lamb Chops", description: "Tender lamb chops with royal marinade", price: "$38" },
      { name: "Mixed Grill", description: "Assortment of chicken, lamb, and prawns from the tandoor", price: "$42" },
    ]
  },
  {
    title: "Royal Curries",
    items: [
      { name: "Butter Chicken", description: "Tender chicken in creamy tomato gravy - MAKHANA signature", price: "$26" },
      { name: "Rogan Josh", description: "Kashmiri lamb curry with aromatic spices", price: "$30" },
      { name: "Goan Fish Curry", description: "Fresh fish in coconut and tamarind gravy", price: "$28" },
      { name: "Paneer Makhani", description: "Cottage cheese in rich tomato and butter sauce", price: "$24" },
      { name: "Dal Makhani", description: "Black lentils slow-cooked overnight with cream", price: "$20" },
      { name: "Palak Paneer", description: "Cottage cheese in spinach gravy with royal spices", price: "$22" },
    ]
  },
  {
    title: "Biryani & Rice",
    items: [
      { name: "Hyderabadi Chicken Biryani", description: "Fragrant basmati rice with spiced chicken, slow-cooked", price: "$26" },
      { name: "Lamb Biryani", description: "Aromatic rice layered with tender lamb and saffron", price: "$32" },
      { name: "Vegetable Biryani", description: "Mixed vegetables with fragrant basmati rice", price: "$22" },
      { name: "Saffron Rice", description: "Basmati rice infused with saffron", price: "$8" },
    ]
  },
  {
    title: "Indian Breads",
    items: [
      { name: "Butter Naan", description: "Traditional tandoor-baked flatbread with butter", price: "$5" },
      { name: "Garlic Naan", description: "Naan topped with fresh garlic and coriander", price: "$6" },
      { name: "Cheese Naan", description: "Naan stuffed with melted cheese", price: "$7" },
      { name: "Tandoori Roti", description: "Whole wheat bread from the tandoor", price: "$4" },
      { name: "Kulcha", description: "Leavened bread stuffed with your choice of filling", price: "$7" },
    ]
  },
  {
    title: "Desserts",
    items: [
      { name: "Gulab Jamun", description: "Soft milk dumplings in rose-flavored syrup", price: "$10" },
      { name: "Ras Malai", description: "Cottage cheese dumplings in saffron-flavored milk", price: "$12" },
      { name: "Kulfi", description: "Traditional Indian ice cream with pistachios", price: "$10" },
      { name: "Gajar Halwa", description: "Carrot pudding with nuts and aromatic spices", price: "$12" },
    ]
  },
];

export default function MenuPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-16 md:pb-20 bg-gradient-to-b from-primary to-primary-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-gold mb-4 sm:mb-6 px-4 leading-tight">
            Our Menu
          </h1>
          <div className="ornament-divider"></div>
          <p className="text-base sm:text-xl text-white max-w-3xl mx-auto mt-4 sm:mt-6 px-4 leading-relaxed">
            Explore our carefully curated selection of authentic Indian dishes, each prepared with reverence and presented with honour.
          </p>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {menuCategories.map((category, index) => (
            <div key={index} className="mb-12 sm:mb-16 last:mb-0">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-primary text-center mb-6 sm:mb-10 pb-3 sm:pb-4 border-b-2 border-gold/30 px-4 leading-tight">
                {category.title}
              </h2>
              
              <div className="space-y-4 sm:space-y-6">
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-4 pb-4 border-b border-gray-200 last:border-0">
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl font-semibold text-primary mb-1 sm:mb-2 leading-tight">
                        {item.name}
                      </h3>
                      <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="text-lg sm:text-xl font-bold text-gold whitespace-nowrap self-start">
                      {item.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Note Section */}
      <section className="py-10 sm:py-12 md:py-16 bg-primary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-base sm:text-lg text-gray-700 mb-3 sm:mb-4 leading-relaxed">
            <span className="font-semibold">Please note:</span> Menu items and prices are subject to change. We accommodate dietary requirements and allergies - please inform your server.
          </p>
          <p className="text-gold text-lg sm:text-xl font-serif italic leading-relaxed">
            All dishes are prepared fresh to order using premium ingredients
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-white to-amber-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primary mb-4 sm:mb-6 px-4 leading-tight">
            Ready to Experience?
          </h2>
          
          <p className="text-base sm:text-xl text-gray-700 mb-8 sm:mb-10 px-4 leading-relaxed">
            Reserve your table today and embark on a culinary journey through India.
          </p>
          
          <a 
            href="/contact"
            className="inline-block bg-gold hover:bg-gold-dark text-primary px-8 sm:px-12 py-3 sm:py-4 rounded-md text-base sm:text-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 mx-4"
          >
            Make a Reservation
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
