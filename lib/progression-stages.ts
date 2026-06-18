export interface ProgressionStage {
  id: number;
  name: string;
  spectrumPosition: string;
  goal: string;
  characteristics: string[];
  skills: string[];
  requiredOutputs: string[];
  graduationCriteria: string[];
  estimatedTime: string;
  ifStuck: string[];
}

export const progressionStages: ProgressionStage[] = [
  {
    id: 0,
    name: "Starter",
    spectrumPosition: "Low Consideration (penuh, komoditas)",
    goal: "Menyelesaikan SATU siklus penuh \"ide → buat → jual\", walau hasil generik. Membangun kepercayaan diri & familiaritas dengan proses, bukan hasil maksimal.",
    characteristics: [
      "Harga rendah (Rp10rb–Rp50rb)",
      "Bisa dibuat dalam 1-3 hari",
      "Tidak butuh bukti/testimoni untuk mulai jual",
      "Boleh generik (template, checklist, planner sederhana)",
    ],
    skills: [
      "Prompting dasar: riset niche, generate ide produk",
      "Generate template sederhana (Google Sheets / Canva)",
      "Generate copy landing page (format HTML) dari prompt",
      "Setup toko di platform jualan (Lynk.id atau sejenis), upload produk, set harga",
    ],
    requiredOutputs: [
      "1 produk digital sederhana selesai dibuat",
      "Toko online live dengan produk terpasang",
      "Landing page sudah dipublikasikan",
    ],
    graduationCriteria: [
      "Produk sudah live minimal 1 minggu",
      "Bisa menjelaskan target audiens dalam 1 kalimat spesifik (bukan \"semua orang\")",
    ],
    estimatedTime: "1-2 minggu (sesuaikan dengan kapasitas waktu di Core Profile)",
    ifStuck: [
      "Paling sering: terlalu lama memilih ide/niche. Solusi: pilih ide PALING SEDERHANA yang muncul pertama, jangan optimasi dulu — tujuan stage ini adalah menyelesaikan siklus, bukan kesempurnaan.",
      "Jika setelah 3 minggu belum live sama sekali → kemungkinan besar bukan masalah ide, tapi pola kerja personal.",
    ],
  },
  {
    id: 1,
    name: "Niche Finder",
    spectrumPosition: "Low–Mid Consideration, mulai personal",
    goal: "Mengganti produk generik dengan produk yang punya jejak personal — berbasis pengalaman/data milikmu sendiri, meski masih kecil.",
    characteristics: [
      "Tetap harga rendah, tapi positioning sudah spesifik (bukan \"gym tracker\" tapi \"30 Hari Menuju Sixpack — Corporate Tracker\")",
      "Berbasis pada SATU pengalaman/data pribadi yang sudah didokumentasikan",
      "Targetnya jelas: 1 jenis orang dengan 1 masalah spesifik",
    ],
    skills: [
      "Self-documentation: mencatat pengalaman/data pribadi sebagai bahan mentah",
      "Prompting \"walkthrough interview\" — AI menggali detail dari pengalamanmu sebelum generate produk",
      "Naming & positioning spesifik",
      "Riset kompetitor sederhana (5 kompetitor: catat harga & gap/kekurangan mereka)",
    ],
    requiredOutputs: [
      "1 dokumen \"data mentah\" pengalaman pribadi (jurnal/tracking minimal 2 minggu)",
      "1 produk baru dengan judul spesifik berbasis data pribadi tersebut",
      "Tabel riset 5 kompetitor (harga, isi, kekurangan)",
    ],
    graduationCriteria: [
      "Minimal 1 transaksi terjadi (siapapun, termasuk dari circle sendiri)",
      "Punya 1 insight baru dari hasil jualan",
    ],
    estimatedTime: "2-3 minggu",
    ifStuck: [
      "Paling sering: merasa \"pengalaman saya tidak cukup menarik untuk dijadikan produk\". Solusi: cek hal yang orang lain sering minta bantuan/nasihat darimu — itu sinyal nilai yang sudah diakui orang lain, bukan asumsi sendiri.",
      "Jika sudah live tapi 0 transaksi setelah 3 minggu → cek apakah audiensnya benar-benar terjangkau (apakah ada di platform yang kamu punya akses).",
    ],
  },
  {
    id: 2,
    name: "Service Builder",
    spectrumPosition: "Low Consideration (harga), tapi servis tinggi",
    goal: "Membangun keunggulan melalui SERVIS — prinsip dasar: \"semua toko jual barang yang sama, yang menang adalah servis\". Belajar retention, bukan cuma jualan sekali.",
    characteristics: [
      "Harga masih relatif rendah, tapi ada lapisan layanan tambahan (after-sale, panduan, dukungan)",
      "Mulai ada bundling sederhana (2+ produk jadi 1 paket)",
      "Mulai konsisten promosi (bukan sekali posting lalu diam)",
    ],
    skills: [
      "Prompting untuk membuat after-sale content (panduan penggunaan, FAQ, skrip video tutorial)",
      "Membangun sistem feedback sederhana (form + prompt untuk menganalisis hasil feedback)",
      "Bundling tahap awal — value ladder pertama: gabungkan 2 produk kecil jadi 1 paket dengan harga lebih tinggi dari satuan",
      "Prompting untuk konten promosi (caption, hook, skrip pendek)",
    ],
    requiredOutputs: [
      "Sistem after-sale (minimal: panduan pakai produk + cara kontak untuk bantuan)",
      "1 bundle berisi minimal 2 produk, harga lebih tinggi dari produk satuan",
      "3 konten promosi sudah dipublikasikan",
      "Minimal 5 feedback dari pembeli terkumpul & dicatat",
    ],
    graduationCriteria: [
      "Total penjualan kumulatif > Rp500rb ATAU 10 transaksi",
      "Punya testimoni tertulis dari minimal 3 pembeli",
    ],
    estimatedTime: "3-4 minggu",
    ifStuck: [
      "Paling sering: produk dianggap \"selesai\" setelah dijual sekali, lalu tidak ada follow-up. Solusi: blokir 15-30 menit/minggu khusus untuk membaca & merespons feedback.",
      "Jika sudah >4 minggu tapi belum capai 10 transaksi → kemungkinan masalah di traffic (audiens belum cukup terjangkau), bukan produk itu sendiri.",
    ],
  },
  {
    id: 3,
    name: "Trust Builder",
    spectrumPosition: "Transisi Low → High Consideration",
    goal: "Membangun social proof nyata sebagai jembatan ke produk berharga lebih tinggi. Validasi bahwa nilai tambahmu dipercaya orang — bukan cuma laku karena murah.",
    characteristics: [
      "Mulai ada konten edukasi (bukan jualan langsung) — posisi diri sebagai \"yang paham\" di niche ini",
      "Funnel sederhana mulai terbentuk: produk murah (lead magnet) → kontak (email/WA list) → produk lanjutan",
      "Case study/testimoni terstruktur sudah ada, bukan sekadar \"bagus banget kak\"",
    ],
    skills: [
      "Mengumpulkan & menyusun social proof (testimoni, before-after, studi kasus mini)",
      "Prompting untuk membuat case study dari testimoni (struktur: masalah → solusi → hasil)",
      "Membangun konten edukasi seri — posisi sebagai sumber kredibel di niche",
      "Dasar funnel: lead magnet → list kontak → produk lanjutan",
    ],
    requiredOutputs: [
      "Minimal 3 case study/testimoni terstruktur (siap jadi konten/posting)",
      "1 lead magnet gratis yang mengarah ke produk berbayar",
      "Sistem pengumpulan kontak (email/WA broadcast/dll) dengan minimal 30 kontak",
      "1 seri konten edukasi (minimal 5 post) di niche ini",
    ],
    graduationCriteria: [
      "Punya audiens/list yang aktif merespons (engagement, bukan sekadar jumlah)",
      "Bisa menjawab pertanyaan spesifik dari audiens di niche ini tanpa harus tanya AI dulu — tanda expertise mulai terbentuk secara nyata",
    ],
    estimatedTime: "4-6 minggu",
    ifStuck: [
      "Paling sering: testimoni ada tapi generik (\"bagus\", \"membantu\") sehingga tidak terasa sebagai social proof kuat. Solusi: ubah testimoni singkat jadi narasi masalah → solusi → hasil.",
      "Jika konten edukasi tidak ada respons → cek apakah kontennya benar-benar dari pengalaman pribadi atau masih terasa seperti \"menyalin teori AI\" — audiens biasanya bisa membedakan.",
    ],
  },
  {
    id: 4,
    name: "Premium Operator",
    spectrumPosition: "High Consideration",
    goal: "Membangun produk/servis premium di mana AI membantu eksekusi, tapi nilai intinya berasal dari kamu — expertise, sistem, dan trust yang sudah terbangun di stage sebelumnya.",
    characteristics: [
      "Harga signifikan lebih tinggi dari produk awal (sering 5-10x lipat)",
      "Bentuk produk: kelas/kursus terstruktur, \"AI system\" dengan dokumentasi workflow, bundle premium",
      "Penjualan butuh waktu pertimbangan dari pembeli (bukan impulse buy)",
      "Storytelling & objection handling jadi penting dalam copy",
    ],
    skills: [
      "Merancang value ladder lengkap: lead magnet → produk menengah → produk/bundle premium",
      "Prompting untuk membuat kelas/kursus terstruktur (outline modul, skrip materi)",
      "AI System building — dokumentasi workflow yang bisa dijalankan ulang oleh pembeli (step-by-step)",
      "Copywriting high-ticket: storytelling, objection handling, urgency yang etis (tanpa manipulasi)",
    ],
    requiredOutputs: [
      "Value ladder lengkap (minimal 3 tingkat produk) sudah live",
      "1 produk premium (kelas/AI system/bundle) dengan harga signifikan lebih tinggi dari produk Stage 0",
      "Dokumentasi \"AI system\" — workflow + cara setup yang bisa diikuti orang lain step-by-step",
      "Social proof dari produk premium (minimal 1 pembeli puas + testimoni detail)",
    ],
    graduationCriteria: [
      "Produk premium terjual minimal 1x dengan testimoni positif",
      "Punya proses yang bisa diulang (repeatable) — bukan keberhasilan kebetulan satu kali",
    ],
    estimatedTime: "6-8 minggu",
    ifStuck: [
      "Paling sering: ragu menetapkan harga tinggi karena merasa \"belum pantas\". Solusi: cek social proof yang sudah terkumpul di Stage 3 — harga premium dijustifikasi oleh bukti, bukan perasaan.",
      "Jika konversi rendah meski traffic ada → masalah biasanya di gap antara \"trust yang sudah dibangun\" dan \"harga yang diminta\".",
    ],
  },
];

export function getStageByName(name: string): ProgressionStage | undefined {
  const normalized = name.toLowerCase();
  return progressionStages.find((s) => normalized.includes(s.name.toLowerCase()));
}
