# MAKHANA - Premium Indian Restaurant Website

A beautiful, modern Next.js website for MAKHANA, a premium Indian restaurant in Melbourne, Australia, featuring Chef Nishant Bassi who has cooked for royalty and worked in India's most prestigious kitchens.

## Features

- 🎨 **Elegant Design**: Luxurious teal and gold color scheme reflecting royal Indian heritage
- ⚡ **Fast Performance**: Built with Next.js 15 and optimized for speed
- 📱 **Fully Responsive**: Perfect viewing experience on all devices
- 🎯 **SEO Optimized**: Server-side rendering with comprehensive metadata
- 🍽️ **Complete Menu**: Detailed menu with authentic Indian dishes
- 👨‍🍳 **Chef's Story**: Dedicated page showcasing Chef Nishant Bassi's royal credentials
- 🖼️ **Image Gallery**: Visual showcase of restaurant ambiance and dishes
- 📧 **Reservation System**: Contact form for table bookings

## Pages

- **Home**: Hero section, welcome message, and restaurant overview
- **Chef's Table**: Chef Nishant Bassi's background and royal heritage
- **Menu**: Complete menu with starters, curries, tandoori specialties, and more
- **Gallery**: Visual gallery with testimonials
- **Contact**: Reservation form, location details, and opening hours

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Playfair Display (serif) & Inter (sans-serif)
- **Deployment**: Ready for Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Restaurant
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
Restaurant/
├── app/
│   ├── chef/         # Chef's Table page
│   ├── menu/         # Menu page
│   ├── gallery/      # Gallery page
│   ├── contact/      # Contact/Reservation page
│   ├── layout.tsx    # Root layout with metadata
│   ├── page.tsx      # Homepage
│   └── globals.css   # Global styles
├── components/
│   ├── Navbar.tsx    # Navigation component
│   └── Footer.tsx    # Footer component
├── public/
│   └── images/       # Restaurant images
└── tailwind.config.ts # Tailwind configuration
```

## Customization

### Colors

The color scheme can be customized in `tailwind.config.ts`:
- Primary: Teal/dark green (#0d4d4d)
- Gold: #d4a574
- Accent Orange: #e87722

### Contact Information

Update contact details in:
- `components/Footer.tsx`
- `app/contact/page.tsx`

### Menu Items

Edit menu items in `app/menu/page.tsx`

## Deployment

This project is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Import the project on [Vercel](https://vercel.com)
3. Deploy with one click

## Restaurant Information

**MAKHANA Indian Restaurant**
- Tagline: "Chook Na Jana Makhana Ka Khana" (Don't miss MAKHANA's food)
- Location: Melbourne, Australia
- Chef: Nishant Bassi
- Specialty: Premium Indian dining with royal heritage

## License

© 2026 MAKHANA Indian Restaurant. All rights reserved.
