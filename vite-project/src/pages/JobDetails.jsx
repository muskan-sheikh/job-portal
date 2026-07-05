import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getJobById } from "../services/jobService";

const JobDetails = () => {
    const { id } = useParams();
    const [job, setJob] = useState(null);

    useEffect(() => {
        fetchJob();
    }, []);

    const fetchJob = async () => {
        try {
            const res = await getJobById(id);
            setJob(res.data.job);
        } catch (error) {
            console.log(error);
        }
    };

    if (!job) {
        return <h1 className="text-center text-2xl mt-20">Loading...</h1>;
    }

    return (
        <div className="max-w-5xl mx-auto py-10 px-6">
            <div className="bg-white shadow-xl rounded-xl p-8">
                <h1 className="text-4xl font-bold">{job.title}</h1>

                <h2 className="text-xl text-gray-600 mt-2">{job.company}</h2>

                <p className="mt-4">📍 {job.location}</p>

                <p className="mt-2 text-purple-600 font-bold">
                    💰 {job.salary}
                </p>

                <p className="mt-6 leading-8">{job.description}</p>

                <button className="mt-8 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700">
                    Apply Now
                </button>
            </div>
        </div>
    );
};

export default JobDetails;
