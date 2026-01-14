export interface Property {
  id: number;
  title: string;
  slug: string;
  location: string;
  price: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  images: string[];
  description: string;
}

export const properties: Property[] = [
  {
    id: 1,
    title: "Modern Luxury Villa",
    slug: "modern-luxury-villa",
    location: "Bali",
    price: "$1,250,000",
    type: "Villa",
    bedrooms: 5,
    bathrooms: 4,
    area: 450,
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9",
    ],
    description: `
Nestled in the heart of Bali’s most exclusive neighborhood, this modern luxury villa
offers an unparalleled living experience designed for those who appreciate privacy,
comfort, and architectural excellence.

The villa features expansive open-plan living areas that seamlessly connect indoor
and outdoor spaces, allowing natural light and tropical breezes to flow throughout
the home. Floor-to-ceiling glass walls frame breathtaking views of lush greenery and
a private infinity pool, creating a serene yet sophisticated atmosphere.

Each bedroom is thoughtfully designed with premium materials, elegant finishes,
and ensuite bathrooms that evoke a five-star resort ambiance. The master suite
boasts a private terrace, walk-in wardrobe, and spa-inspired bathroom, making it a
true personal sanctuary.

Perfect for luxury living or high-end investment, this villa represents the pinnacle
of modern tropical elegance.
    `,
  },

  {
    id: 2,
    title: "Elegant Family House",
    slug: "elegant-family-house",
    location: "Jakarta",
    price: "$850,000",
    type: "House",
    bedrooms: 4,
    bathrooms: 3,
    area: 300,
    images: [
      "https://media.vrbo.com/lodging/112000000/111790000/111781500/111781495/eafd6ecf.jpg",
      "https://images.unsplash.com/photo-1600585154207-14a55f37b19c",
    ],
    description: `
Designed for modern urban families, this elegant residence combines timeless
architecture with contemporary comfort in one of Jakarta’s most prestigious areas.

The house offers spacious living and dining areas, perfect for family gatherings
or entertaining guests. Large windows bring in abundant natural light while
maintaining privacy and tranquility away from the city’s bustle.

Upstairs, the bedrooms provide a peaceful retreat with warm interiors and
thoughtful layouts. The master bedroom features an ensuite bathroom and
ample wardrobe space, creating a balance between functionality and elegance.

This property is ideal for families seeking a refined lifestyle with close access
to business districts, international schools, and premium amenities.
    `,
  },

  {
    id: 3,
    title: "Premium Apartment Suite",
    slug: "premium-apartment-suite",
    location: "Bandung",
    price: "$650,000",
    type: "Apartment",
    bedrooms: 3,
    bathrooms: 2,
    area: 150,
    images: [
      "https://www.almirikinaxos.com/sites/default/files/styles/max_2600x2600/public/2025-05/almiriki-naxos-hotel-premium-jacuzzi-suite-sea-view-25.jpg.webp",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    ],
    description: `
This premium apartment suite redefines urban living with a perfect blend of luxury,
comfort, and modern design, located in the cool and vibrant city of Bandung.

The interior is crafted with high-quality finishes, elegant furnishings, and a
well-planned layout that maximizes space efficiency without compromising style.
The living area opens to panoramic city views, offering a calming escape from
daily routines.

Ideal for professionals, couples, or investors, this apartment provides access to
exclusive facilities including a fitness center, lounge areas, and 24-hour security.

A refined lifestyle awaits those who value sophistication in a prime city location.
    `,
  },

  {
    id: 4,
    title: "Exclusive Cliffside Retreat",
    slug: "exclusive-cliffside-retreat",
    location: "Uluwatu",
    price: "$2,100,000",
    type: "Villa",
    bedrooms: 6,
    bathrooms: 5,
    area: 600,
    images: [
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
      "https://images.unsplash.com/photo-1600585153924-1b1f9b56e8c4",
    ],
    description: `
Perched dramatically on a cliff overlooking the Indian Ocean, this exclusive retreat
offers a lifestyle reserved for the truly elite. Designed with architectural mastery,
every detail of this villa reflects prestige and sophistication.

The property features expansive terraces, an infinity pool that merges with the
horizon, and open living spaces that embrace breathtaking sunset views. Each room
is designed to provide privacy while maintaining a strong connection to nature.

This villa is not just a home, but a statement of success — ideal for private living,
luxury retreats, or high-value investment opportunities.
    `,
  },

  {
    id: 5,
    title: "Contemporary Urban Residence",
    slug: "contemporary-urban-residence",
    location: "Surabaya",
    price: "$720,000",
    type: "House",
    bedrooms: 4,
    bathrooms: 3,
    area: 280,
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
      "https://images.unsplash.com/photo-1572120360610-d971b9d7767c",
    ],
    description: `
This contemporary urban residence is crafted for those who seek modern aesthetics
and everyday comfort within a growing metropolitan environment.

Featuring clean architectural lines, open interiors, and premium finishes, the home
offers an inviting atmosphere that balances style and practicality. The layout is
optimized for both family living and entertaining guests.

Located in a strategic area with easy access to business hubs, shopping centers,
and educational institutions, this residence is a smart choice for long-term living
or property investment.
    `,
  },
];
