import express from "express";
import parser from "../middlewear/upload.js";
import Report from "../model/report.js";

const router = express.Router();

// Upload report
router.post("/upload", parser.single("file"), async (req, res) => {
  try {
    const { userId } = req.body;
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const newReport = new Report({
      userId,
      filename: req.file.originalname,
      url: req.file.path,
    });

    await newReport.save();
    res.status(201).json({ message: "Uploaded successfully ✅", report: newReport });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// Fetch all reports for a user
router.get("/:userId", async (req, res) => {
  try {
    const reports = await Report.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.status(200).json(reports);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// Delete a report
router.delete("/:id", async (req, res) => {
  try {
    const report = await Report.findByIdAndDelete(req.params.id);
    if (!report) return res.status(404).json({ message: "Report not found" });
    res.status(200).json({ message: "Deleted successfully ✅" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

export default router;
