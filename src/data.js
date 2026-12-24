const photos = {
  a: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
  b: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
  c: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
  d: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800'
}
 
// Built-in properties. Properties added by users are saved separately.
export const baseProperties = [
  {
    id: 1,
    name: 'Luxury 2BHK Apartment',
    location: 'Chennai',
    type: 'Apartment',
    bedrooms: 2,
    rent: 15000,
    image: photos.a,
    images: [photos.a, photos.c, photos.d, photos.b],
    description:
      'A bright, modern 2BHK apartment with a spacious living room, modular kitchen and a balcony. Close to schools, hospitals and public transport.',
    amenities: ['Parking', '24x7 Water', 'Lift', 'Security', 'Power Backup']
  },
  {
    id: 2,
    name: 'Modern Family House',
    location: 'Coimbatore',
    type: 'House',
    bedrooms: 3,
    rent: 12000,
    image: photos.b,
    images: [photos.b, photos.d, photos.a, photos.c],
    description:
      'A comfortable independent house with a front yard, three well-ventilated bedrooms and a peaceful neighbourhood, ideal for families.',
    amenities: ['Parking', 'Garden', '24x7 Water', 'Pet Friendly']
  },
  {
    id: 3,
    name: 'Premium 1BHK Apartment',
    location: 'Bangalore',
    type: 'Apartment',
    bedrooms: 1,
    rent: 10000,
    image: photos.c,
    images: [photos.c, photos.a, photos.b],
    description:
      'A neat, fully furnished 1BHK in a gated community, perfect for working professionals. Walking distance to the metro station.',
    amenities: ['Furnished', 'Lift', 'Gym', 'Security', 'Wi-Fi Ready']
  },
  {
    id: 4,
    name: 'Budget 1BHK House',
    location: 'Madurai',
    type: 'House',
    bedrooms: 1,
    rent: 6000,
    image: photos.b,
    images: [photos.b, photos.c],
    description:
      'An affordable and cosy 1BHK house in a quiet street, suitable for students and small families.',
    amenities: ['24x7 Water', 'Two-wheeler Parking', 'Near Bus Stop']
  },
  {
    id: 5,
    name: 'Spacious 3BHK Apartment',
    location: 'Chennai',
    type: 'Apartment',
    bedrooms: 3,
    rent: 22000,
    image: photos.a,
    images: [photos.a, photos.d, photos.b, photos.c],
    description:
      'A large 3BHK apartment with premium fittings, a big balcony and a clubhouse. Great for big families who want comfort and convenience.',
    amenities: ['Parking', 'Lift', 'Clubhouse', 'Gym', 'Swimming Pool', 'Security']
  },
  {
    id: 6,
    name: 'Cozy 2BHK House',
    location: 'Bangalore',
    type: 'House',
    bedrooms: 2,
    rent: 14000,
    image: photos.c,
    images: [photos.c, photos.b, photos.a],
    description:
      'A cosy 2BHK house with a small terrace and plenty of natural light, located in a calm residential area.',
    amenities: ['Parking', 'Terrace', '24x7 Water', 'Pet Friendly']
  },
  {
    id: 7,
    name: 'Beautiful Family Villa',
    location: 'Bangalore',
    type: 'Villa',
    bedrooms: 4,
    rent: 28000,
    image: photos.d,
    images: [photos.d, photos.a, photos.c, photos.b],
    description:
      'A spacious 4 bedroom villa with a private garden and a peaceful environment, perfect for large families.',
    amenities: ['Parking', 'Private Garden', 'Security', 'Power Backup', 'Pet Friendly']
  }
]