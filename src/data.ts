import { Car, ServiceItem, TestimonialItem } from './types';

export const CARS: Car[] = [
  {
    id: 'maruti-swift-2019',
    name: 'Maruti Swift VXI',
    year: 2019,
    type: 'Hatchback',
    fuel: 'Petrol',
    kms: 45000,
    transmission: 'Manual',
    price: '₹5.85 Lakh',
    priceValue: 5.85,
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80'
    ],
    sold: false,
    desc: 'Single owner, pristine silver hatchback, bumper to bumper showroom checked, superb city fuel economy of 18 km/l.'
  },
  {
    id: 'hyundai-i20-2020',
    name: 'Hyundai i20 Asta',
    year: 2020,
    type: 'Hatchback',
    fuel: 'Petrol',
    kms: 32000,
    transmission: 'Automatic',
    price: '₹7.20 Lakh',
    priceValue: 7.20,
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=600&q=80'
    ],
    sold: false,
    desc: 'Top model Asta equipped with fully electric sunroof, dynamic parking camera, touch screen infotainment, and premium sound.'
  },
  {
    id: 'honda-city-2018',
    name: 'Honda City i-VTEC V',
    year: 2018,
    type: 'Sedan',
    fuel: 'Petrol',
    kms: 58000,
    transmission: 'Manual',
    price: '₹8.40 Lakh',
    priceValue: 8.40,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=600&q=80'
    ],
    sold: false,
    desc: 'Sleek executive sedan, premium ivory leather seating, cruise control, steering controls, excellent suspension comfort.'
  },
  {
    id: 'toyota-innova-2017',
    name: 'Toyota Innova Crysta GX',
    year: 2017,
    type: 'MUV',
    fuel: 'Diesel',
    kms: 95000,
    transmission: 'Manual',
    price: '₹13.90 Lakh',
    priceValue: 13.90,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80'
    ],
    sold: false,
    desc: 'Bulletproof Toyota diesel reliability, comfortable 7-seater setup, perfect for highway cruising, comprehensive showroom history.'
  },
  {
    id: 'tata-nexon-2021',
    name: 'Tata Nexon XM S',
    year: 2021,
    type: 'SUV',
    fuel: 'Petrol',
    kms: 24000,
    transmission: 'Automatic',
    price: '₹9.50 Lakh',
    priceValue: 9.50,
    image: 'https://images.unsplash.com/photo-1532581291347-9c39cf10a73c?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1532581291347-9c39cf10a73c?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=600&q=80'
    ],
    sold: false,
    desc: 'High safety standard compact SUV, certified 5-star build quality, automatic gearbox, electric sunroof, high ground clearance.'
  },
  {
    id: 'ford-ecosport-2019',
    name: 'Ford EcoSport Titanium',
    year: 2019,
    type: 'SUV',
    fuel: 'Diesel',
    kms: 51000,
    transmission: 'Manual',
    price: '₹7.80 Lakh',
    priceValue: 7.80,
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80'
    ],
    sold: false,
    desc: 'Enthusiast dynamic handling, titanium top trim, signature rear-mounted spare wheel, sturdy chassis, dual airbags.'
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'selection',
    title: 'Wide Car Selection',
    description: 'Explore a curated fleet of hatchbacks, premium sedans, muscular SUVs, and spacious MUVs customized for your style.',
    iconName: 'Car',
  },
  {
    id: 'rc-transfer',
    title: 'RC Transfer Assistance',
    description: 'Experience hassle-free ownership transition. We manage all documentation, RTO filing, and secure the RC transfer end-to-end.',
    iconName: 'FileText',
  },
  {
    id: 'loan-help',
    title: 'Loan & Finance Help',
    description: 'Quick approvals, flexible tenures, and attractive EMI options custom-tailored for your monthly financial budget.',
    iconName: 'CreditCard',
  },
  {
    id: 'inspection',
    title: 'Free Vehicle Inspection',
    description: 'Every pre-owned machine undergoes our rigorous, standard multi-point inspection checks to assure absolute peak performance.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'best-price',
    title: 'Best Price Guarantee',
    description: 'Fair, transparent pricing with matching certified market value report. Absolutely zero hidden fees or dealership markups.',
    iconName: 'BadgePercent',
  },
  {
    id: 'documentation',
    title: 'Full Documentation',
    description: 'From active comprehensive insurance transfers to legal affidavits and service history tracking, we deal with the paperwork.',
    iconName: 'Award',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Ravi Kumar',
    city: 'Secunderabad',
    rating: 5,
    text: 'I bought a Honda City last month. Urban Machines Alwal staff made the loan process so easy, RC transfer also done within 20 days. Best used car showroom in Secunderabad!',
    textEnglish: 'Honda City teeskunna, Alwal branch vallu chala cooperative ga unru. Loan easy ga approval chesi regular ga updates ichinaru. Super pre-owned car deal!'
  },
  {
    id: 'test-2',
    name: 'Sravanthi Reddy',
    city: 'Alwal, Secunderabad',
    rating: 5,
    text: 'Maa family kosam Toyota Innova ikkada teeskunnam. Very honest vehicle condition checking and reasonable prices. Highly recommended!',
    textEnglish: 'Innova conditions complete transparent ga chupinchinaru. Service record validation and neat pricing details tho simple and clean experience.'
  },
  {
    id: 'test-3',
    name: 'Mirza Baig',
    city: 'Father Balaiah Nagar',
    rating: 5,
    text: 'Excellent condition Maruti Swift. Vehicle service history verify chesi, bumper-to-bumper inspection report icharu. Very satisfied with customer response.',
    textEnglish: 'Bumper to bumper checking and spotless cleaning tho delivery icharu. Value for money deal, reliable staff behavior.'
  },
];
