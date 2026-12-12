/* ============================================================
   Central configuration — edit details here, nothing else.
   Anything set to null stays hidden until you confirm it.
   ============================================================ */
window.INVITE = {
  siteUrl: "https://abidh-farzeena.vercel.app", // replace via scripts/set-domain.mjs
  timezone: "Asia/Kolkata",

  reception: {
    isoDate: "2027-01-17",
    time: "17:00",            // e.g. "19:00" once confirmed (24h, Asia/Kolkata). null = start of day
    weekday: "Sunday", day: "17", monthYear: "January 2027",
    venue: { name: "S.A.M Palace Convention Center", place: "Muthulliyal" },
    mapsUrl: "https://maps.app.goo.gl/yqJYtkn65zhq2ogu9" // paste a verified Google Maps link to reveal “Get Directions”
  },

  nikah: {
    venue: { name: "AH Regency", place: "Kanjirakod" },
    date: null, time: "11:00" // shown only when provided
  },

  families: {
    groom: {
      name: "Abidh P.B.",
      blocks: [
        { label: "Son of", lines: ["Mr. Basheer (Late)", "& Mrs. Amina Basheer"] },
        { label: "Residing at", lines: ["Puthiyaveettil House", "P.O. Peringottukara, Thrissur"] },
        { label: "Grandson of", lines: ["Mr. Abdul Rahiman (Late)", "& Mrs. Mariyabi Puthiyaveettil (Late)"] },
        { label: "And", lines: ["Mr. Khalid (Late)", "& Mrs. Kadheeja Khalid Pokkakillath"] }
      ]
    },
    bride: {
      name: "Farzeena P.A.",
      blocks: [
        { label: "Daughter of", lines: ["Mr. Abdul Azeez P.H.", "& Mrs. Shakeela K.A."] },
        { label: "Residing at", lines: ["Poovathingal House", "Mangalam, Wadakanchery, Thrissur"] },
        { label: "Granddaughter of", lines: ["Mr. Hydrose (Late)", "& Mrs. Nabeesa"] },
        { label: "And", lines: ["Mr. Aboobacker", "& Mrs. Jameela"] }
      ]
    }
  },

  assets: {
    memories: {               // “Written in Destiny” — section hidden if both are null
      portrait: "assets/images/childhood-portrait.webp",
      polaroid: "assets/images/childhood-polaroid.webp",
      proposal: "assets/images/childhood-proposal.webp"
    },
    music: "assets/audio/wedding-song.mp3"   // set to null to disable music
  },
  music: { volume: 0.25, fadeMs: 3000 }
};
