import { sendEmail } from "../src/services/resend.service.js";

const recipient = "tiaraelfashion@gmail.com";

async function testEmail() {
  try {
    console.log("Sending Tiarael test email...");
    console.log(`Recipient: ${recipient}`);

    const emailId = await sendEmail({
      to: recipient,
      type: "test",
      subject: "Welcome to Tiarael — Email Test",
      html: `
        <!DOCTYPE html>
        <html>
          <body style="margin:0;padding:40px;background:#fdf6e8;font-family:Arial,sans-serif;">
            <div style="max-width:560px;margin:auto;background:white;padding:36px;border-radius:12px;">
              <h1 style="font-family:Georgia,serif;color:#5c1678;letter-spacing:5px;">
                TIARAEL
              </h1>

              <h2 style="color:#1d2150;">
                Your email service is working!
              </h2>

              <p style="color:#3a343a;line-height:1.7;">
                Hello,
              </p>

              <p style="color:#3a343a;line-height:1.7;">
                This is a test email from Tiarael. Your Resend
                integration is successfully sending emails from
                your website's backend.
              </p>

              <p style="color:#3a343a;line-height:1.7;">
                We are getting ready to send welcome messages,
                order confirmations and important store updates.
              </p>

              <p style="margin-top:30px;color:#3a343a;">
                With love,<br />
                <strong>The Tiarael Team</strong>
              </p>

              <hr style="border:0;border-top:1px solid #eee;margin:30px 0;" />

              <p style="font-size:12px;color:#888;">
                Tiarael Fashion ·
                <a href="https://tiarael.com">tiarael.com</a>
              </p>
            </div>
          </body>
        </html>
      `,
      text: `
TIARAEL

Your email service is working!

Hello,

This is a test email from Tiarael. Your Resend integration
is successfully sending emails from your website's backend.

With love,
The Tiarael Team

https://tiarael.com
      `,
    });

    console.log("Email successfully accepted by Resend.");
    console.log("Resend Email ID:", emailId);
  } catch (error) {
    console.error("Email test failed:");
    console.error(error.message);
    process.exitCode = 1;
  }
}

testEmail();
