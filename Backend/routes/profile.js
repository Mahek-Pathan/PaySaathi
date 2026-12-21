import { Router } from "express";
import User from "../models/User.js";
import requireAuth from "../middleware/requireAuth.js";

const router = Router();
router.use(requireAuth);

router.get("/", async (req, res) => {
  try {
    const user = await User.findById(req.session.userId);
    if (!user) return res.status(404).json({ success: false, message: "Account not found." });
    return res.json({ success: true, data: { user: {
      id: user._id, fullName: user.fullName, email: user.email,
      preferredLanguage: user.preferredLanguage, accessibility: user.accessibility,
    } } });
  } catch {
    return res.status(500).json({ success: false, message: "Profile is temporarily unavailable." });
  }
});

router.put("/preferences", async (req, res) => {
  const { preferredLanguage, accessibility } = req.body ?? {};
  const update = {};
  if (preferredLanguage !== undefined) {
    if (!["en", "hi", "mr"].includes(preferredLanguage)) {
      return res.status(400).json({ success: false, message: "Choose English, Hindi, or Marathi." });
    }
    update.preferredLanguage = preferredLanguage;
  }
  if (accessibility !== undefined) {
    if (!accessibility || typeof accessibility !== "object" || Array.isArray(accessibility) ||
        Object.keys(accessibility).some((key) => !["largeText", "simplifiedMode"].includes(key)) ||
        Object.values(accessibility).some((value) => typeof value !== "boolean")) {
      return res.status(400).json({ success: false, message: "Invalid accessibility preferences." });
    }
    for (const [key, value] of Object.entries(accessibility)) update[`accessibility.${key}`] = value;
  }
  if (!Object.keys(update).length) {
    return res.status(400).json({ success: false, message: "No supported preferences were provided." });
  }
  try {
    const user = await User.findByIdAndUpdate(req.session.userId, { $set: update }, { new: true, runValidators: true });
    if (!user) return res.status(404).json({ success: false, message: "Account not found." });
    return res.json({ success: true, data: { preferredLanguage: user.preferredLanguage, accessibility: user.accessibility } });
  } catch {
    return res.status(500).json({ success: false, message: "Preferences could not be saved." });
  }
});

export default router;
