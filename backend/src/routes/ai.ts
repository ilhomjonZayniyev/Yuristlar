import { Router, Request, Response } from "express";
import { geminiService } from "../services/geminiService";
import { sendSuccess, sendError, asyncHandler } from "../utils/helpers";
import { authMiddleware } from "../middleware/auth";
import { HTTP_STATUS, ERROR_MESSAGES } from "../config/constants";
import { logger } from "../utils/logger";

const router = Router();

// Ask legal question
router.post(
  "/ask",
  authMiddleware,
  asyncHandler(async (req: Request, res: Response) => {
    const { question } = req.body;

    if (!question) {
      return sendError(res, "Savol majburiy", HTTP_STATUS.BAD_REQUEST);
    }

    const response = await geminiService.askLegalQuestion(question);
    sendSuccess(res, "Javob tayyorlandi", { response });
  }),
);

// Analyze document
router.post(
  "/analyze",
  authMiddleware,
  asyncHandler(async (req: Request, res: Response) => {
    const { document } = req.body;

    if (!document) {
      return sendError(res, "Hujjat majburiy", HTTP_STATUS.BAD_REQUEST);
    }

    const analysis = await geminiService.analyzeDocument(document);
    sendSuccess(res, "Tahlil tayyorlandi", { analysis });
  }),
);

// Generate contract suggestion
router.post(
  "/contract-suggestion",
  authMiddleware,
  asyncHandler(async (req: Request, res: Response) => {
    const { contractType, details } = req.body;

    if (!contractType || !details) {
      return sendError(
        res,
        "Kontrak turi va tafsilotlar majburiy",
        HTTP_STATUS.BAD_REQUEST,
      );
    }

    const suggestion = await geminiService.generateContractSuggestion(
      contractType,
      details,
    );
    sendSuccess(res, "Taklif tayyorlandi", { suggestion });
  }),
);

// Chat with AI
router.post(
  "/chat",
  authMiddleware,
  asyncHandler(async (req: Request, res: Response) => {
    const { message, history } = req.body;

    if (!message) {
      return sendError(res, "Xabar majburiy", HTTP_STATUS.BAD_REQUEST);
    }

    const conversationHistory = history || [];
    const response = await geminiService.chat(message, conversationHistory);

    sendSuccess(res, "Suhbat", {
      response,
      message,
      timestamp: new Date(),
    });
  }),
);

export default router;
