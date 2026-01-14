# 🏛️ Luxury Property Platform

**Premium Real Estate Web Showcase**

Luxury Property Platform is a modern, high-end real estate web application prototype designed to showcase luxury properties with elegant UI, smooth animations, and a refined browsing experience.  
This project is intended for **portfolio, learning, and UI/UX showcase purposes only**.

---

## ✨ Overview

This website focuses on presenting luxury real estate through a clean layout, immersive visuals, and subtle animations.  
Users can browse properties, apply filters (location, type, price), and view detailed property pages with galleries and call-to-action sections.

The design emphasizes:

- Minimalism
- White & neutral luxury tones
- Smooth transitions
- Premium visual hierarchy

---

## 🚀 Tech Stack

- **React 18**
- **TypeScript**
- **Vite**
- **Tailwind CSS v3**
- **Framer Motion**
- **React Router DOM**
- **Lucide Icons**

---

## 🧩 Features

### 🏠 General

- Luxury-themed homepage with full-screen hero section
- Featured and curated property listings
- Fully responsive layout (desktop, tablet, mobile)
- Smooth page transitions and hover animations

### 🔍 Property Listing

- Property cards with:
  - Image preview
  - Price overlay
  - Property type badge
  - Short description
- Grid layout with animation on scroll
- Empty state when no properties match filters

### 🎛️ Search & Filter

- Filter by:
  - Location
  - Property type
  - Price range
- Real-time filtering without page reload
- Glassmorphic filter card UI
- Reset filter functionality

### 🏡 Property Detail Page

- Large hero title and price display
- Image gallery with selectable thumbnails
- Property information (type, area, bedrooms, bathrooms)
- Description section
- Call-to-action panel:
  - Contact Agent
  - Schedule Visit
- Floating navigation button

---

## 🗂️ Project Structure

The project is organized with a clean and scalable folder structure to ensure maintainability, readability, and easy future expansion.
src/
├─ assets/ # Static assets (images, icons, thumbnails)
│
├─ components/
│ ├─ layout/
│ │ └─ MainLayout.tsx # Global layout (navbar, footer, wrapper)
│ │
│ ├─ property/
│ │ ├─ PropertyCard.tsx # Reusable property card component
│ │ └─ PropertyFilter.tsx # Property search & filter UI
│ │
│ └─ common/ # Shared UI components (buttons, badges, etc.)
│
├─ pages/
│ ├─ Home.tsx # Landing page & hero section
│ ├─ Properties.tsx # Property listing & filtering page
│ └─ PropertyDetail.tsx # Detailed property view with gallery
│
├─ data/
│ └─ properties.ts # Dummy property data source
│
├─ routes/
│ └─ index.tsx # Application routing configuration
│
├─ styles/
│ └─ globals.css # Global styles & Tailwind base config
│
├─ App.tsx # Root application component
└─ main.tsx # Application entry point

---

## 🖼️ Images & Media Disclaimer (IMPORTANT)

⚠️ **DISCLAIMER – IMAGE COPYRIGHT**

All images used in this project (property photos, thumbnails, mockups, and UI previews):

- Are **sourced from the internet**
- Are used **for demonstration, educational, and portfolio purposes only**
- **Do NOT belong to the author of this project**
- **May be subject to copyright (HAKI)**

❌ **These images must NOT be used for commercial purposes**  
❌ **Do NOT deploy this project commercially with the current images**

If you want to use this project commercially:

- Replace all images with **licensed**, **royalty-free**, or **original assets**
- Or use images from platforms such as:
  - Unsplash
  - Pexels
  - Shutterstock (licensed)
  - Your own photography

## 📦 Installation & Running Locally

Follow the steps below to install dependencies and run the project locally:

```bash
# Install dependencies
npm install

# Run development server
npm run dev

## 🎯 Purpose of This Project

This project is built with the following objectives:

- Portfolio showcase
- UI/UX exploration for luxury real estate websites
- Frontend architecture practice using **React + Tailwind CSS**
- Animation & interaction refinement using **Framer Motion**

> This project is **frontend-only** and uses **dummy/static data** for demonstration purposes.

---

## 🛑 Commercial Use Warning

🚫 **This project is NOT ready for commercial deployment**
🚫 **Images used in this project are NOT licensed for commercial use**
🚫 **Backend services, authentication, and real real-estate data APIs are NOT implemented**

All visual assets (images/photos) are sourced from the internet and are intended **for educational and portfolio purposes only**.

---

## 📌 Future Enhancements (Optional)

Possible improvements for future development:

- Backend integration (Laravel / Node.js / REST API)
- Authentication system (Agent / Admin roles)
- CMS for property management
- SEO optimization & dynamic metadata per property
- Booking & inquiry system
- Map integration (Google Maps / Mapbox)

---

## 👤 Author

Created as a **luxury real estate web showcase project**
Designed for **frontend portfolio**, **UI/UX experimentation**, and **learning purposes**.

---

## 📜 License

This project is released under the **MIT License**.

> ⚠️ **Disclaimer:**
> Media assets (images/photos) used in this project are **excluded from the license**
> and **must not be used for commercial purposes**.
```
