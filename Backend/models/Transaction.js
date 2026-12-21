import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    recipientName: { type: String, required: true, trim: true, maxlength: 80 },
    demoUpiId: { type: String, required: true, trim: true, maxlength: 80 },
    amountPaise: { type: Number, required: true, min: 100, max: 1000000, validate: Number.isInteger },
    note: { type: String, trim: true, maxlength: 120, default: "" },
    status: { type: String, enum: ["success", "failed", "cancelled"], default: "success" },
    isSimulated: { type: Boolean, required: true, default: true, immutable: true },
  },
  { timestamps: true },
);

transactionSchema.index({ userId:  1, createdAt: -1 });

const Transaction =
  mongoose.models.Transaction || mongoose.model("Transaction", transactionSchema);
export default Transaction;
