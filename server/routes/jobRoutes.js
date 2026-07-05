import express from "express";
import {
    createJob,
    getAllJobs,
    getSingleJob,
    updateJob,
    deleteJob,
} from "../controllers/jobController.js";

const router = express.Router();

// Create Job
router.post("/", createJob);

// Get All Jobs
router.get("/", getAllJobs);

// Get Single Job
router.get("/:id", getSingleJob);

// Update Job
router.put("/:id", updateJob);

// Delete Job
router.delete("/:id", deleteJob);

export default router;
