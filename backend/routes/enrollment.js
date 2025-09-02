import express from "express";
import Enrollment from "../models/Enrollment.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create enrollment
router.post("/", protect, async (req, res) => {
  try {
    const payload = { ...req.body, user: req.userId };
    const enrollment = await Enrollment.create(payload);
    res.status(201).json(enrollment);
  } catch (err) {
    res.status(400).json({ message: "Create failed", error: err.message });
  }
});

// Read with pagination, search, filters
// query: page, limit, search (matches name, fatherName, email), gender, maritalStatus
router.get("/", protect, async (req, res) => {
  try {
    const page = parseInt(req.query.page || "1");
    const limit = parseInt(req.query.limit || "5");
    const search = (req.query.search || "").trim();
    const gender = (req.query.gender || "").trim();
    const maritalStatus = (req.query.maritalStatus || "").trim();

    const q = { user: req.userId };
    if (search) {
      q.$or = [
        { name: { $regex: search, $options: "i" } },
        { fatherName: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { contactNumber: { $regex: search, $options: "i" } }
      ];
    }
    if (gender) q.gender = gender;
    if (maritalStatus) q.maritalStatus = maritalStatus;

    const total = await Enrollment.countDocuments(q);
    const data = await Enrollment.find(q)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      total,
      page,
      totalPages: Math.ceil(total / limit),
      data
    });
  } catch (err) {
    res.status(500).json({ message: "Fetch failed", error: err.message });
  }
});

// Update
router.put("/:id", protect, async (req, res) => {
  try {
    const upd = await Enrollment.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      req.body,
      { new: true }
    );
    if (!upd) return res.status(404).json({ message: "Not found" });
    res.json(upd);
  } catch (err) {
    res.status(400).json({ message: "Update failed", error: err.message });
  }
});

// Delete
router.delete("/:id", protect, async (req, res) => {
  try {
    const del = await Enrollment.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!del) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(400).json({ message: "Delete failed", error: err.message });
  }
});

export default router;
