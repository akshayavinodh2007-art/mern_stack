import express from "express";
import { askGemini} from "../controller/aiController.js";
import aiRateLimiter from "../middleware/aiRateLimiter.js";
const router=express.Router();
//only logged-in users can ask gemini


//ai assistant route
router.post(
    "/ask",
    askGemini
);
export default router;