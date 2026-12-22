export interface WeddingEvent {
  id: string;
  titleEn: string;
  titleTe: string;
  dayDateEn: string;
  dayDateTe: string;
  timeEn: string;
  timeTe: string;
  lagnamEn?: string;
  lagnamTe?: string;
  placeEn: string;
  placeTe: string;
  addressEn: string;
  addressTe: string;
  descriptionEn: string;
  descriptionTe: string;
  attireEn: string;
  attireTe: string;
  swatchColors: string[];
  image: string;
  motif: 'kalash' | 'mandapam' | 'mangalsutra' | 'talambralu';
}

export interface CouplePhoto {
  id: string;
  src: string;
  titleEn: string;
  titleTe: string;
  captionEn: string;
  captionTe: string;
  objectPosition: string;
}

export const WEDDING_CONFIG = {
  crestInitials: {
    first: 'R',
    second: 'S',
  },

  // Exact auspicious invocations from the printed Telugu & English wedding card
  auspicious: {
    enLine: 'Sreenasthu · Shubhamasthu · Avignamasthu',
    teLine: 'శ్రీ లక్ష్మీ! · శుభమస్తు!! · శ్రీ గణేశాయ నమః!!',
    teShloka: 'మాంగల్యం తంతునానేన మమ జీవన హేతునా | కంఠే బధ్నామి సుభగే త్వం జీవ శరదాం శతమ్ ॥',
    teShlokaMeaning: 'With this sacred thread, the essence of my life, I unite with you for a hundred blessed years.',
    headingEn: 'Wedding Invitation',
    headingTe: 'వివాహ మహోత్సవ ఆహ్వాన పత్రిక',
    shubhaVivahamTe: 'శుభ వివాహం',
    shubhaVivahamEn: 'Shubha Vivaham',
  },

  inviteLines: {
    en: 'We solicit your gracious presence with family and friends on the auspicious occasion of the marriage of our Only Daughter',
    te: 'మా ఏకైక పుత్రిక వివాహ మహోత్సవమునకు తాము సకుటుంబ సపరివార సమేతంగా విచ్చేసి నూతన వధూవరులను ఆశీర్వదించవలసిందిగా కోరుచున్నాము.',
    warmTe: 'మీ రాకయే మాకు పరమానందం · మీ ఆశీర్వాదమే మాకు అమూల్యమైన కానుక.',
    warmEn: 'Your presence and heartfelt blessings are the greatest gift for the couple.',
  },

  bride: {
    prefixEn: 'Chi. Sow.',
    nameEn: 'Radhika',
    prefixTe: 'చి.సౌ.',
    nameTe: 'రాధిక',
    relationEn: 'Only Daughter of',
    relationTe: 'మా కుమార్తె',
    parentsEn: 'Smt. Varada Devamma & Sri Varada Dasharatha',
    parentsTe: 'శ్రీమతి వరద దేవమ్మ & శ్రీ వరద దశరథ',
    residenceEn: 'Vill. Dammayapally, Md. Koilkonda, Dist. Mahabubnagar',
    residenceTe: 'గ్రా. డమ్మాయపల్లి, మం. కోయిల్‌కొండ, జి. మహబూబ్‌నగర్',
  },

  groom: {
    prefixEn: 'Chi.',
    nameEn: 'Srinivasulu',
    prefixTe: 'చి.',
    nameTe: 'శ్రీనివాసులు గారు',
    relationEn: 'Eldest Son of',
    relationTe: 'వరుడు',
    parentsEn: 'Late Smt. Darpally Souramma & Sri Darpally Balakrishnaiah',
    parentsTe: 'కీ.శే. శ్రీమతి దర్పల్లి సౌరమ్మ & శ్రీ దర్పల్లి బాలకృష్ణయ్య',
    residenceEn: 'R/o. Dachakpally, Mdl. Hanwada, Dist. Mahabubnagar',
    residenceTe: 'దాచక్పల్లి గ్రామ నివాసి, మం. హన్వాడ, జి. మహబూబ్‌నగర్',
    lineageFullEn: 'Eldest S/o Late Darpally Souramma – Sri Darpally Balakrishnaiah, R/o. Dachakpally',
    lineageFullTe: 'కీ.శే. శ్రీమతి దర్పల్లి సౌరమ్మ – శ్రీ దర్పల్లి బాలకృష్ణయ్య గారి పెద్ద కుమారుడు, దాచక్పల్లి',
  },

  sumuhurtham: {
    isoTarget: '2026-12-04T08:52:00+05:30',
    endIsoTarget: '2026-12-04T11:30:00+05:30',
    dayDateEn: 'Friday, 04th December 2026',
    dayDateTe: 'శుక్రవారం, 04 డిసెంబర్ 2026',
    timeEn: '08:52 AM IST',
    timeTe: 'ఉ॥ గం॥ 08:52 లకు',
    lagnamEn: 'Dhanur Lagnam',
    lagnamTe: 'ధనుర్ లగ్నము',
  },

  prathanam: {
    isoStart: '2026-12-03T09:30:00+05:30',
    isoEnd: '2026-12-03T12:00:00+05:30',
    dayDateEn: 'Thursday, 03rd December 2026',
    dayDateTe: 'గురువారం, 03 డిసెంబర్ 2026',
    timeEn: '09:30 AM IST',
    timeTe: 'ఉ॥ గం॥ 09:30 లకు',
    placeEn: 'Bride Residence (Our Residence)',
    placeTe: 'మా స్వగృహమందు (వధువు నివాసము)',
    addressEn: 'Vill. Dammayapally, Md. Koilkonda, Dist. Mahabubnagar, Telangana',
    addressTe: 'గ్రా. డమ్మాయపల్లి, మం. కోయిల్‌కొండ, జి. మహబూబ్‌నగర్, తెలంగాణ',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dammayapally+Koilkonda+Mahabubnagar+Telangana',
  },

  venue: {
    nameEn: 'Groom Residence · Kalyana Vedika',
    nameTe: 'కళ్యాణ వేదిక · వరుని స్వగృహము',
    shortEn: 'Dachakpally, Hanwada, Mahabubnagar',
    shortTe: 'దాచక్పల్లి, హన్వాడ, మహబూబ్‌నగర్',
    addressEn: 'Vill. Dachakpally, Mdl. Hanwada, Dist. Mahabubnagar, Telangana',
    addressTe: 'దాచక్పల్లి గ్రామము, మం. హన్వాడ, జి. మహబూబ్‌నగర్, తెలంగాణ',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dachakpally+Hanwada+Mahabubnagar+Telangana',
  },

  hosts: {
    headingEn: "Your's",
    headingTe: 'తమ ఆత్మీయులు',
    namesEn: 'Smt. Varada Devamma & Sri Varada Dasharatha',
    namesTe: 'శ్రీమతి వరద దేవమ్మ – శ్రీ వరద దశరథ',
    addressEn: 'Vill. Dammayapally, Md. Koilkonda, Dist. Mahabubnagar',
    addressTe: 'గ్రా. డమ్మాయపల్లి, మం. కోయిల్‌కొండ, జి. మహబూబ్‌నగర్',
    complimentsHeadingEn: 'With best compliments from',
    complimentsHeadingTe: 'శుభాకాంక్షలతో',
    complimentsEn: 'V. Hanmanthu, K. Chandrappa, K. Yadaiah, K. Balraj and Near & Dear',
    complimentsTe: 'వి. హన్మంతు, కె. చంద్రప్ప, కె. యాదయ్య, కె. బాలరాజ్ మరియు బంధుమిత్రుల అభినందనలతో.',
    closingFamiliesEn: 'Varada Family · Darpally Family',
    closingFamiliesTe: 'వరద కుటుంబం · దర్పల్లి కుటుంబం',
  },

  // Generated heirloom Tanjore & palace art assets
  artwork: {
    ganeshaEmblem: '/src/assets/images/temple_ganesha_emblem_1797962290119.jpg',
    deitiesBlessing: '/src/assets/images/telugu_deities_blessing_1797962291102.jpg',
    mandapam: '/src/assets/images/south_indian_mandapam_1797962289207.jpg',
    poojaKalash: '/src/assets/images/pooja_kalash_brass_1797962292340.jpg',
    royalBackdrop: '/src/assets/images/royal_book_backdrop_1797962291138.jpg',
  },

  // Real attached photographs of bride and groom
  photos: [
    {
      id: 'couple',
      src: '/assets/aistudio/7612b839-2147-4d7c-a4a8-a81ead720dd0_386dbcaa.jpg',
      titleEn: 'Radhika & Srinivasulu',
      titleTe: 'చి.సౌ. రాధిక & చి. శ్రీనివాసులు',
      captionEn: 'Two hearts blessed by family and sacred tradition, stepping into a lifetime together.',
      captionTe: 'పెద్దల ఆశీస్సులతో, వేద మంత్రాల సాక్షిగా ఒకటవుతున్న శుభ జంట.',
      objectPosition: '50% 18%',
    },
    {
      id: 'bride',
      src: '/assets/aistudio/ea052161-efea-44bc-996c-2065114f4d51_89ff00a1.jpg',
      titleEn: 'Chi. Sow. Radhika',
      titleTe: 'చి.సౌ. రాధిక',
      captionEn: 'Only daughter of Smt. Varada Devamma & Sri Varada Dasharatha, Dammayapally.',
      captionTe: 'శ్రీమతి వరద దేవమ్మ – శ్రీ వరద దశరథ గారి ఏకైక పుత్రిక, డమ్మాయపల్లి.',
      objectPosition: '50% 16%',
    },
    {
      id: 'groom',
      src: '/assets/aistudio/158726e6-6428-4cdf-b519-2a3b8423cf4d_f3de7de0.jpg',
      titleEn: 'Chi. Srinivasulu',
      titleTe: 'చి. శ్రీనివాసులు గారు',
      captionEn: 'Eldest son of Late Smt. Darpally Souramma & Sri Darpally Balakrishnaiah, Dachakpally.',
      captionTe: 'కీ.శే. శ్రీమతి దర్పల్లి సౌరమ్మ – శ్రీ దర్పల్లి బాలకృష్ణయ్య గారి పెద్ద కుమారుడు.',
      objectPosition: '50% 14%',
    },
  ] as CouplePhoto[],

  // Authentic ceremonies from the printed Telugu wedding card
  events: [
    {
      id: 'prathanam',
      titleEn: 'Prathanam',
      titleTe: 'ప్రధానం',
      dayDateEn: 'Thursday, 03rd Dec 2026',
      dayDateTe: 'గురువారం, 03 డిసెంబర్ 2026',
      timeEn: '09:30 AM IST',
      timeTe: 'ఉ॥ గం॥ 09:30 లకు',
      placeEn: 'At Our Residence (Bride Home)',
      placeTe: 'మా స్వగృహమందు',
      addressEn: 'Vill. Dammayapally, Md. Koilkonda, Dist. Mahabubnagar',
      addressTe: 'గ్రా. డమ్మాయపల్లి, మం. కోయిల్‌కొండ, జి. మహబూబ్‌నగర్',
      descriptionEn:
        'A sacred Telugu pre-wedding ritual invoking Goddess Lakshmi & Lord Ganesha with turmeric, kumkum, betel leaves, and blessings from both families.',
      descriptionTe:
        'పసుపు, కుంకుమ, తాంబూలాలతో, శ్రీ లక్ష్మీ గణపతుల పూజతో రెండు కుటుంబాల పెద్దల సమక్షంలో జరిగే మంగళకరమైన ప్రధానం కార్యక్రమం.',
      attireEn: 'Traditional Pattu / Festive Ethnic',
      attireTe: 'సాంప్రదాయ పట్టు వస్త్రాలు',
      swatchColors: ['#d98a1f', '#b8893b', '#0f5c4a'],
      image: '/src/assets/images/pooja_kalash_brass_1797962292340.jpg',
      motif: 'kalash',
    },
    {
      id: 'sumuhurtham',
      titleEn: 'Sumuhurtham',
      titleTe: 'సుముహూర్తం',
      dayDateEn: 'Friday, 04th Dec 2026',
      dayDateTe: 'శుక్రవారం, 04 డిసెంబర్ 2026',
      timeEn: '08:52 AM IST',
      timeTe: 'ఉ॥ గం॥ 08:52 లకు',
      lagnamEn: 'Dhanur Lagnam',
      lagnamTe: 'ధనుర్ లగ్నము',
      placeEn: 'Groom Residence · Kalyana Vedika',
      placeTe: 'వరుని స్వగృహము · కళ్యాణ వేదిక',
      addressEn: 'Vill. Dachakpally, Mdl. Hanwada, Dist. Mahabubnagar',
      addressTe: 'దాచక్పల్లి, మం. హన్వాడ, జి. మహబూబ్‌నగర్',
      descriptionEn:
        'The auspicious wedding hour in Dhanur Lagnam as Vedic chants and Nadaswaram echo across the decorated Kalyana Mandapam.',
      descriptionTe:
        'నాదస్వర మంగళ వాయిద్యాల నడుమ, వేద పండితుల మంత్రోచ్ఛారణలతో ధనుర్ లగ్నమందు జరిగే శుభ వివాహ సుముహూర్తం.',
      attireEn: 'Royal Silk Saree / Dhoti & Kurta',
      attireTe: 'పట్టు చీరలు / పంచె కట్టు – కుర్తా',
      swatchColors: ['#6e1f2f', '#d4af6a', '#0f5c4a'],
      image: '/src/assets/images/south_indian_mandapam_1797962289207.jpg',
      motif: 'mandapam',
    },
    {
      id: 'mangalya',
      titleEn: 'Jeelakarra Bellam & Mangalya Dharanam',
      titleTe: 'జీలకర్ర బెల్లం & మాంగల్య ధారణ',
      dayDateEn: 'Friday, 04th Dec 2026',
      dayDateTe: 'శుక్రవారం, 04 డిసెంబర్ 2026',
      timeEn: 'At Dhanur Lagnam (08:52 AM)',
      timeTe: 'ధనుర్ లగ్నమందు (ఉ॥ 08:52)',
      placeEn: 'Kalyana Mandapam, Dachakpally',
      placeTe: 'కళ్యాణ మండపం, దాచక్పల్లి',
      addressEn: 'Vill. Dachakpally, Mdl. Hanwada, Dist. Mahabubnagar',
      addressTe: 'దాచక్పల్లి, మం. హన్వాడ, జి. మహబూబ్‌నగర్',
      descriptionEn:
        'The timeless Telugu moment where Radhika & Srinivasulu unite as one soul through Jeelakarra Bellam and the sacred Mangalsutra.',
      descriptionTe:
        'శుభ ముహూర్త వేళ జీలకర్ర బెల్లం సమర్పణ మరియు మాంగల్య ధారణతో రాధిక – శ్రీనివాసులు జీవిత భాగస్వాములుగా ఒక్కటయ్యే పవిత్ర ఘట్టం.',
      attireEn: 'Festive Maroon, Ivory & Gold',
      attireTe: 'మెరూన్, దంతపు తెలుపు & బంగారు వర్ణం',
      swatchColors: ['#4a0f1c', '#f2da9a', '#d94d2f'],
      image: '/src/assets/images/telugu_deities_blessing_1797962291102.jpg',
      motif: 'mangalsutra',
    },
    {
      id: 'talambralu',
      titleEn: 'Talambralu & Ashirvachanam',
      titleTe: 'తలంబ్రాలు & ఆశీర్వచనం',
      dayDateEn: 'Friday, 04th Dec 2026',
      dayDateTe: 'శుక్రవారం, 04 డిసెంబర్ 2026',
      timeEn: 'Following Sumuhurtham',
      timeTe: 'సుముహూర్తం అనంతరం',
      placeEn: 'Groom Residence, Dachakpally',
      placeTe: 'వరుని స్వగృహము, దాచక్పల్లి',
      addressEn: 'Vill. Dachakpally, Mdl. Hanwada, Dist. Mahabubnagar',
      addressTe: 'దాచక్పల్లి, మం. హన్వాడ, జి. మహబూబ్‌నగర్',
      descriptionEn:
        'Joyful showering of saffron-rice Talambralu symbolizing abundance and lifelong harmony, followed by elders’ blessings and festive feast.',
      descriptionTe:
        'సకల శుభాలకూ ప్రతీక అయిన పసుపు తలంబ్రాల వేడుక, పెద్దల ఆశీర్వచనం మరియు విందు భోజనం.',
      attireEn: 'Joyful Festive Indian Attire',
      attireTe: 'ఉత్సవ సాంప్రదాయ వస్త్రాలు',
      swatchColors: ['#e08b1b', '#f3dcd6', '#0f5c4a'],
      image: '/src/assets/images/temple_ganesha_emblem_1797962290119.jpg',
      motif: 'talambralu',
    },
  ] as WeddingEvent[],
};

