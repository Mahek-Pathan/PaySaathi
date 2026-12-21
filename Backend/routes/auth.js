import { Router } from "express";
import bcrypt from "bcryptjs";
import { rateLimit } from "express-rate-limit";
import User from "../models/User.js";

const router = Router();
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { success: false, message: "Too many attempts. Please try again later." },
});

const publicUser = (user) => ({
  id: user._id,
  fullName: user.fullName,
  email: user.email,
  preferredLanguage: user.preferredLanguage,
  accessibility: user.accessibility,
});

const validEmail = (email) =>
  typeof email === "string" &&
  email.length <= 254 &&
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

router.post("/signup", authLimiter, async (req, res) => {
  const { fullName, email, password, preferredLanguage } = req.body ?? {};
  if (typeof fullName !== "string" || fullName.trim().length < 2 || fullName.trim().length > 80) {
    return res.status(400).json({ success: false, message: "Enter your full name (2 to 80 characters)." });
  }
  if (!validEmail(email)) {
    return res.status(400).json({ success: false, message: "Enter a valid email address." });
  }
  if (typeof password !== "string" || password.length < 10 || password.length > 72) {
    return res.status(400).json({ success: false, message: "Use a password between 10 and 72 characters." });
  }

  try {
    const normalizedEmail = email.trim().toLowerCase();
    const existing = await User.exists({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ success: false, message: "An account with this email already exists." });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const safeLanguage = ["en", "hi", "mr"].includes(preferredLanguage) ? preferredLanguage : "en";
    const user = await User.create({ fullName: fullName.trim(), email: normalizedEmail, passwordHash, preferredLanguage: safeLanguage });

    req.session.regenerate((sessionError) => {
      if (sessionError) {
        return res.status(500).json({ success: false, message: "Could not start a secure session." });
      }
      req.session.userId = user._id.toString();
      req.session.save((saveError) => {
        if (saveError) {
          return res.status(500).json({ success: false, message: "Could not start a secure session." });
        }
        return res.status(201).json({ success: true, data: { user: publicUser(user) } });
      });
    });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ success: false, message: "An account with this email already exists." });
    }
    return res.status(500).json({ success: false, message: "Account creation is temporarily unavailable." });
  }
});

router.post("/login", authLimiter, async (req, res) => {
  const { email, password } = req.body ?? {};
  if (!validEmail(email) || typeof password !== "string" || password.length > 72) {
    return res.status(400).json({ success: false, message: "Enter your email and password." });
  }

  try {
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+passwordHash");
    const matches = user ? await bcrypt.compare(password, user.passwordHash) : false;
    if (!matches) {
      return res.status(401).json({ success: false, message: "Email or password is incorrect." });
    }

    req.session.regenerate((sessionError) => {
      if (sessionError) {
        return res.status(500).json({ success: false, message: "Could not start a secure session." });
      }
      req.session.userId = user._id.toString();
      req.session.save((saveError) => {
        if (saveError) {
          return res.status(500).json({ success: false, message: "Could not start a secure session." });
        }
        return res.status(200).json({ success: true, data: { user: publicUser(user) } });
      });
    });
  } catch {
    return res.status(500).json({ success: false, message: "Sign in is temporarily unavailable." });
  }
});

router.post("/logout", (req, res) => {
  if (!req.session) {
    return res.status(200).json({ success: true });
  }
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).json({ success: false, message: "Could not sign out. Please try again." });
    }
    res.clearCookie("paysaathi.sid");
    return res.status(200).json({ success: true });
  });
});

router.get("/me", async (req, res) => {
  if (!req.session?.userId) {
    return res.status(200).json({ success: true, data: { user: null } });
  }
  try {
    const user = await User.findById(req.session.userId);
    if (!user) {
      req.session.destroy(() => {});
      return res.status(200).json({ success: true, data: { user: null } });
    }
    return res.status(200).json({ success: true, data: { user: publicUser(user) } });
  } catch {
    return res.status(500).json({ success: false, message: "Could not check your session." });
  }
});

export default router;
