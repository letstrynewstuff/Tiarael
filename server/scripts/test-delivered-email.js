import { sendEmail } from "../src/services/resend.service.js";
import orderDelivered from "../src/emails/templates/order-delivered.email.js";

const recipient = "tiaraelfashion@gmail.com";

const sampleOrder = {
  id: "ORD-1001",
  name: "Mikel",
  total: 250,
  items: [
    {
      name: "Elegant Evening Dress",
      size: "M",
      qty: 1,
      price: 250,
    },
  ],
};

async function testDeliveredEmail() {
  try {
    console.log("Preparing order delivered email...");

    const email = orderDelivered({
      order: sampleOrder,
      note: "Your package has been successfully delivered. Thank you for shopping with Tiarael!",
    });

    console.log("Sending delivered email to:", recipient);

    const emailId = await sendEmail({
      to: recipient,
      type: "order-delivered-test",
      subject: email.subject,
      html: email.html,
      text: email.text,
    });

    console.log("Delivered email accepted by Resend.");
    console.log("Resend Email ID:", emailId);
  } catch (error) {
    console.error("Delivered email test failed:");
    console.error(error.message);
    process.exitCode = 1;
  }
}

testDeliveredEmail();
