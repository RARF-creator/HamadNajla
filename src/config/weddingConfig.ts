export interface VenueInfo {
  id: 'starting-location' | 'wedding-venue';
  roleLabel: string;
  name: string;
  city: string;
  googleMapsUrl: string;
  qrImagePath: string;
  qrLabel: string;
}

export interface WeddingConfig {
  couple: {
    groom: string;
    bride: string;
    monogram: string;
  };
  host: {
    name: string;
    roleLabel: string;
    closingSignOff: string;
  };
  islamicOpening: {
    arabicBismillah: string;
    englishBismillah: string;
    tagline: string;
  };
  date: {
    dayOfWeek: string;
    fullDate: string;
    hijriDate: string;
    inshaAllah: string;
    targetIsoKolkata: string;
    timezone: string;
  };
  venues: {
    startingLocation: VenueInfo;
    weddingVenue: VenueInfo;
  };
  dua: {
    title: string;
    transliterationLine1: string;
    transliterationLine2: string;
    meaning: string;
  };
  invitationCopy: {
    openingLine1: string;
    openingLine2: string;
    bodyLine: string;
    closingLine1: string;
    closingLine2: string;
    closingLine3: string;
  };
  audio: {
    filename: string;
    path: string;
    defaultVolume: number;
  };
}

export const weddingConfig: WeddingConfig = {
  couple: {
    groom: 'Mohamed Hamad',
    bride: 'Fathima Najla',
    monogram: 'H & N',
  },
  host: {
    name: 'Fahad Malik',
    roleLabel: 'Invited personally by Fahad Malik',
    closingSignOff: 'With love and warm regards,',
  },
  islamicOpening: {
    arabicBismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    englishBismillah: 'In the Name of Allah, The Most Beneficent, The Most Merciful.',
    tagline: 'An Invitation to Celebrate a Beautiful Beginning',
  },
  date: {
    dayOfWeek: 'Sunday',
    fullDate: '10 January 2027',
    hijriDate: "2nd Sha'ban, 1448",
    inshaAllah: 'In Sha Allah',
    targetIsoKolkata: '2027-01-10T00:00:00+05:30',
    timezone: 'Asia/Kolkata',
  },
  venues: {
    startingLocation: {
      id: 'starting-location',
      roleLabel: "Groom's Starting Location",
      name: 'SPM Hall',
      city: 'Colachel',
      googleMapsUrl:
        'https://www.google.com/maps/dir/?api=1&destination=SPM+Hall+Colachel+Tamil+Nadu',
      qrImagePath: '/assets/qr/spm-hall-qr.png',
      qrLabel: 'S.P.M Hall',
    },
    weddingVenue: {
      id: 'wedding-venue',
      roleLabel: 'Wedding Venue',
      name: 'SS Auditorium',
      city: 'Colachel',
      googleMapsUrl:
        'https://www.google.com/maps/dir/?api=1&destination=SS+Auditorium+Colachel+Tamil+Nadu',
      qrImagePath: '/assets/qr/ss-auditorium-qr.png',
      qrLabel: 'S.S Auditorium',
    },
  },
  dua: {
    title: 'A Blessing for the Couple',
    transliterationLine1: 'Barakallahu lakuma Wa baraka,',
    transliterationLine2: "Alaikuma Wa Jama'a Bainakuma Fi Khair",
    meaning:
      'May Allah shower His blessings upon you and may Allah unite you both together in goodness.',
  },
  invitationCopy: {
    openingLine1: 'With the blessings of Almighty Allah and our beloved family,',
    openingLine2:
      'it gives me immense pleasure to invite you and your family to celebrate the Nikah ceremony of my beloved brother.',
    bodyLine:
      'Your gracious presence, prayers and blessings would mean a lot to our family as we celebrate this beautiful beginning.',
    closingLine1: 'Your Presence Would Make Our Celebration More Special',
    closingLine2:
      'Your prayers, blessings and presence will make this occasion even more memorable for our family.',
    closingLine3:
      'Looking forward to celebrating this beautiful occasion with you and your family.',
  },
  audio: {
    filename: 'Nazar_Lagi_Song_49f5805c.mp3',
    path: '/assets/aistudio/Nazar_Lagi_Song_49f5805c.mp3',
    defaultVolume: 0.12,
  },
};
