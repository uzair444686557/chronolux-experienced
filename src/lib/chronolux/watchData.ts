export interface Watch {
  name: string;
  year: number;
  price: string;
  quote: string;
  condition: 2 | 3;
}

export const watches: Watch[] = [
  { name: "Seiko 5 Sports", year: 1974, price: "¥145,000", quote: "The workhorse of vintage.", condition: 3 },
  { name: "Omega Seamaster", year: 1969, price: "$8,500", quote: "Worn by legends.", condition: 3 },
  { name: "Seiko King Seiko", year: 1968, price: "$4,200", quote: "Japan's finest dress watch.", condition: 2 },
  { name: "Omega Constellation", year: 1961, price: "$6,800", quote: "Observatory certified.", condition: 3 },
  { name: "Seiko Grand Seiko", year: 1960, price: "$12,000", quote: "The watchmaker's watch.", condition: 3 },
  { name: "Omega Speedmaster", year: 1965, price: "$18,500", quote: "Moonwatch. Full stop.", condition: 2 },
];

export interface Testimonial {
  quote: string;
  author: string;
  city: string;
}

export const testimonials: Testimonial[] = [
  { quote: "ChronoLux found me a 1971 Seiko 6138 in NOS condition. I've been searching for 12 years.", author: "Tariq M.", city: "Dubai" },
  { quote: "The authentication certificate gave me confidence to pay a premium. Completely justified.", author: "James H.", city: "London" },
  { quote: "Omega Constellation, 1964, serviced and running beautifully. These people know watches.", author: "Hiroshi K.", city: "Tokyo" },
  { quote: "Sold my grandfather's Speedmaster through them. Emotional and professional in equal measure.", author: "Sarah L.", city: "New York" },
  { quote: "Every communication was precise, timely, and trustworthy. Like the watches they sell.", author: "Ahmed R.", city: "Karachi" },
];
