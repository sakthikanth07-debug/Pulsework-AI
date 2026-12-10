
import express from "express";

import {
    getAllStudents,
    createStudent,
    getStudentById,
    updateStudentById,
    deleteStudentById,
    registerStudent,
    loginStudent,
    getProfile,
    logoutStudent
} from "../controller/studentController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import validateSchema from "../middleware/validateSchema.js";

const router = express.Router();

// Public auth routes
router.post("/register", validateSchema, registerStudent);
router.post("/login", loginStudent);
router.post("/logout", logoutStudent);

// Protected profile route
router.get("/profile", authMiddleware, getProfile);

// Protected student CRUD routes
router.get("/", authMiddleware, roleMiddleware("admin", "student"), getAllStudents);
router.get("/:id", authMiddleware, roleMiddleware("admin", "student"), getStudentById);
router.post("/", authMiddleware, roleMiddleware("admin"), validateSchema, createStudent);
router.put("/:id", authMiddleware, roleMiddleware("admin"), validateSchema, updateStudentById);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteStudentById);

export default router;
