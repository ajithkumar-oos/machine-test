import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import Biodata from "../models/Biodata.js";
import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

//
if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");

// Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads"),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname || "").toLowerCase();
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedExt = [".jpg", ".jpeg", ".png", ".webp"];
  const ext = path.extname(file.originalname || "").toLowerCase();
  if (allowedExt.includes(ext)) cb(null, true);
  else cb(new Error("Only image files are allowed (jpg, jpeg, png, webp)"));
};

// Multer 
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 3 * 1024 * 1024 } // 3MB
});

// Create/Update biodata
router.post("/", protect, upload.single("profileImage"), async (req, res) => {
  try {
    const { fullName, email, phone, dob, gender, address } = req.body;

    if (!fullName || !email || !phone || !dob || !gender || !address) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const payload = {
      userId: req.user.id,
      fullName,
      email,
      phone,
      dob,
      gender,
      address
    };

    if (req.file?.filename) payload.profileImage = req.file.filename;

    const existing = await Biodata.findOne({ userId: req.user.id });

    if (existing) {
      const updated = await Biodata.findOneAndUpdate(
        { userId: req.user.id },
        payload,
        { new: true }
      );
      return res.json({ message: "Biodata updated", biodata: updated });
    }

    const created = await Biodata.create(payload);
    return res.status(201).json({ message: "Biodata submitted", biodata: created });
  } catch (err) {
    console.error(" Biodata POST error:", err);
    return res.status(500).json({ message: err.message || "Server error" });
  }
});

//  biodata
router.get("/my", protect, async (req, res) => {
  try {
    const biodata = await Biodata.findOne({ userId: req.user.id });
    return res.json({ biodata: biodata || null });
  } catch (err) {
    console.error("Biodata MY error:", err);
    return res.status(500).json({ message: err.message || "Server error" });
  }
});

// Admin: all biodata
router.get("/all", protect, isAdmin, async (req, res) => {
  try {
    const all = await Biodata.find().populate("userId", "name email role");
    return res.json({ biodata: all });
  } catch (err) {
    console.error(" Biodata ALL error:", err);
    return res.status(500).json({ message: err.message || "Server error" });
  }
});

export default router;