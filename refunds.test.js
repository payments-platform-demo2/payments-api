const test = require("node:test");
const assert = require("node:assert");
const { refundPayment } = require("../src/refunds");

test("a full refund works", () => {
  const payment = { amount: 100, refunded: 0 };
  const result = refundPayment(payment, 100);
  assert.strictEqual(result.amount, 100);
});
