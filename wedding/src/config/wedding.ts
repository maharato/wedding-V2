/**
 * Single source of truth for every piece of wedding information.
 * Edit this file only; components read from here.
 */
export type TimelineIcon = "drinks" | "ceremony" | "dinner" | "music";

export const wedding = {
  couple: {
    groom: "أحمد",
    bride: "نوران",
    groomInitial: "A",
    brideInitial: "N",
    groomLatin: "Ahmed",
    brideLatin: "Nouran",
  },
  parents: {
    groom: "والد أحمد الكريم",
    bride: "والد نوران الكريم",
  },
  texts: {
    subtitle: "دعوة زفاف",
    bismillah: "بسم الله الرحمن الرحيم",
    verse: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    verseLines: [
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا",
      "لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    ],
    rsvpInvitation: "يسعدنا أن تكونوا جزءًا من يومنا المميز",
    verseSource: "سورة الروم - ٢١",
    storyTitle: "حكاية حُبّ",
    story: [
      "في زحمة الأيام، التقت روحان فعرفت كل واحدة منهما أنها وجدت ضالتها.",
      "حكاية بدأت بصدفة، وتحوّلت إلى وعدٍ وحبٍ ومشروع عمر. واليوم، نتشرّف بأن نكتب أجمل فصولها بحضوركم.",
    ],
    closing: "جعلهُ الله عقد متينًا لا يخيب\nوعقدًا سعيدًا تمتد فيه المسرّات",
    description: "دعوة لحضور حفل زفاف أحمد ونوران",
  },
  /** ISO string with explicit offset. Cairo in March is +02:00. */
  dateISO: "2027-03-11T19:00:00+02:00",
  /** Length of the event in the calendar file (7:00 PM – 11:00 PM Cairo). */
  durationHours: 4,
  timeZone: "Africa/Cairo",
  venue: {
    name: "قاعة VERDI",
    address: "",
    mapsUrl: "https://maps.app.goo.gl/5Ejf7vU68znhemxb9",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3452.6774864040117!2d31.357777799999997!3d30.074777799999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzDCsDA0JzI5LjIiTiAzMcKwMjEnMjguMCJF!5e0!3m2!1sar!2seg!4v1797076539116!5m2!1sar!2seg",
  },
  music: {
    src: "/music/perfect-brooklyn-duo.mp3",
    title: "Perfect — Brooklyn Duo",
  },
  rsvp: {
    deadlineISO: "2027-03-01T23:59:59+02:00",
    successMessage: "يسعدنا مشاركتك فرحتنا",
    successMessageEn: "your RSVP has been received",
    notifyEmails: [
      "nouranm029@gmail.com",
      "a.fayyad1@hotmail.com",
      "ahmedomar552005@gmail.com",
    ],
  },
  timeline: [
    { time: "6:00 PM", title: "Welcome Drinks", description: "مشروبات ترحيبية وصور تذكارية", icon: "drinks" },
    { time: "7:00 PM", title: "Zaffa & Katb El Kitab", description: "لحظة الوعد بحضور الأهل والأحبة", icon: "ceremony" },
    { time: "8:00 PM", title: "Dinner", description: "مائدة تجمعنا على الحب", icon: "dinner" },
    { time: "9:00 PM", title: "Music & Celebration", description: "ليلة نختمها بالغناء والرقص", icon: "music" },
  ] as { time: string; title: string; description: string; icon: TimelineIcon }[],
  /** Drop your photos in /public/photos and list them here. */
  gallery: [1, 2, 3, 4, 5, 6].map((n) => ({
    src: `/photos/${n}.svg`,
    alt: `لحظة ${n} من ذكرياتنا`,
  })),
} as const;

const fmt = (opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("ar-EG", { timeZone: wedding.timeZone, ...opts }).format(new Date(wedding.dateISO));

export const dateLabel = fmt({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
export const timeLabel = fmt({ hour: "numeric", minute: "2-digit", hour12: true });
export const deadlineLabel = new Intl.DateTimeFormat("ar-EG", {
  timeZone: wedding.timeZone, day: "numeric", month: "long", year: "numeric",
}).format(new Date(wedding.rsvp.deadlineISO));
