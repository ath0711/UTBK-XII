/* ================================================================
   TEACHER SETTINGS — easiest to change on teacher.html.
   teacher.html rewrites this whole file when you click Save.
   You can still edit it by hand on GitHub if you need to.
   ================================================================ */
window.APP_CONFIG = {

  appTitle: "UTBK Training — English Literacy",
  teacher: "Fatma sari",

  /* Google Form (pre-filled link with NAMA, KELAS, TES, SKOR, CATATAN, JAWABAN). "" = scores are not sent. */
  googleFormPrefilledLink: "https://docs.google.com/forms/d/e/1FAIpQLSf7R9gVJOCGqUIe42QpUbVXvDRJv5TMXFQx4fBX-WtkOmBzew/viewform?usp=pp_url&entry.2056999298=NAMA&entry.590545369=KELAS&entry.1690637609=TES&entry.1096390773=SKOR&entry.487663220=CATATAN&entry.669231172=JAWABAN",

  /* Classes and student names, one name per line. */
  classes: {
    "XII Paket A": `
      jati
      aqeel
      wiwin
      hufa
      aura
      taqia
      freya
      syifa
      reqi
      safa
      aisha
      rafli
      suratman
      irdina
      davina
      anindia
      a.balqis raihana
      naura rasyida
      salsa
      sultan
      nufa
      atsir
      ramiza
      elsa
      atun
      farras
      naufal
      gifari
      arkan
      aura fio
      rahmi
      Ainun Nurul Hanifa
    `,
    "XII Paket C": `
      fadillah sahira
      atikah Nurafi
      aqueeny alifa
      kaila
      arsyi
      ibrahim
      andi ahmad bagir
      a. muh kaisar
      a. syeikhan
      nur hafizah sahira
      falisa asalina
      arradia fathi zahra
      alpin
      nabil
      ahwalul wahid wellete
    `,
    "XII Paket D": `
      Ainun Qalbi dinnur
      triana aulia
      Ghaisan Gibran
      Annisa bella
      Rania Zahra
      Fildzah adibah Nazmi
      Sophia aluna a
      Mutiara Hermiati
      Muhammad
      Mizzi amanda
      Nurul atifa
      Nurul madina
      Habsyi
    `,
    "KAIST": `
      Ahmad Lutfy
      Ainun Qolbi Dinnur
      Andi Muh. Kaisar Ulubalang
      Anisa Bella
      Irdhina Azka Ramadhani
      Mizzi Amanda Navilah Fauzan
      Muh. Raihan Ramadhan Hasbi
      Nur Hikma Ramadani D.
      Nurfadillah Sukma
      Nurul Atifah
      Nurul Madinah
      Putri Nafisah Nufah
      Shafa Aulia
      Suratman
    `,
    "Edinburgh": `
      Ahwalul Wahid Wellete
      Alpriansyah Hariono
      Andi Muhammad Atsir Oddang
      Arsakha Naval
      Ghaisan Gibran Addin
      Muhammad Zaky Zahram
      Mutiara Hermiati
      Nurul Awwaliah Syahrir
      Raka Praditya
      Rifat Mahatma Djamal
      Triana Aulya. R
    `,
    "Harvard": `
      Aisha Zahra
      Andi Muhammad Aqeel
      Andi Syeikhan Athillah
      Arsie Jabbari Albast
      Atikah Nurafi
      Aura Lestari Yusuf
      Fadillah Zahirah Jusman
      Falisha Ashalina Rindy Putri
      Muhammad Pasha Aqeela Eryztha
      Naufal Asyam Djufri
      Nur Fitrah Ramadhani
      Rafeyfa Aulia Ilham
      Ramiza Medina Aliyah Irwan
      Sophia Aluna Azzahra
    `,
    "Guru (uji coba)": `
      Fatma sari
    `
  },

  /* Names that can take every test unlimited times and see hidden/unopened tests (teachers). */
  unlimitedAttemptsFor: ["Fatma sari"],

  /* Access code per test ("hidden:…" = scrambled). "" = no code. A test not listed uses the code inside its file. */
  accessCodes: {
    "diagnostic-1": "",
    "paket-1-lbe": "",
    "asas-binglan": "hidden:ca986447"
  },

  /* Teacher PIN ("Reopen (teacher)": +1 attempt) and lock passcode (reopens a locked test). "" lock = use the PIN. */
  teacherResetCode: "hidden:6eba6d55",
  lockCode: "hidden:5af1e8fd",

  /* Leave detection. */
  antiCheat: {
    "maxViolations": 3,
    "ignoreShorterThanSeconds": 1,
    "reloadGraceSeconds": 10,
    "autoSubmitAwayMinutes": 2
  },

  /* Per-test settings from teacher.html — they win over the test file.
     openFrom / closeAt: when students see the test (WITA). classes: [] = all classes. hidden: true = students don't see it. */
  testSettings: {
    "asas-binglan": {
      "openFrom": "2026-11-30T13:30:00+08:00",
      "closeAt": "2026-11-30T15:15:00+08:00",
      "classes": [
        "XII Paket A",
        "XII Paket C",
        "XII Paket D",
        "Guru (uji coba)"
      ],
      "hidden": false,
      "attempts": 3,
      "duration": 50,
      "review": "answers"
    }
  },

  /* Tests shown to students (top = first). */
  tests: [
    "tests/diagnostic-1.js",
    "tests/paket-1-lbe.js",
    "tests/vocab-l1.js",
    "tests/vocab-l2.js",
    "tests/vocab-l3.js",
    "tests/vocab-l4.js",
    "tests/vocab-l5.js",
    "tests/vocab-l6.js",
    "tests/vocab-l7.js",
    "tests/lessore-m02a.js",
    "tests/lessore-m02b.js",
    "tests/lessore-m03a.js",
    "tests/lessore-m03b.js",
    "tests/lessore-m04a.js",
    "tests/lessore-m04b.js",
    "tests/lessore-m05a.js",
    "tests/lessore-m05b.js",
    "tests/lessore-m06a.js",
    "tests/lessore-m06b.js",
    "tests/lessore-m07a.js",
    "tests/lessore-m07b.js",
    "tests/lessore-m08a.js",
    "tests/lessore-m08b.js",
    "tests/lessore-m09.js",
    "tests/lessore-m10.js",
    "tests/asas-binglan.js"
  ]
};
