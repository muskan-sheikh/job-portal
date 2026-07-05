import API from "../api/axios";

export const getAllJobs = () => {
    return API.get("/jobs");
};

export const createJob = (jobData) => {
    return API.post("/jobs", jobData);
};

export const getJobById = (id) => {
    return API.get(`/jobs/${id}`);
};

export const updateJob = (id, jobData) => {
    return API.put(`/jobs/${id}`, jobData);
};

export const deleteJob = (id) => {
    return API.delete(`/jobs/${id}`);
};
