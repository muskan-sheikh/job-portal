import { useEffect, useState } from "react";
import { getAllJobs } from "../services/jobService";
import JobCard from "../components/JobCard";

const Jobs = () => {
    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        fetchJobs();
    }, []);
    const fetchJobs = async () => {
        try {
            const res = await getAllJobs();

            console.log("API Response:", res.data);

            setJobs(res.data.jobs || []);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-6 py-10">
            <h1 className="text-4xl font-bold mb-8">Available Jobs</h1>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {jobs.map((job) => (
                    <JobCard key={job._id} job={job} />
                ))}
            </div>
        </div>
    );
};

export default Jobs;
