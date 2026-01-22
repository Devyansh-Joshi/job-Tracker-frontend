import JobCard from "./JobCard";

const JobList = ({ jobs, onUpdated }) => {
  if (jobs.length === 0) {
    return <p>No jobs yet.</p>;
  }

  return jobs.map((job) => (
    <JobCard key={job.id} job={job} onUpdated={onUpdated} />
  ));
};

export default JobList;
