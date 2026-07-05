import { Link } from "react-router-dom";

const JobCard = ({ job }) => {
    return (
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
            <h2 className="text-2xl font-bold">{job.title}</h2>

            <p className="text-gray-600 mt-2">{job.company}</p>

            <p className="mt-2">📍 {job.location}</p>

            <p className="mt-2 font-semibold text-purple-600">
                💰 {job.salary}
            </p>

            <p className="mt-3 text-gray-500 line-clamp-2">{job.description}</p>

            <Link
                to={`/jobs/${job._id}`}
                className="bg-purple-600 text-white px-5 py-2 rounded-lg"
            >
                View Details
            </Link>
        </div>
    );
};

export default JobCard;
