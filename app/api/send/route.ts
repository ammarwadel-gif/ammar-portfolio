import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    const mailOptions = {
      from: `"Ammar Portfolio" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `📧 رسالة جديدة من ${name}`,
      text: `
الاسم: ${name}
البريد الإلكتروني: ${email}
الرسالة: ${message}
      `,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background: #1a1a1a; color: #fff;">
          <h2 style="color: #06b6d4;">📧 رسالة جديدة من موقع Ammar</h2>
          <hr style="border-color: #06b6d4;">
          <p><strong>👤 الاسم:</strong> ${name}</p>
          <p><strong>📧 البريد الإلكتروني:</strong> ${email}</p>
          <p><strong>💬 الرسالة:</strong></p>
          <div style="background: #2a2a2a; padding: 15px; border-radius: 8px;">
            ${message.replace(/\n/g, '<br>')}
          </div>
          <hr style="border-color: #06b6d4;">
          <p style="font-size: 12px; color: #666;">تم الإرسال من Ammar Portfolio</p>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.messageId);

    return NextResponse.json({ success: true, message: '✅ تم إرسال رسالتك بنجاح!' });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ success: false, message: '❌ حدث خطأ أثناء الإرسال: ' + (error as Error).message }, { status: 500 });
  }
}
