// readReport.route.js
import express from "express";
import axios from "axios";
import Report from "../model/report.js";

const router = express.Router();

// GET /api/reports/read/:id
router.get("/:id", async (req, res) => {
  try {
    const reportId = req.params.id;

    // DB se report fetch karo
    const report = await Report.findById(reportId);
    if (!report) return res.status(404).json({ message: "Report not found" });

    const pdfUrl = report.url; // Already uploaded in Cloudinary

    // Gemini AI API call
    // ✅ Replace endpoint with actual Gemini API URL if different
    const gemenResponse = await axios.post(
      "https://api.gemen.ai/scan",
      { file_url: pdfUrl },
      {
        headers: {
          "Authorization": `Bearer ${process.env.GEMEN_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    // Return Gemini response to frontend
    res.status(200).json({
      success: true,
      aiData: gemenResponse.data,
    });

  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({
      success: false,
      message: error.response?.data || error.message,
    });
  }
});

export default router;
