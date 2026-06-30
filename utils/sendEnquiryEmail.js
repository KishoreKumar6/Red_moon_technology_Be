import nodemailer from 'nodemailer';

const smtpHost = process.env.SMTP_HOST;
const smtpPort = Number(process.env.SMTP_PORT || 587);
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;
const mailFrom = process.env.MAIL_FROM || smtpUser;
const mailTo = process.env.MAIL_TO || 'redmoontechnologyofficial@gmail.com';

export async function sendEnquiryEmail(enquiry) {
  if (!smtpHost || !smtpUser || !smtpPass) {
    console.warn('SMTP not configured, skipping enquiry email');
    return;
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: { user: smtpUser, pass: smtpPass },
  });

  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#111">
      <h2>New Enquiry from Red Moon Technology</h2>
      <p><strong>Name:</strong> ${enquiry.fullName}</p>
      <p><strong>Email:</strong> ${enquiry.email}</p>
      <p><strong>Phone:</strong> ${enquiry.phone}</p>
      <p><strong>Service Required:</strong> ${enquiry.serviceRequired}</p>
      <p><strong>Budget:</strong> ${enquiry.budgetRange || 'Not specified'}</p>
      <p><strong>Message:</strong></p>
      <p>${String(enquiry.message).replace(/\n/g, '<br />')}</p>
    </div>
  `;

  await transporter.sendMail({
    from: mailFrom,
    to: mailTo,
    subject: `New Enquiry: ${enquiry.fullName}`,
    html,
  });
}
