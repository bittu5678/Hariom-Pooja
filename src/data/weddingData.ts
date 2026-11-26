import heroImg from "@/assets/wedding-hero.jpg";
import groomPortrait from "@/assets/images/royal_indian_groom_1795604385254.jpg";
import bridePortrait from "@/assets/images/royal_indian_bride_1795604385448.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import g7 from "@/assets/gallery-7.jpg";
import g8 from "@/assets/gallery-8.jpg";
import g9 from "@/assets/gallery-9.jpg";
import haldiPoster from "@/assets/images/haldi_ceremony_cinema_1795608185200.jpg";
import mehendiPoster from "@/assets/images/mehendi_ceremony_cinema_1795608187030.jpg";
import sangeetPoster from "@/assets/images/sangeet_ceremony_cinema_1795608187230.jpg";
import ceremonyPoster from "@/assets/images/wedding_pheras_cinema_1795608186531.jpg";
import receptionPoster from "@/assets/images/reception_ceremony_cinema_1795608188981.jpg";

export type EventIconType = "haldi" | "mehendi" | "sangeet" | "ceremony" | "reception";

export interface WeddingEventItem {
  id: string;
  name: string;
  sceneTitle: string;
  date: string;
  time: string;
  venue: string;
  attire?: string;
  description: string;
  highlights: string[];
  accentColor: string;
  badgeBg: string;
  icon: EventIconType;
  videoUrl: string;
  isVideoPlaceholder?: boolean;
  posterUrl: string;
  audioUrl: string;
  isAudioPlaceholder?: boolean;
  musicLabel: string;
  mediaSource?: string;
  defaultVolume?: number;
  videoFit?: "contain" | "cover" | "fill";
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  category?: string;
  w: number;
  h: number;
}

export interface NearbyHotel {
  name: string;
  distance: string;
  note?: string;
}

export interface WeddingConfig {
  envelope: {
    title: string;
    subtitle: string;
    buttonLabel: string;
    letterHeading: string;
    letterNote: string;
  };
  couple: {
    groomName: string;
    brideName: string;
    groomImage: string;
    brideImage: string;
    couplePhoto: string;
    monogram: string;
    hashtag: string;
    groomParents: string;
    brideParents: string;
  };
  invitationCard: {
    showGaneshEmblem: boolean;
    title: string;
    leadLine: string;
    heartfeltMessage: string;
  };
  dates: {
    ceremonyISO: string;
    ceremonyEndISO: string;
    displayDate: string;
    city: string;
  };
  welcome: {
    celebrationKicker: string;
    togetherLabel: string;
    journeySubtitle: string;
    enterButtonLabel: string;
  };
  hero: {
    kicker: string;
    image: string;
    ctaLabel: string;
  };
  mandap: {
    kicker: string;
    title: string;
    muhuratLabel: string;
    ritualNote: string;
    videoUrl: string;
    isVideoPlaceholder?: boolean;
    posterUrl: string;
    audioUrl: string;
    isAudioPlaceholder?: boolean;
    musicLabel: string;
    mediaSource?: string;
    defaultVolume?: number;
    videoFit?: "contain" | "cover" | "fill";
  };
  blessings: {
    sanskritOpening: string;
    heading: string;
    messageParagraphs: string[];
    specialBlessing: string;
    signature: string;
  };
  events: WeddingEventItem[];
  gallery: GalleryPhoto[];
  venue: {
    name: string;
    addressLine: string;
    cityPostal: string;
    mapEmbedUrl: string;
    directionsUrl: string;
    googleMapsUrl: string;
    nearbyHotels: NearbyHotel[];
    parkingInfo: string;
    transportationGuidance: string;
    contactPerson: string;
    contactPhone: string;
  };
  music: {
    audioUrl: string;
    isAudioPlaceholder?: boolean;
    trackLabel: string;
    mediaSource?: string;
    defaultVolume?: number;
  };
  footer: {
    thankYouMessage: string;
    familySignoff: string;
  };
}

