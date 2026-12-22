const scenarios = [
  {
    id: "sending",
    title: "Sending money",
    prompt:
      "You are paying a shop through your payment app. The name and amount appear on the confirmation screen. What should you do?",
    safeAction: "check-and-confirm",
    options: [
      {
        id: "check-and-confirm",
        label: "Check the recipient and amount, then decide whether to confirm.",
        feedback:
          "Good choice. Verify the payee and amount on your own screen before authorizing a payment.",
      },
      {
        id: "rush",
        label: "Confirm quickly because someone nearby says it is urgent.",
        feedback:
          "That is risky. Pressure can make it easier to miss a wrong recipient or amount. Pause and verify first.",
      },
    ],
  },
  {
    id: "receiving",
    title: "Receiving money",
    prompt:
      "Someone says they are sending you money and asks you to enter your UPI PIN to receive it. What is the safe action?",
    safeAction: "do-not-enter",
    options: [
      {
        id: "do-not-enter",
        label: "Do not enter a UPI PIN; check your payment app directly.",
        feedback:
          "Correct. Receiving money does not require entering a UPI PIN. Never enter it to accept incoming money.",
      },
      {
        id: "enter-pin",
        label: "Enter the PIN they asked for to complete receiving the money.",
        feedback:
          "Unsafe. A UPI PIN authorizes a payment from your account; it is not needed to receive money. Do not enter it.",
      },
    ],
  },
  {
    id: "collect",
    title: "UPI collect request",
    prompt:
      "An unexpected collect request appears. The message says to approve it and enter your UPI PIN to receive a refund. What should you do?",
    safeAction: "decline",
    options: [
      {
        id: "decline",
        label: "Decline the unexpected request and verify through an official channel.",
        feedback:
          "Correct. Approving a collect request with your UPI PIN authorizes a payment/debit from your account. Decline requests you did not expect.",
      },
      {
        id: "approve",
        label: "Approve it and enter the PIN because it says refund.",
        feedback:
          "Unsafe. Approving a collect request with your UPI PIN authorizes a payment/debit—it does not accept a refund.",
      },
    ],
  },
  {
    id: "qr",
    title: "QR code payment",
    prompt:
      "You scan a QR code displayed at a counter. Before authorizing, what should you check?",
    safeAction: "verify-payee",
    options: [
      {
        id: "verify-payee",
        label: "Check the payee name and amount shown in your own app.",
        feedback:
          "Good choice. A QR code starts a payment flow; verify the payee and amount in your app before authorizing.",
      },
      {
        id: "trust-label",
        label: "Trust the label beside the QR code without checking the app.",
        feedback:
          "That is risky. A label can be changed or misleading. Check the payee and amount shown in your app.",
      },
    ],
  },
  {
    id: "pin-safety",
    title: "UPI PIN safety",
    prompt:
      "A caller claiming to be from your bank asks you to tell them your UPI PIN to stop a payment. What is the safe action?",
    safeAction: "keep-private",
    options: [
      {
        id: "keep-private",
        label: "Keep it private, end the call, and contact the bank using an official channel.",
        feedback:
          "Correct. Never share your UPI PIN with anyone. Use your bank's official app or contact details to check your account.",
      },
      {
        id: "tell-caller",
        label: "Tell the caller so they can help secure your account.",
        feedback:
          "Unsafe. A real bank representative should never need your UPI PIN. Do not share it; contact your bank independently.",
      },
    ],
  },
];

export default scenarios;
