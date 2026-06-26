export interface Car {
  id: string;
  name: string;
  year: number;
  type: 'Hatchback' | 'Sedan' | 'SUV' | 'MUV';
  fuel: 'Petrol' | 'Diesel' | 'CNG' | 'Electric' | 'Hybrid';
  kms: number;
  transmission: 'Manual' | 'Automatic';
  price: string;
  priceValue?: number;
  image: string; // primary image fallback
  images?: string[]; // array of up to 10-15 images
  imageLabels?: string[]; // optional custom labels for each image
  sold?: boolean;
  desc?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  city: string;
  rating: number;
  text: string;
  textEnglish?: string;
}
