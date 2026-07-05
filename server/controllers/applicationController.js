import Application from "../models/Application.js";
import Job from "../models/Job.js";

// ======================
// Apply Job
// ======================
export const applyJob = async (req, res) => {
    try {
        const { jobId } = req.params;

        // JWT se login user ki id
        const applicantId = req.user._id;

        // Check Job
        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found",
            });
        }

        // Check Duplicate Application
        const alreadyApplied = await Application.findOne({
            job: jobId,
            applicant: applicantId,
        });

        if (alreadyApplied) {
            return res.status(400).json({
                success: false,
                message: "You have already applied for this job",
            });
        }

        // Create Application
        const application = await Application.create({
            job: jobId,
            applicant: applicantId,
        });

        res.status(201).json({
            success: true,
            message: "Applied Successfully",
            application,
        });
    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ======================
// Get My Applications
// ======================
export const getMyApplications = async (req, res) => {
    try {
        const studentId = req.user._id;

        const applications = await Application.find({
            applicant: studentId,
        })
            .populate("job")
            .populate("applicant", "name email");

        res.status(200).json({
            success: true,
            applications,
        });
    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ======================
// Get Applicants
// ======================
export const getApplicants = async (req, res) => {
    try {
        const { jobId } = req.params;

        const applicants = await Application.find({
            job: jobId,
        })
            .populate("applicant", "name email role")
            .populate("job", "title company");

        res.status(200).json({
            success: true,
            applicants,
        });
    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ======================
// Update Application Status
// ======================
export const updateApplicationStatus = async (req, res) => {
    try {
        const { applicationId } = req.params;
        const { status } = req.body;

        if (!["Pending", "Reviewed", "Accepted", "Rejected"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status",
            });
        }

        const application = await Application.findById(applicationId);

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found",
            });
        }

        application.status = status;

        await application.save();

        res.status(200).json({
            success: true,
            message: "Application status updated successfully",
            application,
        });
    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