export const CEREMONY_MEDIA: Record<
  EventIconType,
  {
    videoUrl: string;
    isVideoPlaceholder: boolean;
    posterUrl: string;
    audioUrl: string;
    isAudioPlaceholder: boolean;
    musicLabel: string;
    mediaSource: string;
    defaultVolume: number;
    videoFit: "contain" | "cover" | "fill";
  }
> & {
  ambient: {
    audioUrl: string;
    isAudioPlaceholder: boolean;
    trackLabel: string;
    mediaSource: string;
    defaultVolume: number;
  };
} = {
  haldi: {
    videoUrl: "/videos/haldi.mp4",
    isVideoPlaceholder: false,
    posterUrl: haldiPoster,
    audioUrl: "/audio/haldi%20song.mpeg",
    isAudioPlaceholder: false,
    musicLabel: "Haldi Folk Melody",
    mediaSource: "Uploaded audio — Haldi ceremony music",
    defaultVolume: 0.7,
    videoFit: "cover",
  },
  mehendi: {
    videoUrl: "/videos/mehandi.mp4",
    isVideoPlaceholder: false,
    posterUrl: mehendiPoster,
    audioUrl: "/audio/mehandi%20song.mpeg",
    isAudioPlaceholder: false,
    musicLabel: "Mehendi Garden Strings",
    mediaSource: "Uploaded audio — Mehendi ceremony music",
    defaultVolume: 0.7,
    videoFit: "cover",
  },
  sangeet: {
    videoUrl: "/videos/sangeet_video.mp4",
    isVideoPlaceholder: false,
    posterUrl: sangeetPoster,
    audioUrl: "/audio/sangaart_song.mpeg",
    isAudioPlaceholder: false,
    musicLabel: "Sangeet Celebration Rhythm",
    mediaSource: "Uploaded audio — Sangeet ceremony music",
    defaultVolume: 0.75,
    videoFit: "contain",
  },
  ceremony: {
    videoUrl: "/videos/ceremony.mp4", 
    isVideoPlaceholder: false,
    posterUrl: ceremonyPoster,
    audioUrl: "/audio/wedding_cermanysong.mpeg",
    isAudioPlaceholder: false,
    musicLabel: "Sacred Shehnai & Pheras",
    mediaSource: "Uploaded audio — Wedding ceremony music",
    defaultVolume: 0.65,
    videoFit: "cover",
  },
  reception: {
    videoUrl: "/videos/reception_video.mp4",
    isVideoPlaceholder: false,
    posterUrl: receptionPoster,
    audioUrl: "/audio/reception.mpeg",
    isAudioPlaceholder: false,
    musicLabel: "Royal Reception Melody",
    mediaSource: "Uploaded audio — Reception ceremony music",
    defaultVolume: 0.7,
    videoFit: "cover",
  },
  ambient: {
    // 👇 Yahaan aapka naya gaana add kar diya gaya hai (%20 ka dhyan rakha gaya hai) 👇
    audioUrl: "/audio/WhatsApp%20Audio%202026-11-26%20at%204.31.55%20PM%20copy.mp4",
    isAudioPlaceholder: false,
    trackLabel: "Royal Background Music",
    mediaSource: "Uploaded audio — Background music",
    defaultVolume: 0.35,
  },
};

