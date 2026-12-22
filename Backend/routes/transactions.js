import { Router } from "express";
import mongoose from "mongoose";
import Transaction from "../models/Transaction.js";
import requireAuth from "../middleware/requireAuth.js";

const router = Router();

// These fictional recipients are the only destinations accepted by the simulator.
const demoRecipients = Object.freeze({
  "amit-demo@paysaathi": { name: "Amit Demo Store", upiId: "amit-demo@paysaathi" },
  "meera-demo@paysaathi": { name: "Meera Demo Services", upiId: "meera-demo@paysaathi" },
  "suresh-demo@paysaathi": { name: "Suresh Demo Cafe", upiId: "suresh-demo@paysaathi" },
});

const parseAmount = (value) => {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  const paise = Math.round(value * 100);
  if (!Number.isSafeInteger(paise) || paise < 100 || paise > 1000000 || Math.abs(value * 100 - paise) > 0.000001) return null;
  return paise;
};

router.get("/recipients", (_req, res) => {
  res.json({ success: true, data: Object.values(demoRecipients) });
});

router.use(requireAuth);

router.post("/preview", (req, res) => {
  const { recipientId, amount } = req.body ?? {};
  const recipient = demoRecipients[recipientId];
  const amountPaise = parseAmount(amount);
  if (!recipient || amountPaise === null) {
    return res.status(400).json({ success: false, message: "Choose a demo recipient and an amount between ₹1 and ₹10,000." });
  }
  return res.json({
    success: true,
    data: {
      recipientName: recipient.name,
      demoUpiId: recipient.upiId,
      amountPaise,
      amountRupees: amountPaise / 100,
      isSimulated: true,
      notice: "DEMO ONLY. No money will be transferred.",
    },
  });
});

router.post("/simulate", async (req, res) => {
  const { recipientId, amount, note = "" } = req.body ?? {};
  const recipient = demoRecipients[recipientId];
  const amountPaise = parseAmount(amount);
  if (!recipient || amountPaise === null || typeof note !== "string" || note.length > 120) {
    return res.status(400).json({ success: false, message: "Invalid demo payment details." });
  }
  try {
    const transaction = await Transaction.create({
      userId: new mongoose.Types.ObjectId(req.session.userId),
      recipientName: recipient.name,
      demoUpiId: recipient.upiId,
      amountPaise,
      note: note.trim(),
      status: "success",
      isSimulated: true,
    });
    return res.status(201).json({
      success: true,
      data: {
        id: transaction._id,
        recipientName: transaction.recipientName,
        demoUpiId: transaction.demoUpiId,
        amountPaise: transaction.amountPaise,
        status: transaction.status,
        isSimulated: true,
        createdAt: transaction.createdAt,
      },
    });
  } catch {
    return res.status(500).json({ success: false, message: "The demo transaction could not be saved." });
  }
});

router.get("/", async (req, res) => {
  const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 20, 1), 50);
  try {
    const filter = { userId: req.session.userId };
    if (req.query.cursor) {
      if (!mongoose.isValidObjectId(req.query.cursor)) {
        return res.status(400).json({ success: false, message: "Invalid transaction cursor." });
      }
      const cursor = await Transaction.findOne({ _id: req.query.cursor, userId: req.session.userId }).select("createdAt");
      if (!cursor) return res.status(400).json({ success: false, message: "Invalid transaction cursor." });
      filter.createdAt = { $lt: cursor.createdAt };
    }
    const items = await Transaction.find(filter).sort({ createdAt: -1, _id: -1 }).limit(limit + 1).lean();
    const hasMore = items.length > limit;
    const page = hasMore ? items.slice(0, limit) : items;
    return res.json({
      success: true,
      data: page.map(({ _id, recipientName, demoUpiId, amountPaise, note, status, isSimulated, createdAt }) => ({
        id: _id, recipientName, demoUpiId, amountPaise, note, status, isSimulated, createdAt,
      })),
      nextCursor: hasMore ? page[page.length - 1]._id : null,
    });
  } catch {
    return res.status(500).json({ success: false, message: "Transaction history is temporarily unavailable." });
  }
});

export default router;
