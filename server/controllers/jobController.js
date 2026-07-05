import Job from "../models/Job.js";

// Create Job
export const createJob = async (req, res) => {
    try {
        const { title, company, location, salary, description, jobType } =
            req.body;

        if (!title || !company || !location || !salary || !description) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields",
            });
        }

        const job = await Job.create({
            title,
            company,
            location,
            salary,
            description,
            jobType,
        });

        res.status(201).json({
            success: true,
            message: "Job Created Successfully",
            job,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get All Jobs
export const getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            jobs,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get Single Job
export const getSingleJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found",
            });
        }

        res.status(200).json({
            success: true,
            job,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Update Job
export const updateJob = async (req, res) => {
    try {
        const job = await Job.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
        });

        res.status(200).json({
            success: true,
            message: "Job Updated Successfully",
            job,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Delete Job
export const deleteJob = async (req, res) => {
    try {
        await Job.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Job Deleted Successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