export function getGoogleCalendarUrl(): string {
  const title = encodeURIComponent(
    `Wedding: ${WEDDING_CONFIG.bride.prefixEn} ${WEDDING_CONFIG.bride.nameEn} & ${WEDDING_CONFIG.groom.prefixEn} ${WEDDING_CONFIG.groom.nameEn}`
  );
  const details = encodeURIComponent(
    `Sumuhurtham (${WEDDING_CONFIG.sumuhurtham.lagnamEn}) — 08:52 AM IST.\n\nHosted by ${WEDDING_CONFIG.hosts.namesEn}.\nPrathanam: Thursday, 03 Dec 2026 at 09:30 AM IST, ${WEDDING_CONFIG.prathanam.addressEn}.`
  );
  const location = encodeURIComponent(WEDDING_CONFIG.venue.addressEn);
  // 2026-12-04 08:52 IST = 03:22 UTC; 11:30 IST = 06:00 UTC
  const dates = '20261204T032200Z/20261204T060000Z';
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
}

export function downloadWeddingIcs(): void {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Radhika & Srinivasulu Wedding//TE-EN//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:prathanam-20261203@radhikasrinivasulu',
    'DTSTAMP:20261201T000000Z',
    'DTSTART:20261203T040000Z',
    'DTEND:20261203T063000Z',
    'SUMMARY:Prathanam (ప్రధానం) - Radhika & Srinivasulu',
    `DESCRIPTION:Prathanam ceremony at Bride Residence. Hosted by ${WEDDING_CONFIG.hosts.namesEn}.`,
    `LOCATION:${WEDDING_CONFIG.prathanam.addressEn}`,
    'END:VEVENT',
    'BEGIN:VEVENT',
    'UID:sumuhurtham-20261204@radhikasrinivasulu',
    'DTSTAMP:20261201T000000Z',
    'DTSTART:20261204T032200Z',
    'DTEND:20261204T060000Z',
    'SUMMARY:Wedding Sumuhurtham (సుముహూర్తం) - Radhika & Srinivasulu',
    `DESCRIPTION:Dhanur Lagnam Sumuhurtham at 08:52 AM IST. ${WEDDING_CONFIG.inviteLines.en}.`,
    `LOCATION:${WEDDING_CONFIG.venue.addressEn}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'Radhika-Srinivasulu-Wedding.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
