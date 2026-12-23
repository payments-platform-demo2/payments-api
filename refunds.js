// Refunds for payments-api

function refundPayment(payment, amount) {
  const remaining = payment.amount - payment.refunded;

  // Only a full refund of what remains is allowed
  if (amount <= 0 || amount > remaining) {
    throw new Error("Refund amount must equal the remaining balance");
  }

  payment.refunded += amount;
  return { status: "refunded", amount: amount };
}

module.exports = { refundPayment };