export const WEDDING_DATA: WeddingConfig = {
  envelope: {
    title: "A Royal Invitation",
    subtitle: "Shubh Vivah · Palace Wedding Celebration",
    buttonLabel: "Open Your Invitation",
    letterHeading: "With Immense Joy",
    letterNote: "Our families cordially invite you to witness a sacred union of two hearts.",
  },
  couple: {
    groomName: "Vikram",
    brideName: "Anjali",
    groomImage: groomPortrait,
    brideImage: bridePortrait,
    couplePhoto: "",
    monogram: "V & A",
    hashtag: "#VikramWedsAnjali",
    groomParents: "Son of Smt. Kavita & Shri Rajeshwar Sharma",
    brideParents: "Daughter of Smt. Sunita & Shri Mahendra Verma",
  },
  invitationCard: {
    showGaneshEmblem: true,
    title: "Wedding Invitation",
    leadLine: "We are delighted to invite you to the wedding ceremony of",
    heartfeltMessage:
      "As two souls unite in sacred harmony, your presence, smiles, and blessings will make this celebration truly unforgettable for both our families.",
  },
  dates: {
    ceremonyISO: "2026-12-12T18:00:00",
    ceremonyEndISO: "2026-12-12T23:30:00",
    displayDate: "December 12, 2026",
    city: "Udaipur, Rajasthan",
  },
  welcome: {
    celebrationKicker: "A Celebration of Love",
    togetherLabel: "Together Forever",
    journeySubtitle: "Two Souls, One Beautiful Journey",
    enterButtonLabel: "✦ Enter Wedding Celebration ✦",
  },
  hero: {
    kicker: "Together with our families",
    image: heroImg,
    ctaLabel: "Explore the Celebrations",
  },
  mandap: {
    kicker: "The Sacred Mandap",
    title: "Vedic Pheras & Sacred Fire",
    muhuratLabel: "Shubh Muhurat · 6:00 PM onwards · December 12, 2026",
    ritualNote:
      "Beneath fragrant marigold garlands, glowing brass lamps, and carved palace arches, seven sacred vows unite two families in lifelong harmony.",
    videoUrl: CEREMONY_MEDIA.ceremony.videoUrl,
    isVideoPlaceholder: CEREMONY_MEDIA.ceremony.isVideoPlaceholder,
    posterUrl: CEREMONY_MEDIA.ceremony.posterUrl,
    audioUrl: CEREMONY_MEDIA.ceremony.audioUrl,
    isAudioPlaceholder: CEREMONY_MEDIA.ceremony.isAudioPlaceholder,
    musicLabel: CEREMONY_MEDIA.ceremony.musicLabel,
    mediaSource: CEREMONY_MEDIA.ceremony.mediaSource,
    defaultVolume: CEREMONY_MEDIA.ceremony.defaultVolume,
    videoFit: CEREMONY_MEDIA.ceremony.videoFit,
  },
  blessings: {
    sanskritOpening: "॥ श्री गणेशाय नमः ॥",
    heading: "With the Blessings of Our Families",
    messageParagraphs: [
      "With grateful hearts and joyous anticipation, our families invite you to grace the wedding celebrations of Vikram and Anjali.",
      "Your presence, warm wishes, and blessings will fill every ceremony—from morning Haldi and Mehendi to the sacred Pheras—with everlasting warmth.",
    ],
    specialBlessing:
      "May Lord Ganesha shower endless peace, prosperity, and togetherness upon the couple as they embark on their sacred journey.",
    signature: "With love & warm regards, The Sharma & Verma Families",
  },
  events: [
    {
      id: "haldi",
      name: "Haldi",
      sceneTitle: "Haldi – A Day Full of Happiness",
      date: "December 11, 2026",
      time: "10:00 AM",
      venue: "Courtyard Lawn, Taj Aravali",
      attire: "",
      description: "",
      highlights: [],
      accentColor: "#B7791F",
      badgeBg: "#FEF3C7",
      icon: "haldi",
      ...CEREMONY_MEDIA.haldi,
    },
    {
      id: "mehendi",
      name: "Mehendi",
      sceneTitle: "Mehendi – A Celebration of Love",
      date: "December 11, 2026",
      time: "2:30 PM",
      venue: "Aravali Garden Terrace",
      attire: "",
      description: "",
      highlights: [],
      accentColor: "#276749",
      badgeBg: "#E6F4EA",
      icon: "mehendi",
      ...CEREMONY_MEDIA.mehendi,
    },
    {
      id: "sangeet",
      name: "Sangeet",
      sceneTitle: "Sangeet – Music, Dance & Celebration",
      date: "December 11, 2026",
      time: "7:30 PM",
      venue: "Darbar Pavilion",
      attire: "",
      description: "",
      highlights: [],
      accentColor: "#4A0718",
      badgeBg: "#F9E6EC",
      icon: "sangeet",
      ...CEREMONY_MEDIA.sangeet,
    },
    {
      id: "ceremony",
      name: "Wedding Ceremony",
      sceneTitle: "Seven Sacred Vows, One Lifetime of Togetherness.",
      date: "December 12, 2026",
      time: "6:00 PM",
      venue: "Royal Mandap Courtyard",
      attire: "",
      description: "",
      highlights: [],
      accentColor: "#70152C",
      badgeBg: "#FCE8EC",
      icon: "ceremony",
      ...CEREMONY_MEDIA.ceremony,
    },
    {
      id: "reception",
      name: "Reception",
      sceneTitle: "Reception – Celebrating Togetherness",
      date: "December 13, 2026",
      time: "8:00 PM",
      venue: "The Grand Crystal Ballroom",
      attire: "",
      description: "",
      highlights: [],
      accentColor: "#8C6726",
      badgeBg: "#F7EFE0",
      icon: "reception",
      ...CEREMONY_MEDIA.reception,
    },
  ],
  gallery: [
    { src: g1, alt: "Bridal portrait in traditional crimson lehenga and gold jewelry", caption: "Bridal Radiance", category: "Portraits", w: 768, h: 1024 },
    { src: g2, alt: "Intricate mehendi henna patterns on hands", caption: "Mehendi Artistry", category: "Rituals", w: 1024, h: 768 },
    { src: g3, alt: "Couple silhouette together at golden sunset", caption: "Golden Hour", category: "Portraits", w: 1024, h: 1024 },
    { src: g4, alt: "Fresh marigold garlands and rose petals", caption: "Marigold & Rose", category: "Rituals", w: 1024, h: 768 },
    { src: g5, alt: "Joyful haldi ceremony celebration", caption: "Haldi Morning", category: "Rituals", w: 768, h: 1024 },
    { src: g6, alt: "Wedding rings resting delicately on rose petals", caption: "Sacred Promise", category: "Ceremony", w: 1024, h: 1024 },
    { src: g7, alt: "Sangeet evening illuminated with warm fairy lights", caption: "Sangeet Lights", category: "Ceremony", w: 1024, h: 768 },
    { src: g8, alt: "Couple smiling and laughing together", caption: "Shared Laughter", category: "Portraits", w: 768, h: 1024 },
    { src: g9, alt: "Floral wedding mandap with flowing ivory drapes", caption: "The Mandap", category: "Ceremony", w: 1024, h: 768 },
  ],
  venue: {
    name: "Taj Aravali Resort & Spa",
    addressLine: "Near Kodiyat Main Road, Bujra",
    cityPostal: "Udaipur, Rajasthan 313031",
    mapEmbedUrl: "https://maps.google.com/maps?q=Taj%20Aravali%20Resort%20Udaipur&t=&z=14&ie=UTF8&iwloc=&output=embed",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Taj+Aravali+Resort+%26+Spa+Udaipur",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Taj+Aravali+Resort+%26+Spa+Udaipur",
    nearbyHotels: [],
    parkingInfo: "",
    transportationGuidance: "",
    contactPerson: "",
    contactPhone: "",
  },
  music: {
    ...CEREMONY_MEDIA.ambient,
  },
  footer: {
    thankYouMessage: "Thank you for filling our lives with love, blessings, and cherished memories. We look forward to celebrating together.",
    familySignoff: "Warmly hosted by the Sharma & Verma Families",
  },
};