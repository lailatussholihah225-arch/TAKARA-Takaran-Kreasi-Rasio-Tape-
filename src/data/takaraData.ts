export type ScreenId =
  | 'cover'
  | 'apersepsi'
  | 'menu'
  | 'petunjuk'
  | 'tujuan'
  | 'pembuatan_tape'
  | 'menu_materi'
  | 'materi_1a'
  | 'materi_1b'
  | 'materi_2a'
  | 'materi_2b'
  | 'materi_3a'
  | 'materi_3b'
  | 'game_intro'
  | 'game_q1'
  | 'game_q2'
  | 'game_q3'
  | 'game_q4'
  | 'game_q5'
  | 'game_q6'
  | 'hasil_akhir';

export interface GameQuestion {
  id: number;
  screenId: ScreenId;
  question: string;
  options: string[];
  correctAnswer: string;
  hint: string;
  explanation: string;
}

export interface ProcessStop {
  id: number;
  title: string;
  icon: string;
  detail: string;
}

export const TAKARA_DATA = {
  app: {
    shortTitle: 'TAKARA',
    fullTitle: 'Takaran Kreasi Rasio Tape',
    subjectLabel: 'Matematika Kelas 6 | Rasio dan Perbandingan',
    teacherPlaceholder: 'Nama Guru - Nama Sekolah',
    startButton: 'MULAI ▶',
    totalStars: 6,
  },

  cover: {
    mascotLine: 'Halo teman-teman! Yuk belajar rasio sambil membuat tape singkong bersama kami!',
  },

  apersepsi: {
    title: 'Tahukah Kamu?',
    storyBeforeBold:
      'Mbah Tini membuat tape dengan 4 kg singkong dan 2 butir ragi. Jika singkongnya 8 kg, berapa butir ragi yang dibutuhkan? Ragi kurang, tape keras. Ragi kebanyakan, tape pahit. Ternyata ada ',
    boldWord: 'RASIO',
    storyAfterBold: ' di dalam tape!',
    ctaButton: 'Ayo Cari Tahu ▶',
    mascotLine: 'Coba geser atau tambah singkong dan ragi di timbangan ini ya!',
    defaultCassavaKg: 4,
    defaultYeastCount: 2,
    idealCassavaPerYeast: 2,
  },

  menuUtama: {
    title: 'Menu Utama',
    mascotLine: 'Pilih petualangan belajarmu hari ini!',
    items: [
      { id: 'petunjuk' as ScreenId, label: '📖 Petunjuk', color: 'amber' as const },
      { id: 'tujuan' as ScreenId, label: '🎯 Tujuan Pembelajaran', color: 'green' as const },
      {
        id: 'pembuatan_tape' as ScreenId,
        label: '🌿 Pembuatan Tape Singkong Tradisional Desa Candibinangun',
        color: 'brown' as const,
      },
      { id: 'menu_materi' as ScreenId, label: '📚 Materi', color: 'green' as const },
      { id: 'game_intro' as ScreenId, label: '🎮 Game', color: 'amber' as const },
    ],
  },

  petunjuk: {
    title: 'Petunjuk Penggunaan',
    mascotLine: 'Ikuti 5 langkah mudah ini supaya belajarmu makin seru!',
    steps: [
      '1. Klik tombol 3D untuk pindah slide.',
      '2. Baca cerita dan materi dengan teliti.',
      '3. Kerjakan latihan bersama temanmu.',
      '4. Klik 🏠 untuk kembali ke Menu.',
      '5. Mainkan game dan kumpulkan bintang ⭐.',
    ],
  },

  tujuan: {
    title: 'Tujuan Pembelajaran',
    mascotLine: 'Ini dia 3 bintang kemampuan yang akan kita capai bersama!',
    objectives: [
      '1. Memahami konsep rasio dari perbandingan benda dan menjelaskan pengertiannya.',
      '2. Menentukan kesamaan rasio dan menghitung rasio satuan dalam kehidupan sehari-hari.',
      '3. Menerapkan rasio pada masalah durasi waktu dan perbandingan bagian pada pembuatan tape singkong.',
    ],
  },

  pembuatanTape: {
    title: 'Pembuatan Tape Singkong Tradisional Desa Candibinangun',
    subtitle: 'Klik setiap perhentian di jalan desa untuk melihat proses pembuatan tape!',
    mascotLine: 'Klik nomor 1 sampai 6 di jalan berliku ini ya!',
    highlightBox: 'Takaran contoh: 2 butir ragi untuk 4 kg singkong',
    photoLabel: 'Tempat foto kegiatan pengrajin',
    photoHint: 'Guru dapat mengunggah foto kegiatan pengrajin dari perangkat (tersimpan sementara).',
    stops: [
      {
        id: 1,
        title: '1. Kupas & cuci singkong',
        icon: '🥔',
        detail: 'Singkong segar pilihan dikupas kulitnya hingga bersih, lalu dicuci dengan air mengalir sampai kesat.',
      },
      {
        id: 2,
        title: '2. Kukus ± 30 menit',
        icon: '♨️',
        detail: 'Singkong dikukus di dalam dandang selama kurang lebih 30 menit hingga empuk tetapi tidak hancur.',
      },
      {
        id: 3,
        title: '3. Dinginkan di tampah bambu',
        icon: '🧺',
        detail: 'Singkong matang diangkat dan ditata di atas tampah bambu agar dingin merata sebelum diberi ragi.',
      },
      {
        id: 4,
        title: '4. Taburkan ragi halus',
        icon: '✨',
        detail: 'Ragi tape dihaluskan lalu ditaburkan merata ke seluruh permukaan singkong sesuai takaran rasio.',
      },
      {
        id: 5,
        title: '5. Susun & tutup daun pisang',
        icon: '🌿',
        detail: 'Singkong bertabur ragi disusun rapi di wadah dan ditutup rapat menggunakan daun pisang segar.',
      },
      {
        id: 6,
        title: '6. Peram 2-3 hari',
        icon: '⏳',
        detail: 'Wadah diperam di tempat hangat selama 2 sampai 3 hari hingga tape matang manis dan harum.',
      },
    ] as ProcessStop[],
  },

  menuMateri: {
    title: 'Pilih Materi Belajar',
    mascotLine: 'Yuk pelajari semua materi dari Materi 1 sampai Materi 3!',
    cards: [
      {
        id: 'materi_1a' as ScreenId,
        title: 'Materi 1: Konsep Rasio',
        subtitle: 'Mengenal rasio dari benda & menyederhanakan perbandingan.',
        icon: '🍠',
      },
      {
        id: 'materi_2a' as ScreenId,
        title: 'Materi 2: Kesamaan Rasio & Rasio Satuan',
        subtitle: 'Rasio senilai pada kukusan & menghitung takaran per 1 satuan.',
        icon: '⚖️',
      },
      {
        id: 'materi_3a' as ScreenId,
        title: 'Materi 3: Rasio pada Waktu & Bagian',
        subtitle: 'Menyamakan satuan waktu & membandingkan bagian terhadap keseluruhan.',
        icon: '⏱️',
      },
    ],
  },

  materi1a: {
    title: 'Rasio dari Benda',
    story: 'Di dapur Mbah Tini ada 6 singkong dan 4 bungkus daun pisang.',
    cassavaCount: 6,
    leafCount: 4,
    formulaInitial: 'Singkong : Daun pisang = 6 : 4 (dibaca 6 banding 4)',
    simplifyButton: 'Sederhanakan',
    resetButton: 'Lihat Awal',
    formulaSimplified: 'Singkong : Daun pisang = 3 : 2',
    explanation: 'Keduanya dibagi 2: menjadi 2 kelompok yang sama, tiap kelompok berisi 3 singkong dan 2 daun pisang!',
    mascotLine: 'Klik tombol Sederhanakan untuk melihat benda-benda mengelompok rapi!',
  },

  materi1b: {
    title: 'Apa Itu Rasio?',
    definition: 'Rasio adalah perbandingan dua bilangan atau besaran yang ditulis a : b',
    cards: [
      {
        title: 'Bagian terhadap bagian',
        body: 'Bagian terhadap bagian, contoh ragi : singkong = 2 : 4',
        badge: 'Bagian : Bagian',
      },
      {
        title: 'Bagian terhadap keseluruhan',
        body: 'Bagian terhadap keseluruhan, contoh singkong : seluruh bahan',
        badge: 'Bagian : Seluruhnya',
      },
    ],
    practiceTitle: 'Latihan Kilat',
    practicePrompt: '3 butir ragi dan 9 kg singkong. Rasio ragi : singkong = ...',
    checkButton: 'Cek Jawaban',
    acceptedAnswers: ['1:3', '3:9'],
    feedbackCorrect: 'Benar sekali! 3 : 9 dapat disederhanakan (dibagi 3) menjadi 1 : 3.',
    feedbackWrong: 'Coba lagi ya! Hitung banyaknya ragi dibanding banyaknya singkong, yaitu 3 : 9 = 1 : 3 (bagi 3).',
    mascotLine: 'Kamu bisa menuliskan 3:9 atau bentuk sederhananya 1:3!',
  },

  materi2a: {
    title: 'Rasio yang Sama',
    subtitle: 'Geser jumlah butir ragi untuk melihat isi setiap kukusan Mbah Tini!',
    steamers: [
      { yeast: 1, cassavaKg: 2, label: 'Kukusan 1: 1 ragi : 2 kg' },
      { yeast: 2, cassavaKg: 4, label: 'Kukusan 2: 2 ragi : 4 kg' },
      { yeast: 3, cassavaKg: 6, label: 'Kukusan 3: 3 ragi : 6 kg' },
      { yeast: 4, cassavaKg: 8, label: 'Kukusan 4: 4 ragi : 8 kg' },
    ],
    banner: 'Semuanya berasio 1 : 2. Kalikan atau bagi kedua bilangan dengan bilangan yang sama = RASIO SENILAI',
    mascotLine: 'Lihat! Walau jumlah kukusan bertambah, perbandingan ragi dan singkong tetap 1 : 2!',
  },

  materi2b: {
    title: 'Rasio Satuan',
    definition: 'Rasio satuan adalah perbandingan dengan salah satu nilainya 1',
    examples: [
      '6 kg singkong untuk 3 butir ragi, 6 ÷ 3 = 2 kg per 1 butir ragi',
      '12 kg singkong Rp36.000, 36.000 ÷ 12 = Rp3.000 per kg',
    ],
    practicePrompt: 'Berapa harga 5 kg singkong?',
    checkButton: 'Cek Jawaban',
    correctPrice: 15000,
    feedbackCorrect: 'Tepat! Harga 1 kg = Rp3.000, jadi harga 5 kg = 5 × Rp3.000 = Rp15.000.',
    feedbackWrong: 'Belum tepat. Ingat harga 1 kg singkong adalah Rp3.000. Kalikan Rp3.000 dengan 5 kg ya!',
    mascotLine: 'Cari nilai untuk 1 satuan dulu, lalu kalikan dengan jumlah yang ditanya!',
  },

  materi3a: {
    title: 'Rasio Waktu',
    question: 'Singkong dikukus 30 menit, lalu diperam 2 hari. Berapa rasio waktu mengukus : memeram?',
    nextStepButton: 'Langkah berikutnya',
    resetStepsButton: 'Ulangi Langkah',
    steps: [
      '1. Samakan satuan: 2 hari = 48 jam = 2.880 menit.',
      '2. Rasio = 30 : 2.880.',
      '3. Sederhanakan (÷ 30) = 1 : 96.',
    ],
    warningBanner: 'Satuan harus sama sebelum dibandingkan!',
    mascotLine: 'Jangan langsung tulis 30 : 2 ya! Menit dan hari satuannya berbeda!',
  },

  materi3b: {
    title: 'Bagian dan Keseluruhan',
    story: 'Mbah Tini membuat 24 bungkus tape. 15 dijual di pasar, 9 dibagikan ke tetangga.',
    totalPackages: 24,
    soldPackages: 15,
    sharedPackages: 9,
    legendSold: 'Terjual di pasar (15 bungkus)',
    legendShared: 'Dibagikan ke tetangga (9 bungkus)',
    results: [
      'Terjual : Seluruhnya = 15 : 24 = 5 : 8',
      'Terjual : Dibagikan = 15 : 9 = 5 : 3',
      'Dibagikan : Seluruhnya = 9 : 24 = 3 : 8',
    ],
    ctaButton: 'Main Game ▶',
    mascotLine: 'Hitung kotak hijau dan oranye! Sudah siap menguji kemampuanmu di Game?',
  },

  gameIntro: {
    title: 'Misi Tape Mbah Tini',
    description: 'Jawab 6 soal. Benar = 1 bintang ⭐. Kumpulkan sebanyak mungkin!',
    startButton: 'MULAI',
    mascotLine: 'Ayo bantu Mbah Tini menakar tape dengan tepat!',
  },

  gameQuestions: [
    {
      id: 1,
      screenId: 'game_q1',
      question: 'Ada 6 singkong dan 4 daun pisang. Rasio singkong : daun pisang paling sederhana adalah…',
      options: ['6 : 4', '3 : 2', '2 : 3', '4 : 6'],
      correctAnswer: '3 : 2',
      hint: 'Petunjuk: Bagi kedua bilangan (6 dan 4) dengan bilangan yang sama yaitu 2.',
      explanation: '6 : 4 disederhanakan dengan membagi keduanya dengan 2 menjadi 3 : 2.',
    },
    {
      id: 2,
      screenId: 'game_q2',
      question: 'Rasio yang senilai dengan 2 : 5 adalah…',
      options: ['4 : 7', '5 : 2', '4 : 10', '6 : 10'],
      correctAnswer: '4 : 10',
      hint: 'Petunjuk: Kalikan kedua bilangan (2 dan 5) dengan bilangan yang sama, misalnya dikali 2.',
      explanation: '2 × 2 = 4 dan 5 × 2 = 10, jadi 2 : 5 senilai dengan 4 : 10.',
    },
    {
      id: 3,
      screenId: 'game_q3',
      question: '10 kg singkong memerlukan 5 butir ragi. Satu butir ragi untuk … kg singkong.',
      options: ['1', '2', '5', '15'],
      correctAnswer: '2',
      hint: 'Petunjuk: Cari rasio satuan dengan membagi 10 kg dengan 5 butir ragi.',
      explanation: '10 kg ÷ 5 butir ragi = 2 kg singkong untuk 1 butir ragi.',
    },
    {
      id: 4,
      screenId: 'game_q4',
      question: '3 kg singkong harganya Rp12.000. Harga 5 kg adalah…',
      options: ['Rp15.000', 'Rp18.000', 'Rp20.000', 'Rp24.000'],
      correctAnswer: 'Rp20.000',
      hint: 'Petunjuk: Hitung harga 1 kg terlebih dahulu (Rp12.000 ÷ 3), lalu kalikan 5.',
      explanation: 'Harga 1 kg = Rp12.000 ÷ 3 = Rp4.000. Jadi harga 5 kg = 5 × Rp4.000 = Rp20.000.',
    },
    {
      id: 5,
      screenId: 'game_q5',
      question: 'Mengukus 1 jam, memeram 3 hari. Rasio waktu mengukus : memeram adalah…',
      options: ['1 : 3', '1 : 24', '1 : 72', '3 : 1'],
      correctAnswer: '1 : 72',
      hint: 'Petunjuk: Samakan satuannya ke jam dulu! 1 hari = 24 jam, jadi 3 hari = ... jam.',
      explanation: '3 hari = 3 × 24 jam = 72 jam, sehingga rasio waktunya adalah 1 : 72.',
    },
    {
      id: 6,
      screenId: 'game_q6',
      question: 'Dari 30 bungkus tape, 18 terjual. Rasio terjual : seluruhnya adalah…',
      options: ['18 : 12', '3 : 5', '5 : 3', '2 : 3'],
      correctAnswer: '3 : 5',
      hint: 'Petunjuk: Bandingkan 18 dengan 30, lalu sederhanakan dengan membagi keduanya dengan 6.',
      explanation: '18 : 30 disederhanakan dengan dibagi 6 menjadi 3 : 5.',
    },
  ] as GameQuestion[],

  gameFeedback: {
    correctTitle: 'Hebat! 🎉',
    wrongTitle: 'Coba Lagi!',
    secondWrongTitle: 'Yuk Perhatikan Jawabannya!',
    nextButton: 'Soal Berikutnya ▶',
    finishButton: 'Lihat Hasil ▶',
  },

  hasilAkhir: {
    title: 'Selamat! Kamu Hebat!',
    subtitle: 'Kamu sudah menjadi Pakar Takaran Tape!',
    rules: [
      { label: '5-6 benar = ⭐⭐⭐', min: 5, max: 6 },
      { label: '3-4 benar = ⭐⭐', min: 3, max: 4 },
      { label: '0-2 benar = ⭐ (belajar lagi di Materi)', min: 0, max: 2 },
    ],
    playAgainButton: '🔄 Main Lagi',
    menuButton: '🏠 Menu',
    reviewMateriButton: 'Belajar Materi Lagi',
    mascotLineHigh: 'Luar biasa! Kamu benar-benar Pakar Takaran Tape!',
    mascotLineMid: 'Keren! Sedikit lagi kamu bisa dapat semua bintang!',
    mascotLineLow: 'Tetap semangat! Yuk baca ulang materi supaya makin paham!',
  },
};
