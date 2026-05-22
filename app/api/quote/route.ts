import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || !body.email || !body.company) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const {
    company, contact, email, phone, country,
    service, partNumber, manufacturer, quantity, urgency, message,
  } = body;

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#0D1526;color:#F1F5F9;padding:32px;border-radius:12px;">
      <div style="border-bottom:2px solid #C9A84C;padding-bottom:16px;margin-bottom:24px;">
        <h1 style="color:#C9A84C;margin:0;font-size:22px;">New Quote Enquiry</h1>
        <p style="margin:4px 0 0;color:#94a3b8;font-size:13px;">Received via oc-automation.com</p>
      </div>

      <h3 style="color:#C9A84C;font-size:13px;text-transform:uppercase;letter-spacing:1px;margin-bottom:12px;">Company Details</h3>
      <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
        ${[
          ["Company", company],
          ["Contact", contact],
          ["Email", email],
          ["Phone", phone || "—"],
          ["Country", country],
          ["Service", service],
        ].map(([k, v]) => `
          <tr>
            <td style="padding:8px 12px;background:#162035;border-bottom:1px solid #1E2A3A;color:#94a3b8;font-size:13px;width:35%">${k}</td>
            <td style="padding:8px 12px;background:#162035;border-bottom:1px solid #1E2A3A;color:#F1F5F9;font-size:13px;">${v}</td>
          </tr>`).join("")}
      </table>

      <h3 style="color:#C9A84C;font-size:13px;text-transform:uppercase;letter-spacing:1px;margin-bottom:12px;">Part Details</h3>
      <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
        ${[
          ["Part Number", partNumber || "—"],
          ["Manufacturer", manufacturer || "—"],
          ["Quantity", quantity || "—"],
          ["Urgency", urgency || "—"],
        ].map(([k, v]) => `
          <tr>
            <td style="padding:8px 12px;background:#162035;border-bottom:1px solid #1E2A3A;color:#94a3b8;font-size:13px;width:35%">${k}</td>
            <td style="padding:8px 12px;background:#162035;border-bottom:1px solid #1E2A3A;color:#F1F5F9;font-size:13px;">${v}</td>
          </tr>`).join("")}
      </table>

      ${message ? `
      <h3 style="color:#C9A84C;font-size:13px;text-transform:uppercase;letter-spacing:1px;margin-bottom:12px;">Additional Information</h3>
      <div style="background:#162035;padding:12px;border-radius:6px;color:#F1F5F9;font-size:13px;line-height:1.6;">${message}</div>
      ` : ""}

      <p style="margin-top:24px;color:#64748b;font-size:11px;text-align:center;">OC Automation — contact@oc-automation.com</p>
    </div>
  `;

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"OC Automation Website" <${process.env.SMTP_USER}>`,
      to: "contact@oc-automation.com",
      replyTo: email,
      subject: `New Quote Enquiry — ${company} (${service || "General"})`,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Quote email error:", err);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
