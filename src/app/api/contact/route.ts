import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { formType, name, email, phone, message, service, vision, firstName, lastName, subject } = data;

    // SMTP configuration from environment variables
    const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
    const smtpPort = parseInt(process.env.SMTP_PORT || '587');
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || 'info@indieglobalpublications.com';

    // If SMTP credentials are not configured, log a warning and return an informative error.
    if (!smtpUser || !smtpPass) {
      console.error('SMTP credentials are not configured in the .env file.');
      return NextResponse.json(
        { 
          error: 'SMTP configuration is incomplete on the server. Please check SMTP_USER and SMTP_PASS variables.' 
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465, // true for port 465, false for port 587/25
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    // Determine subject and template based on which form was filled
    let emailSubject = `[Lead] New website inquiry`;
    let emailHtml = `<h2>New Website Lead</h2>`;

    if (formType === 'hero') {
      emailSubject = `[Lead] Hero Form Inquiry - ${name}`;
      emailHtml = `
        <div style="font-family: sans-serif; line-height: 1.5; color: #333;">
          <h2 style="color: #c5a880; border-bottom: 1px solid #eee; padding-bottom: 10px;">Hero Contact Lead</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Message:</strong></p>
          <blockquote style="background: #f9f9f9; border-left: 4px solid #c5a880; padding: 10px 15px; margin: 10px 0;">
            ${message}
          </blockquote>
        </div>
      `;
    } else if (formType === 'contact-page') {
      emailSubject = `[Lead] Project inquiry - ${name}`;
      emailHtml = `
        <div style="font-family: sans-serif; line-height: 1.5; color: #333;">
          <h2 style="color: #c5a880; border-bottom: 1px solid #eee; padding-bottom: 10px;">Project inquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Service of Interest:</strong> ${service}</p>
          <p><strong>Vision / Manuscript Details:</strong></p>
          <blockquote style="background: #f9f9f9; border-left: 4px solid #c5a880; padding: 10px 15px; margin: 10px 0;">
            ${vision}
          </blockquote>
        </div>
      `;
    } else if (formType === 'get-in-touch') {
      const fullName = `${firstName} ${lastName}`;
      emailSubject = `[Lead] Get In Touch Form - ${subject || fullName}`;
      emailHtml = `
        <div style="font-family: sans-serif; line-height: 1.5; color: #333;">
          <h2 style="color: #c5a880; border-bottom: 1px solid #eee; padding-bottom: 10px;">Get In Touch Lead</h2>
          <p><strong>Name:</strong> ${fullName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Subject:</strong> ${subject || 'N/A'}</p>
          <p><strong>Message:</strong></p>
          <blockquote style="background: #f9f9f9; border-left: 4px solid #c5a880; padding: 10px 15px; margin: 10px 0;">
            ${message}
          </blockquote>
        </div>
      `;
    } else {
      emailSubject = `[Lead] Website lead submission`;
      emailHtml = `
        <div style="font-family: sans-serif; line-height: 1.5; color: #333;">
          <h2 style="color: #c5a880; border-bottom: 1px solid #eee; padding-bottom: 10px;">General Lead</h2>
          <p><strong>Name:</strong> ${name || 'N/A'}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
          <p><strong>Message:</strong></p>
          <blockquote style="background: #f9f9f9; border-left: 4px solid #c5a880; padding: 10px 15px; margin: 10px 0;">
            ${message || 'N/A'}
          </blockquote>
        </div>
      `;
    }

    const mailOptions = {
      from: `"Indie Global Publications Leads" <${smtpUser}>`,
      to: receiverEmail,
      subject: emailSubject,
      html: emailHtml,
      replyTo: email,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to send email' },
      { status: 500 }
    );
  }
}
