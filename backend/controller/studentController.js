import crypto from "node:crypto";
import Student from "../model/Student.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";

function getCookieOptions() {
    const isProduction = process.env.NODE_ENV === "production";
    return {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
        path: "/",
    };
}

function sanitizeStudent(studentDoc) {
    const obj = studentDoc.toObject ? studentDoc.toObject() : { ...studentDoc };
    delete obj.password;
    return obj;
}

export const registerStudent = async (req, res, next) => {
    try {
        const { name, email, department, age, password } = req.body;

        if (!password || typeof password !== "string" || password.trim().length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters long",
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const existingStudent = await Student.findOne({ email: normalizedEmail });
        if (existingStudent) {
            return res.status(409).json({
                success: false,
                message: "Email already registered",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const student = await Student.create({
            name: name.trim(),
            email: normalizedEmail,
            department: department.trim(),
            age,
            password: hashedPassword,
            role: "admin",
        });

        return res.status(201).json({
            success: true,
            message: "Student registered successfully",
            student: sanitizeStudent(student),
        });
    } catch (error) {
        next(error);
    }
};

export const getAllStudents = async (req, res, next) => {
    try {
        const students = await Student.find().select("-password");
        logger.info("ALL STUDENTS FETCHED SUCCESSFULLY");
        return res.status(200).json(students);
    } catch (error) {
        next(error);
    }
};

export const createStudent = async (req, res, next) => {
    try {
        let imageUrl = req.body.imageUrl || "";
        let imagePublicId = req.body.imagePublicId || "";
        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }

        const rawPassword =
            typeof req.body.password === "string" && req.body.password.trim()
                ? req.body.password
                : crypto.randomBytes(16).toString("hex");

        const student = await Student.create({
            name: req.body.name.trim(),
            email: req.body.email.trim().toLowerCase(),
            department: req.body.department.trim(),
            age: req.body.age,
            password: await bcrypt.hash(rawPassword, 10),
            imageurl: imageUrl,
            impagePublicId: imagePublicId,
        });

        logger.info("Student added", { studentId: student.id });
        return res.status(201).json({
            success: true,
            message: "Student created successfully",
            student: sanitizeStudent(student),
        });
    } catch (error) {
        next(error);
    }
};

export const getStudentById = async (req, res, next) => {
    try {
        const student = await Student.findById(req.params.id).select("-password");
        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found",
            });
        }
        return res.status(200).json(student);
    } catch (error) {
        next(error);
    }
};

export const updateStudentById = async (req, res, next) => {
    try {
        const updates = {
            name: req.body.name.trim(),
            email: req.body.email.trim().toLowerCase(),
            department: req.body.department.trim(),
            age: req.body.age,
        };

        if (typeof req.body.password === "string" && req.body.password.trim()) {
            updates.password = await bcrypt.hash(req.body.password, 10);
        }
        if (req.body.imageUrl !== undefined) {
            updates.imageurl = req.body.imageUrl;
        }
        if (req.body.imagePublicId !== undefined) {
            updates.impagePublicId = req.body.imagePublicId;
        }

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            updates,
            { returnDocument: "after", runValidators: true }
        ).select("-password");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found",
            });
        }

        logger.info("Student updated", { studentId: student.id });
        return res.status(200).json(student);
    } catch (error) {
        next(error);
    }
};

export const deleteStudentById = async (req, res, next) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id).select("-password");
        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found",
            });
        }

        logger.info("Student deleted", { studentId: student.id });
        return res.status(200).json({
            success: true,
            message: "Student deleted successfully",
        });
    } catch (error) {
        next(error);
    }
};

export const loginStudent = async (req, res, next) => {
    try {
        const { email, password } = req.body || {};

        if (!email || typeof email !== "string" || !password || typeof password !== "string") {
            return res.status(400).json({
                success: false,
                message: "Email and password are required",
            });
        }

        const student = await Student.findOne({
            email: email.trim().toLowerCase(),
        }).select("+password");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found",
            });
        }

        const isMatch = await bcrypt.compare(password, student.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid password",
            });
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not defined in environment variables");
        }

        const token = jwt.sign(
            {
                id: student._id,
                name: student.name,
                role: student.role,
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("token", token, {
            ...getCookieOptions(),
            maxAge: 24 * 60 * 60 * 1000,
        });

        logger.info("Student logged in successfully", {
            studentId: student.id,
            email: student.email,
        });

        return res.status(200).json({
            success: true,
            message: "Login successful",
        });
    } catch (error) {
        console.error("Login error:", error);
        next(error);
    }
};

export const getProfile = async (req, res, next) => {
    res.set("Cache-Control", "no-store");

    try {
        const student = await Student.findById(req.user.id)
            .select("name email department age imageurl role");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found",
            });
        }

        return res.status(200).json({
            success: true,
            student,
        });
    } catch (error) {
        next(error);
    }
};

export const logoutStudent = (req, res) => {
    res.clearCookie("token", getCookieOptions());

    return res.status(200).json({
        success: true,
        message: "Logout successful",
    });
};
