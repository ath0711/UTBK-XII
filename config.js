/* ================================================================
   TEACHER SETTINGS — easiest to change on teacher.html.
   teacher.html rewrites this whole file when you click Save.
   You can still edit it by hand on GitHub if you need to.
   ================================================================ */
window.APP_CONFIG = {

  appTitle: "REMEDIAL XI",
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
    "XI Paket A": `
      Al Mirah Ramli
      Andi Eiva Saheen'a Banrong
      Andi Naifa Azizah Fahdrin
      Aqueela Putri Yeira Suratinoyo
      Faizah Aliya Khairan
      Muhammad Dien Safwan Yusran
      Adila Syafira
      Afifah Nadhif Irzaputri
      B. Eiliyah Maghfirah Parawansa
      Fahira Husnatul Jannah
      Raihanah Syahda Salsabila
      Andi Aqilah Al Amirah Akbar
      Arkayla Maulidkha Arjuni
      Aula Luqman El Hakim
      Dhiny Aulia Tenriuleng Husrif
      Faiqatunnisa Awaluddin
      Izzat Ahmad Mutahhar
      Muhammad Ikhwan Fauzan
      Muthiah Farhah
      Naura Athiyyah Rahmayani Faisal
      Sri Harini Mumpuni
      Ahmad Maugidzin
      Andi Aqilah Zhafirah Parawangsa
      Andi Reski Sinar Matahari
      Arumnisa Adyssa Konoras
      Muh. Raihan Ramadhan S.
      Naurah Sabruddin
    `,
    "XI Paket C": `
      Mahatma Gandi
      Md. Qais Anur
      Muhammad Emil Adrian
      Radiah
      A. Sri Mulyani Djabbar
      Alghumaisyah Mubarani
      Muhammad Al Farabi Anas
      Akbar Biansyah Putra
      Muh. Taufik Qurrahman
      Nur Arifa Elysia
      Regina Ridwan
      Andi Fatimah Azzahra
      Afifah Al Aspahaniah
      Andi Muh. Akhdan Wira Aulia
      Mila
      Muhammad Rezky Awal
      Nur Azilza Amelia
      Shofwah MZ
    `,
    "XI Paket D": `
      Azhar Basysyar Makkawang
      Dini Mauliana W. Hermanto
      Khoiria Nadiva
      M. Wahyu
      Muh. Ripal
      Aisyah Ali
      Amelia
      Muh. Fathin Faris
      Muhammad Fajar
      Syaiful
      Andi Isra Alya Al Fattah
      Abid Ahmad zaky
      Fauzan Azima Ahmad
      Diah Ayu Fitriah Jamal
      Fauziyah Ibrahim
      Haerul Azzam
      Muhammad Abi Abdillah
      Quinsha Malika Ridzkyllah
      Muh. Fatir Afrian
    `,
    "XI Al Hafidz": `
      A. Sri Mulyani Djabbar
      Abdul Rahman
      Adila Syafira
      Afifah Nadhif Irzaputri
      Aisyah Ali
      Alghumaisyah Mubarani
      Amelia
      B. Eiliyah Maghfirah Parawansa
      Fahira Husnatul Jannah
      Firhan Fahilah Arif
      Muh. Afzal Aidan Amri
      Muh. Fathin Faris
      Muhammad Al Farabi Anas
      Muhammad Fajar
      Nailah Rafiuddin
      Naura Nidya Alifa
      Raihanah Syahda Salsabila
      Syaiful
    `,
    "XI Al Halim": `
      Ahmad Rayhan Fadillah
      Al Mirah Ramli
      Andi Eiva Saheen'a Banrong
      Andi Naifa Azizah Fahdrin
      Aqueela Putri Yeira Suratinoyo
      Azhar Basysyar Makkawang
      B. Syathir Ahmad Arman
      Dini Mauliana W. Hermanto
      Faizah Aliya Khairan
      Hilmi Az Zaky Muhammad
      Khoiria Nadiva
      M. Wahyu
      Mahatma Gandi
      Md. Qais Anur
      Muh. Ripal
      Muhammad Dien Safwan Yusran
      Muhammad Emil Adrian
      Nurul Ilmi Salzabila
      Radiah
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
    "asas-binglan": "hidden:ed8ffafc",
    "remedial-sts": "hidden:ee58636e",
    "passive": "hidden:f7b20218"
  },

  /* Teacher PIN ("Reopen (teacher)": +1 attempt) and lock passcode (reopens a locked test). "" lock = use the PIN. */
  teacherResetCode: "hidden:33502b67",
  lockCode: "hidden:370be3a9",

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
      "openFrom": "2026-12-16T12:30:00+08:00",
      "closeAt": "2026-12-16T22:15:00+08:00",
      "classes": [
        "XII Paket A",
        "Guru (uji coba)"
      ],
      "hidden": false,
      "attempts": 1,
      "duration": 50,
      "review": "answers"
    },
    "remedial-sts": {
      "openFrom": "2026-12-09T10:09:00+08:00",
      "closeAt": "2026-12-12T10:15:00+08:00",
      "classes": [
        "XI Paket A",
        "XI Paket C",
        "XI Paket D"
      ],
      "hidden": false,
      "attempts": 1,
      "duration": 60,
      "review": "none"
    },
    "passive": {
      "openFrom": "2026-12-09T10:26:00+08:00",
      "closeAt": "2026-12-11T10:26:00+08:00",
      "classes": [
        "XI Paket A",
        "XI Paket C",
        "XI Paket D"
      ],
      "hidden": false,
      "attempts": 1,
      "duration": 30,
      "review": "answers"
    },
    "remedial-latihan-1": {
      "attempts": 1,
      "closeAt": "2026-12-11T10:19:00+08:00"
    },
    "remedial-asas-xii": {
      "classes": [
        "XII Paket A",
        "XII Paket C",
        "XII Paket D",
        "Guru (uji coba)"
      ],
      "attempts": 1
    },
    "paket-1-lbe": {
      "closeAt": "2026-12-15T18:50:00+08:00"
    },
    "rp-xiil-diagnostik": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp-xiil-discussion": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp-xiil-exposition": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp-xiil-reading": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp-xiil-sas": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp-xiil-sts": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp-xil-exposition": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp-xil-fact-opinion": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp-xil-narrative": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp-xil-passive": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp-xil-past": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp-xil-past-cont": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp-xil-past-vs-cont": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp-xil-sas": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp-xil-sts": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp-xil-verbal-nominal": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp-xiw-comparison": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp-xiw-conditional": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp-xiw-present": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp2-xiil-diagnostik": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp2-xiil-discussion": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp2-xiil-exposition": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp2-xiil-reading": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp2-xiil-sas": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp2-xiil-sts": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp2-xil-fact-opinion": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp2-xil-passive": {
      "closeAt": "2026-12-17T16:00:00+08:00"
    },
    "rp2-xil-past": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp2-xil-past-cont": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp2-xil-past-vs-cont": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp2-xil-sas": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp2-xil-sts": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp2-xiw-conditional": {
      "closeAt": "2026-12-16T10:00:00+08:00"
    },
    "rp2-xiw-present": {
      "closeAt": "2026-12-16T10:00:00+08:00"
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
    "tests/asas-binglan.js",
    "tests/remedial-1.js",
    "tests/remedial-latihan-1.js",
    "tests/remedial-asas-xii.js",
    "tests/remedial-sts.js",
    "tests/passive.js",
    "tests/rp-xiw-present-b.js",
    "tests/rp-xiw-sas-b.js",
    "tests/rp-xiw-comparison-a.js",
    "tests/rp-xiw-comparison-b.js",
    "tests/rp-xiw-conditional-a.js",
    "tests/rp-xiw-conditional-b.js",
    "tests/rp-xil-verbal-nominal-a.js",
    "tests/rp-xil-verbal-nominal-b.js",
    "tests/rp-xil-past-a.js",
    "tests/rp-xil-past-b.js",
    "tests/rp-xil-past-cont-a.js",
    "tests/rp-xil-past-cont-b.js",
    "tests/rp-xil-past-vs-cont-a.js",
    "tests/rp-xil-past-vs-cont-b.js",
    "tests/rp-xil-narrative-a.js",
    "tests/rp-xil-narrative-b.js",
    "tests/rp-xil-exposition-a.js",
    "tests/rp-xil-exposition-b.js",
    "tests/rp-xil-fact-opinion-a.js",
    "tests/rp-xil-fact-opinion-b.js",
    "tests/rp-xil-passive-a.js",
    "tests/rp-xil-passive-b.js",
    "tests/rp-xil-sts-a.js",
    "tests/rp-xil-sts-b.js",
    "tests/rp-xil-sas-a.js",
    "tests/rp-xil-sas-b.js",
    "tests/rp-xiil-exposition-a.js",
    "tests/rp-xiil-sts-a.js",
    "tests/rp-xiil-sts-b.js",
    "tests/rp-xiil-sas-a.js",
    "tests/rp-xiil-sas-b.js",
    "tests/rp-xiil-discussion-a.js",
    "tests/rp-xiil-reading-a.js",
    "tests/rp-xiil-reading-b.js",
    "tests/rp-xiil-diagnostik-a.js",
    "tests/rp-xiil-diagnostik-b.js",
    "tests/rp2-xiw-present-b.js",
    "tests/rp2-xiw-conditional-a.js",
    "tests/rp2-xil-past-b.js",
    "tests/rp2-xil-past-cont-a.js",
    "tests/rp2-xil-past-cont-b.js",
    "tests/rp2-xil-past-vs-cont-a.js",
    "tests/rp2-xil-past-vs-cont-b.js",
    "tests/rp2-xil-fact-opinion-a.js",
    "tests/rp2-xil-passive-a.js",
    "tests/rp2-xil-passive-b.js",
    "tests/rp2-xil-sts-a.js",
    "tests/rp2-xil-sts-b.js",
    "tests/rp2-xil-sas-b.js",
    "tests/rp2-xiil-exposition-a.js",
    "tests/rp2-xiil-sts-a.js",
    "tests/rp2-xiil-sas-a.js",
    "tests/rp2-xiil-discussion-a.js",
    "tests/rp2-xiil-reading-a.js",
    "tests/rp2-xiil-diagnostik-a.js"
  ]
};
