# payments-api engineering standards

1. Reject zero and negative amounts in every money path.
2. Every change to refund logic comes with a test.
3. Error messages say what failed and why.
4. Never log card numbers, tokens, keys, or customer emails.
5. Every refund records who requested it.
6. Refunds over 1,000 need a second approver.
