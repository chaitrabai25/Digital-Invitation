export const defaultWeddingConfig = {
  theme: 'royal-wine', // "royal-wine" | "classic-rani" | "emerald-gold"
  ganeshaMantra: '|| ಶ್ರೀ ಗಣೇಶಾಯ ನಮಃ ||',
  ganeshaSubtitle: 'Om Sri Ganeshaya Namah',
  blessing: 'ಶುಭ ವಿವಾಹ',
  groomFirstName: 'Aarav',
  brideFirstName: 'Meera',
  inviteLine: 'Joyfully invite you to share in our sacred union & blessings',
  familyIntro: 'With Divine Blessings',
  displayDate: 'Sunday, 14 February 2027',
  displayCity: 'Bengaluru',
  muhurthamISO: '2027-02-14T09:45:00+05:30',
  heroPhoto:
    'https://images.unsplash.com/photo-1583939003579-730e918a45a?auto=format&fit=crop&w=900&q=80',
  families: {
    groomLabel: "THE GROOM'S FAMILY",
    groomParents: 'Smt. Kavitha & Sri. Rajesh Rao',
    groomPlace: 'Mysuru',
    brideLabel: "THE BRIDE'S FAMILY",
    brideParents: 'Smt. Lakshmi & Sri. Suresh Shetty',
    bridePlace: 'Bengaluru',
  },
  events: [
    {
      id: 'ev-haldi',
      title: 'Haldi Ceremony',
      date: 'Friday, 12 February 2027',
      time: '10:30 AM',
      venue: 'Family Residence Lawn',
      dressCode: 'Sunshine Yellow',
      image:
        'https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=800&q=80',
      featured: false,
    },
    {
      id: 'ev-reception',
      title: 'Sangeet & Evening Reception',
      date: 'Saturday, 13 February 2027',
      time: '7:00 PM onwards',
      venue: 'Sri Shubham Kalyana Mantapa',
      dressCode: 'Royal Evening Attire',
      image:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
      featured: false,
    },
    {
      id: 'ev-wedding',
      title: 'Wedding Muhurtham',
      date: 'Sunday, 14 February 2027',
      time: '09:45 AM to 10:30 AM',
      venue: 'Sri Shubham Kalyana Mantapa',
      dressCode: 'Traditional Silk',
      image:
        'https://images.unsplash.com/photo-1583939003579-730e918a45a?auto=format&fit=crop&w=800&q=80',
      featured: true,
    },
  ],
  venue: {
    name: 'Sri Shubham Kalyana Mantapa',
    address: '123 Temple Road, Jayanagar 4th Block, Bengaluru, Karnataka 560011',
    city: 'Bengaluru',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Jayanagar+4th+Block+Bengaluru',
    photo:
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80',
  },
  gallery: [
    {
      id: 'g-1',
      url: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=700&q=80',
      caption: 'Together forever',
    },
    {
      id: 'g-2',
      url: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=700&q=80',
      caption: 'Golden hour promise',
    },
    {
      id: 'g-3',
      url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=700&q=80',
      caption: 'Smiles & laughter',
    },
    {
      id: 'g-4',
      url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=700&q=80',
      caption: 'Our story begins',
    },
    {
      id: 'g-5',
      url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=700&q=80',
      caption: 'Hand in hand',
    },
    {
      id: 'g-6',
      url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=700&q=80',
      caption: 'Forever & always',
    },
  ],
  rsvp: {
    deadline: '10 February 2027',
    whatsappNumber: '919999999999',
  },
  thankYou: {
    title: 'Thank You & Blessings',
    message:
      'Your love, gracious presence, and heartfelt blessings make our celebration complete as we begin our new life together.',
    signOff: 'With warmth & gratitude, Aarav, Meera & Families',
    photo:
      'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=900&q=80',
  },
  music: {
    enabled: true,
    title: 'Chandada Kampina Arishina Chandada',
    subtitle: 'Kannada Wedding Melody',
    audioUrl: '',
    autoplayOnOpen: true,
  },
};
