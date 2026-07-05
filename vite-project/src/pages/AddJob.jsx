import { useState } from "react";
import { createJob } from "../services/jobService";

const AddJob = () => {
    const [job, setJob] = useState({
        title: "",
        company: "",
        location: "",
        salary: "",
        description: "",
        jobType: "Full Time",
    });

    const handleChange = (e) => {
        setJob({
            ...job,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await createJob(job);

            alert(res.data.message);

            setJob({
                title: "",
                company: "",
                location: "",
                salary: "",
                description: "",
                jobType: "Full Time",
            });
        } catch (error) {
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <div className="max-w-3xl mx-auto py-10">
            <h1 className="text-3xl font-bold mb-8">Add New Job</h1>

            <form onSubmit={handleSubmit} className="space-y-5">
                <input
                    type="text"
                    name="title"
                    placeholder="Job Title"
                    value={job.title}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg"
                />

                <input
                    type="text"
                    name="company"
                    placeholder="Company"
                    value={job.company}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg"
                />

                <input
                    type="text"
                    name="location"
                    placeholder="Location"
                    value={job.location}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg"
                />

                <input
                    type="text"
                    name="salary"
                    placeholder="Salary"
                    value={job.salary}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg"
                />

                <textarea
                    name="description"
                    placeholder="Job Description"
                    value={job.description}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg"
                    rows="5"
                />

                <select
                    name="jobType"
                    value={job.jobType}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg"
                >
                    <option>Full Time</option>
                    <option>Part Time</option>
                    <option>Internship</option>
                    <option>Remote</option>
                </select>

                <button className="w-full bg-purple-600 text-white py-3 rounded-lg">
                    Add Job
                </button>
            </form>
        </div>
    );
};

export default AddJob;
