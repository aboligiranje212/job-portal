import { useEffect, useState } from "react";
import JobCard from "../components/JobCard";
import { getJobs, deleteJob } from "../api/jobsApi";

export default function Home() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    loadJobs();
  }, []);

  async function loadJobs() {
    const data = await getJobs();
    setJobs(data);
  }

  async function handleDelete(id) {
    await deleteJob(id);

    setJobs(jobs.filter((job) => job.id !== id));
  }

  return (
    <main className="max-w-6xl mx-auto py-10 px-4">
      <h1 className="text-4xl font-bold mb-10">
        Job Portal
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </main>
  );
}