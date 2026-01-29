
export const APP_CONFIG = {
  // Brand & Identity
  brandName: "DOORFLIX",
  brandColor: "#E50914",
  
  // Main Movie Info
  movieTitle: "PREMIERE TONIGHT",
  heroSubheading: "A NETFLIX ORIGINAL EVENT",
  mainDescription: "In the neon-soaked heart of Taipei, one night at Stan Cafe will reveal a truth that was never meant to be captured on film. Join the elite for a sensory journey into the legacy of shadows.",
  
  // Date & Venue
  premiereDate: "2026/12/04",
  location: {
    theater: "STAN CAFE",
    city: "TAIPEI, TAIWAN"
  },

  // Ticket Section Content
  ticketSection: {
    heading: "Reserve Your Pass",
    subheading: "Exclusive digital access to the world premiere screening. Select your vantage point for this intimate cinematic experience.",
    footerDisclaimer: "Tickets are non-refundable. Your unique Social ID will be embedded in the QR code for verification."
  },

  // FAQ Section Content
  faqSection: {
    heading: "Event FAQ",
    description: "Essential details for guests attending the exclusive Taipei screening.",
    items: [
      { 
        question: "Is there a dress code?", 
        answer: "Black Tie or Avant-Garde Cinematic. We encourage guests to embrace the aesthetic of the film." 
      },
      { 
        question: "Arrival instructions?", 
        answer: "Verification begins at 18:30. Please have your Social Pass ready on your mobile device." 
      },
      { 
        question: "Can I transfer my ticket?", 
        answer: "No. Each pass is uniquely tied to your Instagram handle for security and social verification." 
      }
    ]
  },

  // Trailer Section Content
  trailerSection: {
    heading: "Visual Teaser",
    description: "A glimpse into the atmosphere of our world premiere.",
    videoTitle: "Official Teaser",
    videoStats: "Exclusive Preview • 4.2M Views"
  },

  // Gallery
  heroImage: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=2000",
  galleryTitle: "Production Gallery",
  galleryImages: [
    'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1542204172-3f1395561a37?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1517604401871-10196852e04d?auto=format&fit=crop&q=80&w=600',
  ],

  // Pricing & Seating
  pricing: {
    basePrice: 15,
    currency: "$"
  },
  seating: {
    rows: ['A', 'B', 'C', 'D'],
    seatsPerRow: 6,
  },
  countdownSection: {
    heading: "T-Minus Premiere",
    subheading: "The digital countdown to history."
  }
};
