import { sendEmail } from "../src/services/resend.service.js";
import orderCancelled from "../src/emails/templates/order-cancelled.email.js";

const recipient = "tiaraelfashion@gmail.com";

const sampleOrder = {
  id: "ORD-1003",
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

async function testCancelledEmail() {
  try {
    console.log("Preparing order-cancelled email...");

    const email = orderCancelled({
      order: sampleOrder,
      note: "This is a test notification. Your order has not actually been cancelled.",
    });

    const emailId = await sendEmail({
      to: recipient,
      type: "order-cancelled-test",
      subject: email.subject,
      html: email.html,
      text: email.text,
    });

    console.log("Cancellation email accepted by Resend.");
    console.log("Resend Email ID:", emailId);
  } catch (error) {
    console.error("Cancellation email test failed:");
    console.error(error.message);
    process.exitCode = 1;
  }
}

testCancelledEmail();
