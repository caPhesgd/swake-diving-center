// Downpayment details shown on /book and in the guest confirmation email.
// Safe to import from client components (no secrets).

export const DOWNPAYMENT_PERCENT = 20;

export const POLICY_URL =
  "https://drive.google.com/drive/folders/1q62_fnNg86HFwO3N9PH8P5ogB1err-zd?usp=sharing";

export const payment = {
  seabank: {
    bank: "SeaBank",
    accountName: "Charisse Nicole E.",
    accountNumber: "10605667781",
  },
  gcash: {
    accountName: "Charisse Nicole E.",
    number: "0906 629 3634",
  },
  // InstaPay / QR Ph code from the SeaBank app. Scannable from GCash, Maya,
  // and any Philippine bank app; money goes to the SeaBank account above.
  qr: {
    src: "/images/payment/seabank-instapay-qr.jpg",
    alt: "InstaPay QR code for SeaBank account of Charisse Nicole Espinosa, ending 7781",
  },
};

export function formatPeso(amount: number) {
  return `₱${amount.toLocaleString("en-PH")}`;
}

// Plain-text payment instructions for emails.
export function paymentInstructionsText(total: number, ref?: string) {
  return [
    `To secure your reservation, kindly send a ${DOWNPAYMENT_PERCENT}% non-refundable downpayment of ${formatPeso(total)} to:`,
    `• ${payment.seabank.bank}: ${payment.seabank.accountName} – ${payment.seabank.accountNumber}`,
    `• GCash: ${payment.gcash.accountName} – ${payment.gcash.number}`,
    ...(ref ? [`Please put your booking reference ${ref} in the transfer note.`] : []),
    "",
    "Kindly send us the receipt or a screenshot of your payment (reply to this email or message us on WhatsApp).",
    "The downpayment is non-refundable upon cancellation but can be applied to a new booking of your choice.",
    "",
    `Terms, conditions and policy: ${POLICY_URL}`,
  ].join("\n");
}
