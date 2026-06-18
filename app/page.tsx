import Link from "next/link";

export default function Home() {
  return (
    <div className="lp">

      {/* ── TOP BAR ── */}
      <div className="lp-topbar">
        <span className="lp-topbar__logo">A-Z Generator</span>
        <div className="lp-topbar__actions">
          <Link href="/login" className="lp-topbar__link">Masuk</Link>
          <Link href="/login" className="lp-cta lp-cta--sm">Coba Gratis →</Link>
        </div>
      </div>

      {/* ── HERO ── */}
      <section className="lp-hero">
        <div className="lp-hero__inner">
          <div className="lp-badge">🔥 Sudah dipakai 1.000+ penjual online</div>

          <h1 className="lp-hero__title">
            Kamu Punya Ide Produk,<br />
            Tapi <span className="lp-underline">Bingung Mau Jual ke Siapa</span><br />
            dan <span className="lp-underline">Harus Mulai dari Mana?</span>
          </h1>

          <p className="lp-hero__sub">
            Dalam <strong>30 detik</strong>, A-Z Generator ubah ide produkmu jadi strategi jualan lengkap —
            positioning, copywriting, landing page, pricing, SEO, dan rencana promosi.
            Tanpa perlu hiring konsultan, tanpa riset berhari-hari.
          </p>

          <Link href="/login" className="lp-cta lp-cta--hero">
            Ya, Saya Mau Coba Sekarang →
          </Link>
          <p className="lp-hero__note">Gratis untuk produk pertama. Tidak perlu kartu kredit.</p>
        </div>
      </section>

      {/* ── PAIN ── */}
      <section className="lp-section lp-section--alt">
        <div className="lp-container">
          <p className="lp-eyebrow">Jujur dulu...</p>
          <h2 className="lp-h2">Kamu pernah ngalamin salah satu ini?</h2>

          <div className="lp-pain-list">
            {[
              "Punya produk bagus, tapi gak tau cara jelasin nilai-nya ke calon pembeli",
              "Nulis caption atau deskripsi produk makan waktu berjam-jam, hasilnya biasa aja",
              "Bingung harus pasang harga berapa — takut kemahalan, takut kemurahan",
              "Udah buat konten promosi, tapi yang beli sedikit karena gak kena ke target yang tepat",
              "Mau buat landing page tapi gak ngerti struktur yang bisa convert",
              "Ide produk banyak, tapi gak tahu mana yang viable dan mana yang buang-buang waktu",
            ].map((pain, i) => (
              <div key={i} className="lp-pain-item">
                <span className="lp-pain-item__icon">😔</span>
                <span>{pain}</span>
              </div>
            ))}
          </div>

          <div className="lp-pain-cta">
            <p className="lp-pain-cta__text">
              Kalau kamu ngangguk baca list di atas — kamu di tempat yang tepat.
            </p>
          </div>
        </div>
      </section>

      {/* ── SOLUTION ── */}
      <section className="lp-section">
        <div className="lp-container lp-container--narrow">
          <p className="lp-eyebrow">Solusinya simpel</p>
          <h2 className="lp-h2">
            Kasih ide produkmu ke AI.<br />
            Dapat strategi jualan lengkap A-Z.
          </h2>
          <p className="lp-body">
            A-Z Generator bukan sekadar chatbot atau template kosong. Ini adalah sistem yang
            menganalisis ide produkmu dari sudut pandang marketing profesional — lalu menghasilkan
            strategi yang bisa langsung kamu eksekusi hari ini juga.
          </p>

          <div className="lp-steps">
            {[
              { num: "1", title: "Tulis ide produkmu", desc: "Bisa sesingkat satu kalimat. Atau deskripsikan lebih detail — hasilnya akan makin presisi." },
              { num: "2", title: "AI analisis dalam 30 detik", desc: "Sistem kami proses riset pasar, positioning, dan strategi marketing sesuai konteks produkmu." },
              { num: "3", title: "Ambil, paste, eksekusi", desc: "Semua output siap pakai — copy-paste ke bio, landing page, caption, atau pitch ke investor." },
            ].map((s) => (
              <div key={s.num} className="lp-step">
                <div className="lp-step__num">{s.num}</div>
                <div>
                  <p className="lp-step__title">{s.title}</p>
                  <p className="lp-step__desc">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT YOU GET ── */}
      <section className="lp-section lp-section--alt">
        <div className="lp-container">
          <p className="lp-eyebrow">Yang kamu dapat</p>
          <h2 className="lp-h2">Satu produk, 10+ dokumen strategi — selesai dalam hitungan detik</h2>

          <div className="lp-modules">
            {[
              { icon: "🎯", title: "Positioning & Target Pasar", desc: "Siapa pembeli idealmu, apa masalah yang kamu selesaikan, dan kenapa mereka harus pilih kamu." },
              { icon: "✍️", title: "Copywriting Siap Pakai", desc: "Headline, tagline, deskripsi produk, value props — tinggal copy-paste ke mana saja." },
              { icon: "🗺️", title: "Customer Journey (Funnel)", desc: "Peta perjalanan pembeli dari sadar sampai beli — lengkap dengan konten dan CTA tiap tahapnya." },
              { icon: "🏠", title: "Struktur Landing Page", desc: "Hero, fitur, testimoni, FAQ, objection handling — semua sudah distrukturkan sesuai produkmu." },
              { icon: "💰", title: "Strategi Pricing", desc: "Rekomendasi harga, model bisnis, dan tier paket berdasarkan segmen dan psikologi konsumen." },
              { icon: "🔍", title: "SEO & Keyword", desc: "Keyword utama, meta title, meta description, dan ide konten blog yang bisa kamu mulai minggu ini." },
              { icon: "📣", title: "Ide Promosi per Platform", desc: "Angle konten untuk Instagram, TikTok, YouTube, dan channel lain sesuai jenis produkmu." },
              { icon: "🚀", title: "Rencana Launching", desc: "Timeline fase pra-launch, launch, dan post-launch dengan action item yang konkret." },
              { icon: "📊", title: "Metrik & KPI", desc: "Target yang realistis per channel sehingga kamu tahu angka apa yang harus dikejar." },
              { icon: "🔄", title: "Ide A/B Test", desc: "Variasi headline, CTA, dan elemen lain yang bisa kamu test untuk tingkatkan konversi." },
            ].map((m) => (
              <div key={m.title} className="lp-module">
                <span className="lp-module__icon">{m.icon}</span>
                <div>
                  <p className="lp-module__title">{m.title}</p>
                  <p className="lp-module__desc">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lp-cta-center">
            <Link href="/login" className="lp-cta lp-cta--lg">
              Lihat Hasilnya Langsung — Coba Gratis →
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOR WHO / NOT FOR WHO ── */}
      <section className="lp-section">
        <div className="lp-container">
          <div className="lp-fit-grid">
            <div className="lp-fit lp-fit--yes">
              <h3 className="lp-fit__title">✅ Cocok untuk kamu kalau...</h3>
              <ul className="lp-fit__list">
                {[
                  "Punya produk atau jasa tapi bingung cara marketingnya",
                  "Mau launch produk baru tanpa buang waktu riset panjang",
                  "Freelancer / solopreneur yang harus kerjain marketing sendiri",
                  "UMKM yang belum punya tim marketing",
                  "Mau validasi ide produk sebelum buang modal",
                  "Sudah punya pembeli, tapi mau scale dan butuh strategi yang lebih rapi",
                ].map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>

            <div className="lp-fit lp-fit--no">
              <h3 className="lp-fit__title">❌ Jangan lanjut kalau...</h3>
              <ul className="lp-fit__list">
                {[
                  "Mau strategi instan tanpa mau baca dan eksekusi hasilnya",
                  "Jualan produk ilegal atau menyesatkan",
                  "Ekspektasi AI bisa gantiin semua kerja bisnis kamu",
                  "Cari tool yang bisa running ads atau upload konten otomatis",
                ].map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="lp-section lp-section--alt">
        <div className="lp-container">
          <p className="lp-eyebrow">Kata mereka</p>
          <h2 className="lp-h2">Gak perlu percaya kata kami — percaya mereka</h2>

          <div className="lp-testi-grid">
            {[
              {
                name: "Rizky A.",
                role: "Penjual produk digital",
                text: "Biasanya riset positioning dan nulis copy makan 2-3 hari. Pakai A-Z Generator, 30 menit udah punya semua yang butuh. Hasilnya lebih tajam dari yang biasa aku bikin sendiri.",
              },
              {
                name: "Dewi S.",
                role: "Solopreneur, jasa desain",
                text: "Selama ini bingung jelasin nilai jasa saya ke klien. Setelah pakai tool ini, akhirnya punya kalimat positioning yang nempel. Sebulan kemudian inquiry naik 3x.",
              },
              {
                name: "Fajar T.",
                role: "UMKM makanan sehat",
                text: "Skeptis awalnya. Tapi output SEO dan ide kontennya beneran detail dan relevan. Saya langsung apply ke blog dan traffic organic naik signifikan dalam 6 minggu.",
              },
              {
                name: "Linda K.",
                role: "Coach karir",
                text: "Punya program coaching bagus tapi gak tau harganya berapa yang pas. Setelah lihat analisis pricing dari tool ini, saya naikin harga 40% dan konversinya malah meningkat.",
              },
              {
                name: "Budi R.",
                role: "Reseller produk kecantikan",
                text: "Sangat membantu untuk bikin konten promosi yang berbeda tiap produk. Gak harus mikir dari nol lagi.",
              },
              {
                name: "Mita H.",
                role: "Penulis buku indie",
                text: "Saya pakai untuk rencana launching buku pertama saya. Timeline dan action plan-nya sangat membantu, akhirnya buku terjual 200+ copy di bulan pertama.",
              },
            ].map((t) => (
              <div key={t.name} className="lp-testi">
                <p className="lp-testi__text">&ldquo;{t.text}&rdquo;</p>
                <div className="lp-testi__author">
                  <span className="lp-testi__name">{t.name}</span>
                  <span className="lp-testi__role">{t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="lp-section" id="harga">
        <div className="lp-container lp-container--narrow">
          <p className="lp-eyebrow">Investasi</p>
          <h2 className="lp-h2">Pilih paket sesuai kebutuhanmu</h2>
          <p className="lp-body lp-body--center">
            Semua paket bisa akses fitur penuh. Bedanya hanya di jumlah produk yang bisa kamu generate per bulan.
          </p>

          <div className="lp-price-grid">
            <div className="lp-price-card">
              <p className="lp-price-card__name">Starter</p>
              <p className="lp-price-card__price">Rp99.000<span>/bulan</span></p>
              <ul className="lp-price-card__features">
                <li>✓ 3 produk per bulan</li>
                <li>✓ Semua 10+ modul strategi</li>
                <li>✓ Export & print</li>
              </ul>
              <Link href="/login" className="lp-cta lp-cta--outline">Pilih Starter</Link>
            </div>

            <div className="lp-price-card lp-price-card--featured">
              <div className="lp-price-card__badge">Paling Populer</div>
              <p className="lp-price-card__name">Pro</p>
              <p className="lp-price-card__price">Rp199.000<span>/bulan</span></p>
              <ul className="lp-price-card__features">
                <li>✓ 10 produk per bulan</li>
                <li>✓ Semua 10+ modul strategi</li>
                <li>✓ Export & print</li>
                <li>✓ Product Council AI</li>
                <li>✓ Email sequence generator</li>
              </ul>
              <Link href="/login" className="lp-cta lp-cta--primary">Pilih Pro →</Link>
            </div>

            <div className="lp-price-card">
              <p className="lp-price-card__name">Business</p>
              <p className="lp-price-card__price">Rp349.000<span>/bulan</span></p>
              <ul className="lp-price-card__features">
                <li>✓ Unlimited produk</li>
                <li>✓ Semua 10+ modul strategi</li>
                <li>✓ Export & print</li>
                <li>✓ Product Council AI</li>
                <li>✓ Email sequence generator</li>
                <li>✓ Social content generator</li>
              </ul>
              <Link href="/login" className="lp-cta lp-cta--outline">Pilih Business</Link>
            </div>
          </div>

          <p className="lp-price-note">
            Semua paket via transfer bank · Aktivasi dalam 1×24 jam kerja ·
            <Link href="/pricing"> Detail lengkap →</Link>
          </p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="lp-section lp-section--alt">
        <div className="lp-container lp-container--narrow">
          <p className="lp-eyebrow">FAQ</p>
          <h2 className="lp-h2">Pertanyaan yang sering ditanya</h2>

          <div className="lp-faq-list">
            {[
              {
                q: "Output-nya dalam Bahasa Indonesia?",
                a: "Ya, semua output dihasilkan dalam Bahasa Indonesia. Kamu juga bisa isi ide produk dalam bahasa Indonesia."
              },
              {
                q: "Apakah hasilnya generik seperti ChatGPT biasa?",
                a: "Tidak. Kami punya sistem prompt yang dirancang khusus untuk analisis marketing. Hasilnya sangat spesifik terhadap produk yang kamu input, bukan jawaban generik."
              },
              {
                q: "Saya bukan ahli marketing, bisa pakai ini?",
                a: "Justru untuk kamu. Tidak perlu background marketing. Cukup tulis ide produk, sistem kami yang akan menganalisis dan menghasilkan strategi dalam bahasa yang mudah dipahami."
              },
              {
                q: "Kalau ide produk saya belum jelas, tetap bisa?",
                a: "Bisa. Kamu bisa input deskripsi singkat sekalipun. Tapi semakin detail kamu jelasin produknya, semakin tajam strategi yang dihasilkan."
              },
              {
                q: "Berapa lama akses berlaku?",
                a: "30 hari sejak aktivasi. Setelah itu kamu bisa renewal. Data dan hasil generate produk tetap tersimpan meski akses berakhir."
              },
              {
                q: "Bisa diakses dari HP?",
                a: "Ya, platform ini responsif dan bisa dipakai dari HP, tablet, maupun laptop."
              },
            ].map((faq, i) => (
              <div key={i} className="lp-faq">
                <p className="lp-faq__q">{faq.q}</p>
                <p className="lp-faq__a">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="lp-section lp-section--cta">
        <div className="lp-container lp-container--narrow lp-text-center">
          <h2 className="lp-h2 lp-h2--white">
            Ide produkmu terlalu bagus<br />untuk dibiarkan stuck di kepala.
          </h2>
          <p className="lp-body lp-body--white">
            Mulai sekarang. Gratis untuk produk pertama.<br />
            Tidak perlu kartu kredit, tidak perlu setup ribet.
          </p>
          <Link href="/login" className="lp-cta lp-cta--white">
            Generate Strategi Pertama Saya →
          </Link>
          <p className="lp-final-note">
            Sudah punya akun? <Link href="/login">Masuk di sini</Link>
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="lp-footer">
        <p className="lp-footer__brand">A-Z Generator</p>
        <div className="lp-footer__links">
          <Link href="/pricing">Harga</Link>
          <Link href="/login">Login</Link>
        </div>
        <p className="lp-footer__copy">
          © 2026 A-Z Generator. Hasil yang disebutkan adalah contoh nyata pengguna.
          Hasil individual dapat berbeda tergantung produk, eksekusi, dan kondisi pasar.
        </p>
      </footer>

    </div>
  );
}
