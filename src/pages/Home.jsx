import { useState } from "react";
import { Link } from "react-router-dom";
import JobCard from "../components/JobCard";
import jobsData from "../data/jobs";

export default function Home() {
  const [jobs, setJobs] = useState(jobsData);
  const [search, setSearch] = useState("");

  const handleDelete = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-3">
          Find Your Next{" "}
          <span className="text-blue-600">Opportunity</span>
        </h1>

        <p className="text-gray-500">
          Browse open positions and grow your career.
        </p>
      </div>

      <div className="flex gap-3 mb-8">
        <input
          type="text"
          placeholder="Search jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5"
        />

        <Link
          to="/add"
          className="px-5 py-2.5 rounded-xl bg-blue-600 text-white"
        >
          Add Job
        </Link>
      </div>

      {filteredJobs.length === 0 ? (
        <div className="text-center py-20">
          <p>No Jobs Found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </main>
  );
}