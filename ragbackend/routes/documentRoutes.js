import express from "express";
import upload from "../middleware/upload.js"
import {
    uploadDocument,
    askQuestion
} from "../controllers/documentController.js"

const router=express.Router();
router.use((req,res,next) => {
    req.userId="user_001";
    next();
})

router.post(
    "/upload",
    upload.single("file"),
    uploadDocument
);

//ask question

router.post("/ask",askQuestion);

export default router;