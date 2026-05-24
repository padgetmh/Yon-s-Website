export interface Trip {
  id: string
  name: string
  tagline: string
  description: string
  duration: string
  maxPassengers: number
  pricePerPerson: number
  includes: string[]
  highlights: string[]
  category: 'cruise' | 'fishing' | 'relaxation'
  emoji: string
}

const trips: Trip[] = [
  {
    id: 'sunset-cruise',
    name: '2-Hour Sunset Cruise',
    tagline: 'Watch Tampa Bay glow gold',
    description:
      'Set sail as the sun dips below the horizon and Tampa Bay transforms into a canvas of warm colors. This 2-hour cruise is perfect for couples, families, or anyone craving a peaceful evening on the water. Enjoy the sea breeze, spot local wildlife, and take in iconic skyline views from the best vantage point imaginable.',
    duration: '2 hours',
    maxPassengers: 13,
    pricePerPerson: 75,
    includes: ['Life jackets', 'Bottled water', 'Sunscreen', 'Bluetooth speaker'],
    highlights: [
      'Stunning sunset views over Tampa Bay',
      'Skyline photo opportunities',
      'Wildlife spotting — dolphins common!',
      'Relaxed, narrated experience',
    ],
    category: 'cruise',
    emoji: '🌅',
  },
  {
    id: 'fishing-charter',
    name: 'Full-Day Fishing Charter',
    tagline: "Reel in Tampa Bay's finest",
    description:
      'Spend a full day on the open water with Captain right by your side. Tampa Bay and the surrounding Gulf waters are home to redfish, snook, tarpon, grouper, and more. Whether you\'re a seasoned angler or picking up a rod for the first time, this charter is built for an unforgettable day of fishing and fun.',
    duration: '6–8 hours',
    maxPassengers: 6,
    pricePerPerson: 150,
    includes: [
      'Fishing rods & tackle',
      'Bait (live & artificial)',
      'Fish cleaning & bagging',
      'Life jackets',
      'Snacks & drinks',
      'Florida fishing license',
    ],
    highlights: [
      'Inshore & nearshore fishing spots',
      'Target: redfish, snook, tarpon, grouper',
      'All equipment provided',
      'Captain with 10+ years local knowledge',
    ],
    category: 'fishing',
    emoji: '🎣',
  },
  {
    id: 'relaxation-day',
    name: 'Relaxation Day Trip',
    tagline: 'Your private paradise on the water',
    description:
      "Escape the hustle and spend a full day drifting through Tampa Bay's most scenic spots. Anchor at a secluded sandbar, swim in warm Gulf waters, and soak in the Florida sun without a care in the world. Perfect for groups wanting a private, leisurely day trip away from the crowds.",
    duration: '4–6 hours',
    maxPassengers: 13,
    pricePerPerson: 120,
    includes: [
      'Snorkeling gear',
      'Paddleboards & floats',
      'Cooler (you bring food & drinks)',
      'Life jackets',
      'Bluetooth speaker',
      'Shade canopy',
    ],
    highlights: [
      'Secluded sandbars & swimming spots',
      'Dolphin & manatee encounters',
      'Paddleboarding & snorkeling',
      'Full group privacy — no strangers',
    ],
    category: 'relaxation',
    emoji: '🏖️',
  },
]

export default trips
