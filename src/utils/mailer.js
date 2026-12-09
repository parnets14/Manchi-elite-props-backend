const nodemailer = require('nodemailer');

let transporter;
const getTransporter = () => {
  if (transporter) return transporter;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  const port = parseInt(SMTP_PORT || '465', 10);
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
};

// Escape user-supplied text before putting it in the HTML email
const esc = (s = '') => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const row = (label, value) => (value
  ? `<tr><td style="padding:8px 12px;border:1px solid #eee;background:#faf7ee;font-weight:bold;width:130px">${label}</td>` +
    `<td style="padding:8px 12px;border:1px solid #eee">${esc(value)}</td></tr>`
  : '');

// Sends a new-enquiry notification. Never throws: a mail problem must not break the form.
const sendEnquiryMail = async (enquiry) => {
  const t = getTransporter();
  if (!t) { console.warn('[mail] SMTP not configured, enquiry email skipped'); return; }
  try {
    const to = process.env.MAIL_TO || process.env.SMTP_USER;
    await t.sendMail({
      from: `"Manchi Elite Props Website" <${process.env.SMTP_USER}>`,
      to,
      replyTo: enquiry.email || undefined,
      subject: `New enquiry from ${enquiry.name}${enquiry.type ? ` - ${enquiry.type}` : ''}`,
      text: [
        `Name: ${enquiry.name}`,
        `Phone: ${enquiry.phone}`,
        enquiry.email && `Email: ${enquiry.email}`,
        enquiry.type && `Interested in: ${enquiry.type}`,
        enquiry.budget && `Budget: ${enquiry.budget}`,
        enquiry.city && `City / Location: ${enquiry.city}`,
        enquiry.message && `\nMessage:\n${enquiry.message}`,
      ].filter(Boolean).join('\n'),
      html:
        `<div style="font-family:Arial,sans-serif;max-width:600px">` +
        `<h2 style="color:#c9a84c;margin:0 0 12px">New website enquiry</h2>` +
        `<table style="border-collapse:collapse;width:100%;font-size:14px">` +
        row('Name', enquiry.name) + row('Phone', enquiry.phone) + row('Email', enquiry.email) +
        row('Interested in', enquiry.type) + row('Budget', enquiry.budget) + row('City / Location', enquiry.city) +
        row('Message', enquiry.message) +
        `</table></div>`,
    });
  } catch (err) {
    console.error('[mail] Could not send enquiry email:', err.message);
  }
};

module.exports = { sendEnquiryMail };
