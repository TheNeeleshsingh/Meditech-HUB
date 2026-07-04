import nodemailer from 'nodemailer';

// Creates a transporter. Uses environment variables or falls back to an Ethereal test account.
async function getTransporter() {
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  } else {
    // Generate test account automatically for local development
    console.log("Creating Ethereal Test Account...");
    const testAccount = await nodemailer.createTestAccount();
    return nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
  }
}

export async function sendEmail({ to, subject, html }: { to: string; subject: string; html: string }) {
  try {
    const transporter = await getTransporter();
    
    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM || '"Meditech HUB" <noreply@meditechhub.com>',
      to,
      subject,
      html,
    });

    console.log("Message sent: %s", info.messageId);
    
    // Preview URL is only available when using Ethereal
    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
      console.log("Preview URL: %s", previewUrl);
    }
    
    return { success: true, messageId: info.messageId, previewUrl };
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, error };
  }
}

export const getCustomerConfirmationTemplate = (name: string, inquiryType: string) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: 'Inter', Arial, sans-serif; background-color: #f4f7f6; color: #0B132B; line-height: 1.6; padding: 20px; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; padding: 30px; border-radius: 12px; border-top: 5px solid #00B4D8; box-shadow: 0 4px 15px rgba(0,0,0,0.05); }
    .header { text-align: center; margin-bottom: 20px; }
    .header h1 { color: #0077B6; margin: 0; font-size: 24px; }
    .content { font-size: 16px; color: #1C2541; }
    .footer { margin-top: 30px; font-size: 12px; color: #6c757d; text-align: center; border-top: 1px solid #e9ecef; padding-top: 15px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Meditech HUB</h1>
    </div>
    <div class="content">
      <p>Dear ${name},</p>
      <p>Thank you for reaching out to Meditech HUB regarding your <strong>${inquiryType}</strong> request. We have successfully received your submission.</p>
      <p>Our medical equipment specialists are currently reviewing your requirements and will contact you within <strong>24 hours</strong> to provide detailed information and assistance.</p>
      <p>If you require immediate technical support or have urgent questions, please don't hesitate to call our 24/7 hotline at +91 98765 43211.</p>
      <p>Best Regards,<br>The Meditech HUB Team</p>
    </div>
    <div class="footer">
      <p>&copy; ${new Date().getFullYear()} Meditech HUB. All rights reserved.</p>
      <p>Premium Healthcare Technology Solutions</p>
    </div>
  </div>
</body>
</html>
`;

export const getAdminNotificationTemplate = (data: any) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: 'Inter', Arial, sans-serif; background-color: #f4f7f6; color: #0B132B; line-height: 1.6; padding: 20px; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; padding: 30px; border-radius: 12px; border-top: 5px solid #0B132B; box-shadow: 0 4px 15px rgba(0,0,0,0.05); }
    h2 { color: #0B132B; border-bottom: 1px solid #e9ecef; padding-bottom: 10px; margin-top: 0; }
    .details { background: #f8fafc; padding: 15px; border-radius: 8px; border: 1px solid #cbd5e1; margin-bottom: 20px; }
    .details p { margin: 8px 0; font-size: 14px; }
    .details strong { color: #0077B6; display: inline-block; width: 130px; }
    .message-box { background: #ffffff; padding: 15px; border: 1px solid #cbd5e1; border-radius: 6px; font-style: italic; }
  </style>
</head>
<body>
  <div class="container">
    <h2>New Inquiry Received</h2>
    <p>A new inquiry has been submitted via the Meditech HUB platform. Please review the details below:</p>
    
    <div class="details">
      <p><strong>Customer Name:</strong> ${data.customerName}</p>
      <p><strong>Hospital/Clinic:</strong> ${data.hospital || 'N/A'}</p>
      <p><strong>Email Address:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
      <p><strong>Phone Number:</strong> ${data.phone}</p>
      <p><strong>Inquiry Type:</strong> ${data.inquiryType}</p>
      <p><strong>Product ID:</strong> ${data.productId || 'General Inquiry'}</p>
      <p><strong>Timestamp:</strong> ${new Date().toLocaleString()}</p>
    </div>
    
    <h3>Requirements / Message:</h3>
    <div class="message-box">
      ${data.message.replace(/\n/g, '<br>')}
    </div>
    
    <p style="margin-top: 25px; font-size: 13px; color: #6c757d;">Log in to the Admin Dashboard to manage this inquiry and track its status.</p>
  </div>
</body>
</html>
`;
