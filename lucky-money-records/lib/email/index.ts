import { Resend } from "resend";

function getResend() {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is not set");
  }
  return new Resend(process.env.RESEND_API_KEY);
}

const FROM = () => process.env.RESEND_FROM_EMAIL ?? "noreply@luckymoney.example.com";
const ADMIN = () => process.env.ADMIN_EMAIL ?? "cashupstatemusic456@gmail.com";

export async function sendEmail({ to, subject, html }: { to: string; subject: string; html: string }) {
  if (!to) return;
  return getResend().emails.send({ from: FROM(), to, subject, html });
}

export async function sendBookingAcknowledgement(booking: {
  full_name: string;
  email: string;
  service_name: string;
  preferred_date: string;
  preferred_time: string;
}) {
  await getResend().emails.send({
    from: FROM(),
    to: booking.email,
    subject: "Booking Received — Lucky Money Records",
    html: `
      <div style="font-family:Montserrat,sans-serif;max-width:600px;margin:0 auto;background:#111;color:#f5f5f5;padding:40px 32px;">
        <h1 style="font-family:'Bebas Neue',sans-serif;font-size:32px;color:#D4AF37;letter-spacing:2px;margin:0 0 24px;">LUCKY MONEY RECORDS</h1>
        <p style="color:#f5f5f5;font-size:16px;line-height:1.6;">Hi ${booking.full_name},</p>
        <p style="color:#f5f5f5;font-size:16px;line-height:1.6;">Your session inquiry has been received. We'll review your request and follow up within 24 hours.</p>
        <div style="border:1px solid #D4AF37;border-radius:8px;padding:24px;margin:24px 0;">
          <p style="margin:0 0 8px;color:#969696;font-size:12px;letter-spacing:1px;text-transform:uppercase;">Your Request</p>
          <p style="margin:4px 0;color:#f5f5f5;"><strong>Service:</strong> ${booking.service_name}</p>
          <p style="margin:4px 0;color:#f5f5f5;"><strong>Preferred Date:</strong> ${booking.preferred_date}</p>
          <p style="margin:4px 0;color:#f5f5f5;"><strong>Preferred Time:</strong> ${booking.preferred_time}</p>
        </div>
        <p style="color:#969696;font-size:14px;line-height:1.6;">We don't wait for opportunity. We create it.</p>
        <p style="color:#969696;font-size:12px;margin-top:32px;">Lucky Money Records · Jamaica</p>
      </div>
    `,
  });
}

export async function sendBookingNotificationToAdmin(booking: {
  full_name: string;
  artist_name?: string;
  email: string;
  whatsapp?: string;
  service_name: string;
  preferred_date: string;
  preferred_time: string;
  budget_jmd?: number;
  project_description?: string;
}) {
  await getResend().emails.send({
    from: FROM(),
    to: ADMIN(),
    subject: `New Booking Inquiry — ${booking.service_name} — ${booking.full_name}`,
    html: `
      <div style="font-family:Montserrat,sans-serif;max-width:600px;margin:0 auto;background:#111;color:#f5f5f5;padding:40px 32px;">
        <h2 style="font-family:'Bebas Neue',sans-serif;color:#D4AF37;letter-spacing:2px;">NEW BOOKING INQUIRY</h2>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:8px 0;color:#969696;width:140px;">Name</td><td style="padding:8px 0;">${booking.full_name}</td></tr>
          <tr><td style="padding:8px 0;color:#969696;">Artist Name</td><td style="padding:8px 0;">${booking.artist_name ?? "—"}</td></tr>
          <tr><td style="padding:8px 0;color:#969696;">Email</td><td style="padding:8px 0;">${booking.email}</td></tr>
          <tr><td style="padding:8px 0;color:#969696;">WhatsApp</td><td style="padding:8px 0;">${booking.whatsapp ?? "—"}</td></tr>
          <tr><td style="padding:8px 0;color:#969696;">Service</td><td style="padding:8px 0;color:#D4AF37;">${booking.service_name}</td></tr>
          <tr><td style="padding:8px 0;color:#969696;">Date</td><td style="padding:8px 0;">${booking.preferred_date}</td></tr>
          <tr><td style="padding:8px 0;color:#969696;">Time</td><td style="padding:8px 0;">${booking.preferred_time}</td></tr>
          <tr><td style="padding:8px 0;color:#969696;">Budget</td><td style="padding:8px 0;">${booking.budget_jmd ? `J$${booking.budget_jmd.toLocaleString()}` : "—"}</td></tr>
          ${booking.project_description ? `<tr><td style="padding:8px 0;color:#969696;vertical-align:top;">Notes</td><td style="padding:8px 0;">${booking.project_description}</td></tr>` : ""}
        </table>
        <p style="color:#969696;font-size:12px;margin-top:32px;">Lucky Money HQ · Admin Notification</p>
      </div>
    `,
  });
}

export async function sendBeatLicenseInquiry(inquiry: {
  licensee_name: string;
  licensee_email: string;
  beat_title: string;
  tier_name: string;
}) {
  await Promise.all([
    getResend().emails.send({
      from: FROM(),
      to: inquiry.licensee_email,
      subject: "Beat License Inquiry Received — Lucky Money Records",
      html: `<div style="font-family:Montserrat,sans-serif;max-width:600px;margin:0 auto;background:#111;color:#f5f5f5;padding:40px 32px;">
        <h1 style="font-family:'Bebas Neue',sans-serif;color:#D4AF37;font-size:32px;letter-spacing:2px;">LUCKY MONEY RECORDS</h1>
        <p>Hi ${inquiry.licensee_name}, your beat licensing inquiry for <strong>${inquiry.beat_title}</strong> (${inquiry.tier_name}) has been received. We'll be in touch within 24–48 hours.</p>
      </div>`,
    }),
    getResend().emails.send({
      from: FROM(),
      to: ADMIN(),
      subject: `Beat License Inquiry — ${inquiry.beat_title}`,
      html: `<div style="font-family:Montserrat,sans-serif;padding:24px;background:#111;color:#f5f5f5;">
        <h2 style="color:#D4AF37;">Beat License Inquiry</h2>
        <p><strong>Beat:</strong> ${inquiry.beat_title}</p>
        <p><strong>Tier:</strong> ${inquiry.tier_name}</p>
        <p><strong>Client:</strong> ${inquiry.licensee_name}</p>
        <p><strong>Email:</strong> ${inquiry.licensee_email}</p>
      </div>`,
    }),
  ]);
}

export async function sendSubscribeConfirmation(email: string) {
  await getResend().emails.send({
    from: FROM(),
    to: email,
    subject: "Welcome to the Lucky Money Movement",
    html: `
      <div style="font-family:Montserrat,sans-serif;max-width:600px;margin:0 auto;background:#111;color:#f5f5f5;padding:40px 32px;">
        <h1 style="font-family:'Bebas Neue',sans-serif;color:#D4AF37;letter-spacing:2px;font-size:36px;">YOU'RE IN.</h1>
        <p>You've joined the Lucky Money movement. Expect exclusive updates, new music announcements and studio drops straight to your inbox.</p>
        <p style="color:#969696;font-size:12px;margin-top:32px;">Lucky Money Records · Jamaica</p>
      </div>
    `,
  });
}
