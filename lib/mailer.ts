import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD, // Gmail App Password (bukan password biasa)
  },
});

export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}) {
  await transporter.sendMail({
    from: `"Product A-Z Generator" <${process.env.GMAIL_USER}>`,
    to,
    subject,
    html,
  });
}

export function emailAksesAktif({
  email,
  tierLabel,
  expiresAt,
}: {
  email: string;
  tierLabel: string;
  expiresAt: string;
}) {
  const tanggal = new Date(expiresAt).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return {
    to: email,
    subject: `✅ Akses ${tierLabel} kamu sudah aktif!`,
    html: `
      <div style="font-family:sans-serif;max-width:520px;margin:0 auto;padding:32px 24px;color:#111">
        <h2 style="margin:0 0 8px">Akses kamu sudah aktif 🎉</h2>
        <p style="color:#555;margin:0 0 24px">
          Pembayaran paket <strong>${tierLabel}</strong> sudah diverifikasi.
          Kamu bisa langsung mulai generate strategi produk A-Z.
        </p>

        <div style="background:#f9f9f9;border:1px solid #e5e5e5;border-radius:8px;padding:16px 20px;margin-bottom:24px">
          <table style="width:100%;font-size:14px">
            <tr>
              <td style="color:#888;padding:4px 0">Paket</td>
              <td style="text-align:right;font-weight:600">${tierLabel}</td>
            </tr>
            <tr>
              <td style="color:#888;padding:4px 0">Status</td>
              <td style="text-align:right;color:#16a34a;font-weight:600">Aktif</td>
            </tr>
            <tr>
              <td style="color:#888;padding:4px 0">Akses sampai</td>
              <td style="text-align:right;font-weight:600">${tanggal}</td>
            </tr>
          </table>
        </div>

        <a href="${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/dashboard"
           style="display:inline-block;background:#000;color:#fff;padding:12px 24px;border-radius:6px;text-decoration:none;font-size:14px;font-weight:600">
          Mulai Generate Strategi →
        </a>

        <p style="color:#aaa;font-size:12px;margin-top:32px">
          Email ini dikirim otomatis. Jika ada pertanyaan, balas email ini.
        </p>
      </div>
    `,
  };
}
