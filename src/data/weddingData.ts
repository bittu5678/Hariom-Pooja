import heroImg from "@/assets/wedding-hero.jpg";
import groomPortrait from "@/assets/images/royal_indian_groom_1795604385254.jpeg";
import bridePortrait from "@/assets/images/royal_indian_bride_1795604385448.jpg.jpeg";
import g1 from "@/assets/gallery-1.jpeg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpeg";
import g5 from "@/assets/gallery-5.jpeg";
import g6 from "@/assets/gallery-6.jpg";
import g7 from "@/assets/gallery-7.jpg";
import g8 from "@/assets/gallery-8.jpeg";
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
  id?: string;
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
    audioUrl: "/audio/WhatsApp%20Audio%202026-11-26%20at%204.31.55%20PM%20copy.mp4",
    isAudioPlaceholder: false,
    trackLabel: "Royal Background Music",
    mediaSource: "Uploaded audio — Background music",
    defaultVolume: 0.35,
  },
};

export const WEDDING_DATA: WeddingConfig = {
  envelope: {
    title: "Yadav Parivar",
    subtitle: "Shubh Vivah · Hariom ♥ Pooja",
    buttonLabel: "Open Your Invitation",
    letterHeading: "॥ श्री गणेशाय नमः ॥",
    letterNote:
      "Yadav Parivar cordially invites you to the sacred wedding celebrations of Hariom & Pooja. Your blessings and presence will make our joy complete.",
  },
  couple: {
    groomName: "Hariom",
    brideName: "Pooja",
    groomImage: groomPortrait,
    brideImage: bridePortrait,
    couplePhoto: "",
    monogram: "H ♥ P",
    hashtag: "#HariomWedsPooja",
    groomParents: "Son of Shri Virendra Yadav",
    brideParents: "Daughter of Shri Vinod Yadav",
  },
  invitationCard: {
    showGaneshEmblem: true,
    title: "Wedding Invitation",
    leadLine: "Yadav Parivar warmly invites you to the wedding of",
    heartfeltMessage:
      "With the blessings of Lord Ganesha and our elders, we invite you and your family to grace the wedding ceremonies of Hariom and Pooja with your presence and aashirwad.",
  },
  dates: {
    ceremonyISO: "2027-04-21T19:00:00",
    ceremonyEndISO: "2027-04-21T23:30:00",
    displayDate: "21 April 2027",
    city: "Bahadurgarh Road, Jhaudiman-Goykhas",
  },
  welcome: {
    celebrationKicker: "A Celebration of Love",
    togetherLabel: "Hariom ♥ Pooja",
    journeySubtitle: "Two Souls, One Beautiful Journey",
    enterButtonLabel: "✦ Enter Wedding Celebration ✦",
  },
  hero: {
    kicker: "Yadav Parivar invites you with love",
    image: heroImg,
    ctaLabel: "Explore the Celebrations",
  },
  mandap: {
    kicker: "The Sacred Mandap",
    title: "Shubh Vivah & Vedic Pheras",
    muhuratLabel: "21 April 2027 · Shubh Vivah",
    ritualNote:
      "Haldi & Mehendi on 20 April 2027. Sadi (Wedding) on 21 April 2027. Vidai on 22 April 2027. Venue: Sai Kripa Palace, Bahadurgarh Road, opposite Badhua Mor, Jhaudiman-Goykhas.",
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
      "Yadav Parivar invites you with joy to celebrate the union of Hariom (S/o Shri Virendra Yadav) and Pooja (D/o Shri Vinod Yadav).",
      "Your presence, warm wishes, and blessings will make our Haldi, Mehendi, Sadi, and Vidai ceremonies truly memorable.",
    ],
    specialBlessing:
      "May Lord Ganesha bless Hariom and Pooja with a lifetime of love, happiness, and prosperity.",
    signature: "With love & warm regards, Yadav Parivar",
  },
  events: [
    {
      id: "haldi",
      name: "Haldi & Mehendi",
      sceneTitle: "Haldi & Mehendi Ceremony",
      date: "20 April 2027",
      time: "Day",
      venue: "Sai Kripa Palace, Bahadurgarh Road, Opposite Badhua Mor, Jhaudiman-Goykhas",
      attire: "",
      description: "Traditional Haldi & Mehendi rituals with family and friends.",
      highlights: [],
      accentColor: "#B7791F",
      badgeBg: "#FEF3C7",
      icon: "haldi",
      ...CEREMONY_MEDIA.haldi,
    },
    {
      id: "mehendi",
      name: "Mehendi",
      sceneTitle: "Mehendi Celebration",
      date: "20 April 2027",
      time: "Day",
      venue: "Sai Kripa Palace, Bahadurgarh Road, Opposite Badhua Mor, Jhaudiman-Goykhas",
      attire: "",
      description: "Mehendi ceremony with music and joy.",
      highlights: [],
      accentColor: "#276749",
      badgeBg: "#E6F4EA",
      icon: "mehendi",
      ...CEREMONY_MEDIA.mehendi,
    },
    {
      id: "sangeet",
      name: "Sangeet",
      sceneTitle: "Pre-Wedding Celebration",
      date: "20 April 2027",
      time: "Evening",
      venue: "Sai Kripa Palace, Bahadurgarh Road, Opposite Badhua Mor, Jhaudiman-Goykhas",
      attire: "",
      description: "Musical evening with family.",
      highlights: [],
      accentColor: "#4A0718",
      badgeBg: "#F9E6EC",
      icon: "sangeet",
      ...CEREMONY_MEDIA.sangeet,
    },
    {
      id: "ceremony",
      name: "Sadi (Wedding)",
      sceneTitle: "Hariom weds Pooja",
      date: "21 April 2027",
      time: "Shubh Muhurat",
      venue: "Sai Kripa Palace, Bahadurgarh Road, Opposite Badhua Mor, Jhaudiman-Goykhas",
      attire: "",
      description: "The sacred wedding ceremony of Hariom & Pooja.",
      highlights: [],
      accentColor: "#70152C",
      badgeBg: "#FCE8EC",
      icon: "ceremony",
      ...CEREMONY_MEDIA.ceremony,
    },
    {
      id: "reception",
      name: "Vidai",
      sceneTitle: "Vidai Ceremony",
      date: "22 April 2027",
      time: "As per rituals",
      venue: "Sai Kripa Palace, Bahadurgarh Road, Opposite Badhua Mor, Jhaudiman-Goykhas",
      attire: "",
      description: "Emotional Vidai ceremony of Pooja with blessings.",
      highlights: [],
      accentColor: "#8C6726",
      badgeBg: "#F7EFE0",
      icon: "reception",
      ...CEREMONY_MEDIA.reception,
    },
  ],
  gallery: [
    { src: g1, alt: "Wedding memory 1", caption: "Cherished Moment", category: "Ceremony", w: 1024, h: 1024 },
    { src: g4, alt: "Wedding memory 4", caption: "Beautiful Memories", category: "Ceremony", w: 1024, h: 768 },
    { src: g5, alt: "Wedding memory 5", caption: "Haldi Moments", category: "Rituals", w: 768, h: 1024 },
    { src: g8, alt: "Wedding memory 8", caption: "Shared Laughter", category: "Portraits", w: 768, h: 1024 },
    { src: g2, alt: "Mehendi patterns", caption: "Mehendi Artistry", category: "Rituals", w: 1024, h: 768 },
    { src: g3, alt: "Couple silhouette", caption: "Golden Hour", category: "Portraits", w: 1024, h: 1024 },
    { src: g6, alt: "Wedding rings", caption: "Sacred Promise", category: "Ceremony", w: 1024, h: 1024 },
    { src: g7, alt: "Sangeet lights", caption: "Sangeet Lights", category: "Ceremony", w: 1024, h: 768 },
    { src: g9, alt: "Wedding mandap", caption: "The Mandap", category: "Ceremony", w: 1024, h: 768 },
  ],
  venue: {
    name: "Sai Kripa Palace",
    addressLine: "Bahadurgarh Road, Opposite Badhua Mor, Jhaudiman-Goykhas",
    cityPostal: "Bahadurgarh Road",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Sai%20Kripa%20Palace%20Bahadurgarh%20Road&t=&z=14&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Sai+Kripa+Palace+Bahadurgarh+Road",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Sai+Kripa+Palace+Bahadurgarh+Road",
    nearbyHotels: [],
    parkingInfo: "",
    transportationGuidance: "",
    contactPerson: "Yadav Parivar",
    contactPhone: "9919606715, 6307619207, 6394928949",
  },
  music: {
    ...CEREMONY_MEDIA.ambient,
  },
  footer: {
    thankYouMessage:
      "Thank you for being part of our celebration. Your presence and blessings mean the world to Yadav Parivar.",
    familySignoff:
      "Yadav Parivar · Sai Kripa Palace, Bahadurgarh Road · Contact: 9919606715, 6307619207, 6394928949",
  },
};