import express from "express";
import {
    applyJob,
    getMyApplications,
    getApplicants,
    updateApplicationStatus,
} from "../controllers/applicationController.js";

import {
    protect,
    studentOnly,
    recruiterOnly,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Student
router.post("/apply/:jobId", protect, studentOnly, applyJob);

router.get("/my-applications", protect, studentOnly, getMyApplications);

// Recruiter
router.get("/applicants/:jobId", protect, recruiterOnly, getApplicants);

router.patch(
    "/status/:applicationId",
    protect,
    recruiterOnly,
    updateApplicationStatus,
);

export default router;
