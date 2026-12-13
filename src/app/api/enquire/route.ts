import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

interface EnquiryPayload {
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  travellingFrom?: string;
  travellingTo?: string;
  dateTime?: string;
  returnJourney?: string;
  privacyConsent?: boolean;
  companyWebsite?: string;
  submittedFrom?: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;

    // Honeypot bot check — silently succeed without sending email
    if (body.companyWebsite && body.companyWebsite.trim() !== "") {
      return NextResponse.json({ ok: true });
    }

    const firstName = (body.firstName || "").trim();
    const lastName = (body.lastName || "").trim();
    const phone = (body.phone || "").trim();
    const email = (body.email || "").trim();
    const travellingFrom = (body.travellingFrom || "").trim();
    const travellingTo = (body.travellingTo || "").trim();
    const dateTime = (body.dateTime || "").trim();
    const returnJourney = (body.returnJourney || "").trim() || "Not specified";
    const privacyConsent = Boolean(body.privacyConsent);
    const submittedFrom = (body.submittedFrom || "").trim();

    const fieldErrors: Record<string, string> = {};
    if (!firstName) fieldErrors.firstName = "This field is required";
    if (!lastName) fieldErrors.lastName = "This field is required";
    if (!phone) fieldErrors.phone = "This field is required";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fieldErrors.email = "Please enter a valid email address";
    }
    if (!travellingFrom) fieldErrors.travellingFrom = "This field is required";
    if (!travellingTo) fieldErrors.travellingTo = "This field is required";
    if (!dateTime) fieldErrors.dateTime = "This field is required";
    if (!privacyConsent) fieldErrors.privacyConsent = "This field is required";

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please fill in all required fields.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST || "mail.octapuz.com";
    const smtpPort = Number(process.env.SMTP_PORT || "587");
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpFrom = process.env.SMTP_FROM || smtpUser || "info@encoreexecutive.co.uk";
    const enquiryTo = process.env.ENQUIRY_TO || "info@encoreexecutive.co.uk";

    if (!smtpUser || !smtpPass || smtpPass === "USE_SECURE_ENVIRONMENT_VARIABLE" || smtpPass === "YOUR_ACTUAL_MAILBOX_PASSWORD") {
      console.error("[Enquiry API] Missing SMTP_USER or SMTP_PASS environment variables.");
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email service is not configured yet. Please contact us directly on 01924 806 407.",
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      requireTLS: smtpPort === 587,
      tls: {
        rejectUnauthorized: true,
      },
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const formattedDateTime = dateTime.replace("T", " ");

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #161616; line-height: 1.6;">
        <h2 style="color: #EE7023; margin-bottom: 16px;">Website Enquiry</h2>
        <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
          <tr><td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Name</strong></td><td style="padding: 8px; border-bottom: 1px solid #ddd;">${escapeHtml(firstName)} ${escapeHtml(lastName)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Phone/Mobile</strong></td><td style="padding: 8px; border-bottom: 1px solid #ddd;">${escapeHtml(phone)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Email</strong></td><td style="padding: 8px; border-bottom: 1px solid #ddd;">${email ? escapeHtml(email) : "Not provided"}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Travelling from</strong></td><td style="padding: 8px; border-bottom: 1px solid #ddd;">${escapeHtml(travellingFrom)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Travelling to</strong></td><td style="padding: 8px; border-bottom: 1px solid #ddd;">${escapeHtml(travellingTo)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Date and Time</strong></td><td style="padding: 8px; border-bottom: 1px solid #ddd;">${escapeHtml(formattedDateTime)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Return Journey</strong></td><td style="padding: 8px; border-bottom: 1px solid #ddd;">${escapeHtml(returnJourney)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Privacy Consent</strong></td><td style="padding: 8px; border-bottom: 1px solid #ddd;">Agreed</td></tr>
        </table>
        ${
          submittedFrom
            ? `<p style="margin-top: 16px; color: #606060; font-size: 13px;">This form submitted at: ${escapeHtml(submittedFrom)}</p>`
            : ""
        }
      </div>
    `;

    const textBody = [
      "Website Enquiry",
      `Name: ${firstName} ${lastName}`,
      `Phone/Mobile: ${phone}`,
      `Email: ${email || "Not provided"}`,
      `Travelling from: ${travellingFrom}`,
      `Travelling to: ${travellingTo}`,
      `Date and Time: ${formattedDateTime}`,
      `Return Journey: ${returnJourney}`,
      "Privacy Consent: Agreed",
      submittedFrom ? `This form submitted at: ${submittedFrom}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    await transporter.sendMail({
      from: `"Encore Executive" <${smtpFrom}>`,
      to: enquiryTo,
      ...(email ? { replyTo: email } : {}),
      subject: "Website Enquiry",
      text: textBody,
      html: htmlBody,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[Enquiry API] SMTP send failed:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to send your enquiry at the moment. Please try again or call 01924 806 407.",
      },
      { status: 500 }
    );
  }
}
