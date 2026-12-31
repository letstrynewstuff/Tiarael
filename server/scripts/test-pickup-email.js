import { sendEmail } from "../src/services/resend.service.js";
import orderPickup from "../src/emails/templates/order-pickup.email.js";

const recipient = "tiaraelfashion@gmail.com";

const sampleOrder = {
  id: "ORD-1002",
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

async function testPickupEmail() {
  try {
    console.log("Preparing ready-for-pickup email...");

    const email = orderPickup({
      order: sampleOrder,
      pickupDetails:
        "Please collect your order from our designated pickup location. Contact us to arrange your collection.",
      note: "Your order is ready. Thank you for shopping with Tiarael!",
    });

    const emailId = await sendEmail({
      to: recipient,
      type: "order-pickup-test",
      subject: email.subject,
      html: email.html,
      text: email.text,
    });

    console.log("Pickup email accepted by Resend.");
    console.log("Resend Email ID:", emailId);
  } catch (error) {
    console.error("Pickup email test failed:");
    console.error(error.message);
    process.exitCode = 1;
  }
}

testPickupEmail();
