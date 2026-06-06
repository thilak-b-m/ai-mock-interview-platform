import { Router } from "express";

import { analyzeResumeMock } from "../services/resumeAnalyzer.js";

const router = Router();

/**
 * Body (JSON):
 * {
 *   fileName: string,
 *   mimeType: string,
 *   fileBase64: string // base64 without the data URL prefix
 * }
 */
router.post("/analyze", async (req, res) => {
  try {
    const { fileName, mimeType, fileBase64 } = req.body ?? {};

    if (!fileName || !mimeType || !fileBase64) {
      return res.status(400).json({
        message: "Missing required fields: fileName, mimeType, fileBase64",
      });
    }

    const analysis = await analyzeResumeMock({
      fileName,
      mimeType,
      fileBase64,
    });

    return res.status(200).json({
      analysis,
      meta: {
        fileName,
        mimeType,
        bytesApprox: Math.floor((fileBase64.length * 3) / 4),
      },
    });
  } catch (err) {
    console.error("Resume analyze error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

export default router;
