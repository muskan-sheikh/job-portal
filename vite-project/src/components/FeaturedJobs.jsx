import jobs from "../data/jobs";
import JobCard from "./JobCard";

const FeaturedJobs = () => {
    return (
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-bold text-center">
                    Featured Jobs
                </h2>

                <p className="text-center text-gray-500 mt-3">
                    Explore latest opportunities
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
                    {jobs.map((job) => (
                        <JobCard key={job.id} job={job} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedJobs;
