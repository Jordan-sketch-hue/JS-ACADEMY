import { Resend } from 'resend'
import type { BookingRecord } from './booking'

function getResend() {
  if (!process.env.RESEND_API_KEY) return null
  return new Resend(process.env.RESEND_API_KEY)
}
const FROM = 'The Klawd Effect <bookings@theklawdeffect.com>'

function formatDate(d: string) {
  return new Date(d + 'T12:00:00').toLocaleDateString('en-JM', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })
}

function formatTime(t: string) {
  const [h, m] = t.split(':').map(Number)
  const ampm = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 || 12
  return `${h12}:${m.toString().padStart(2, '0')} ${ampm}`
}

// Sent when a client submits a booking (status = pending, awaiting staff confirmation)
export async function sendBookingReceived(booking: BookingRecord) {
  const r = getResend()
  if (!r) return
  await r.emails.send({
    from: FROM,
    to: booking.email,
    subject: `Booking Request Received — ${booking.booking_ref} · The Klawd Effect`,
    html: `
<div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #302522;">
  <p style="font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: #A77C70;">THE KLAWD EFFECT</p>
  <h1 style="font-size: 22px; font-weight: 300; margin: 8px 0 24px;">We've received your booking request.</h1>
  <p style="font-size:14px; color:#514844; margin-bottom:20px;">Your appointment is <strong>pending confirmation</strong>. You'll receive another email once it's approved.</p>
  <table style="width:100%; border-collapse:collapse; font-size:14px;">
    <tr><td style="padding: 8px 0; color:#514844; border-bottom:1px solid #EEE8DF;">Reference</td><td style="padding:8px 0; border-bottom:1px solid #EEE8DF; font-weight:600;">${booking.booking_ref}</td></tr>
    <tr><td style="padding: 8px 0; color:#514844; border-bottom:1px solid #EEE8DF;">Date</td><td style="padding:8px 0; border-bottom:1px solid #EEE8DF;">${formatDate(booking.appointment_date)}</td></tr>
    <tr><td style="padding: 8px 0; color:#514844; border-bottom:1px solid #EEE8DF;">Time</td><td style="padding:8px 0; border-bottom:1px solid #EEE8DF;">${formatTime(booking.appointment_time)}</td></tr>
    <tr><td style="padding: 8px 0; color:#514844; border-bottom:1px solid #EEE8DF;">Service</td><td style="padding:8px 0; border-bottom:1px solid #EEE8DF;">${booking.service_slug.toUpperCase()}</td></tr>
    ${booking.deposit_required > 0 ? `<tr><td style="padding: 8px 0; color:#514844;">Deposit required</td><td style="padding:8px 0; color:#C00;">J$${(booking.deposit_required / 100).toLocaleString()} (details to follow)</td></tr>` : ''}
  </table>
  <p style="font-size:11px; color:#999; margin-top:32px;">Questions? DM us @theklawdeffect</p>
</div>`,
  })
}

// Sent when staff confirms the booking (status → confirmed)
export async function sendBookingConfirmation(booking: BookingRecord) {
  const r = getResend()
  if (!r) return
  await r.emails.send({
    from: FROM,
    to: booking.email,
    subject: `Booking Confirmed — ${booking.booking_ref} · The Klawd Effect`,
    html: `
<div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #302522;">
  <p style="font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: #A77C70;">THE KLAWD EFFECT</p>
  <h1 style="font-size: 22px; font-weight: 300; margin: 8px 0 24px;">Your appointment is confirmed.</h1>
  <table style="width:100%; border-collapse:collapse; font-size:14px;">
    <tr><td style="padding: 8px 0; color:#514844; border-bottom:1px solid #EEE8DF;">Reference</td><td style="padding:8px 0; border-bottom:1px solid #EEE8DF; font-weight:600;">${booking.booking_ref}</td></tr>
    <tr><td style="padding: 8px 0; color:#514844; border-bottom:1px solid #EEE8DF;">Date</td><td style="padding:8px 0; border-bottom:1px solid #EEE8DF;">${formatDate(booking.appointment_date)}</td></tr>
    <tr><td style="padding: 8px 0; color:#514844; border-bottom:1px solid #EEE8DF;">Time</td><td style="padding:8px 0; border-bottom:1px solid #EEE8DF;">${formatTime(booking.appointment_time)}</td></tr>
    <tr><td style="padding: 8px 0; color:#514844; border-bottom:1px solid #EEE8DF;">Service</td><td style="padding:8px 0; border-bottom:1px solid #EEE8DF;">${booking.service_slug.toUpperCase()}</td></tr>
    ${booking.deposit_required > 0 ? `<tr><td style="padding: 8px 0; color:#514844;">Deposit</td><td style="padding:8px 0; color:${booking.deposit_paid >= booking.deposit_required ? '#228B22' : '#C00'};">J$${(booking.deposit_required / 100).toLocaleString()} ${booking.deposit_paid >= booking.deposit_required ? '(paid)' : '(outstanding)'}</td></tr>` : ''}
  </table>
  <p style="font-size:13px; color:#514844; margin-top:24px;">Please arrive with clean, polish-free nails. Cancellations require 24 hours notice.</p>
  <p style="font-size:11px; color:#999; margin-top:32px;">Questions? DM us @theklawdeffect</p>
</div>`,
  })
}

export async function sendBookingReminder(booking: BookingRecord) {
  const r = getResend()
  if (!r) return
  await r.emails.send({
    from: FROM,
    to: booking.email,
    subject: `Reminder: Your appointment tomorrow — The Klawd Effect`,
    html: `
<div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #302522;">
  <p style="font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: #A77C70;">THE KLAWD EFFECT</p>
  <h1 style="font-size: 20px; font-weight: 300; margin: 8px 0 16px;">Your appointment is tomorrow.</h1>
  <p style="font-size:14px; color:#514844;">${formatDate(booking.appointment_date)} at ${formatTime(booking.appointment_time)}</p>
  <p style="font-size:13px; color:#514844; margin-top:16px;">Please arrive with clean, polish-free nails. If you need to cancel, please do so at least 24 hours in advance.</p>
  <p style="font-size:11px; color:#999; margin-top:32px;">Ref: ${booking.booking_ref} · @theklawdeffect</p>
</div>`,
  })
}

export async function sendCancellationNotice(booking: BookingRecord) {
  const r = getResend()
  if (!r) return
  await r.emails.send({
    from: FROM,
    to: booking.email,
    subject: `Appointment Cancelled — ${booking.booking_ref}`,
    html: `
<div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #302522;">
  <p style="font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: #A77C70;">THE KLAWD EFFECT</p>
  <h1 style="font-size: 20px; font-weight: 300; margin: 8px 0 16px;">Your appointment has been cancelled.</h1>
  <p style="font-size:14px; color:#514844;">Ref: ${booking.booking_ref}</p>
  ${booking.cancellation_reason ? `<p style="font-size:13px; color:#514844;">Reason: ${booking.cancellation_reason}</p>` : ''}
  <p style="font-size:13px; color:#514844; margin-top:16px;">To rebook, visit theklawdeffect.com/booking or DM us @theklawdeffect.</p>
</div>`,
  })
}
